/* live.js — 「只读复盘」的发布端（纯逻辑，无任何界面）
 *
 * 只做三件事：
 *   ① 给这一桌分配房间码，写进 localStorage['avalon-room']
 *   ② 局面一变，把「桌上公开信息」POST 到 <relay>/avalon-<房间码>
 *   ③ 有局在进行时每 15 秒往 <relay>/avalon-table-board 打一条心跳
 *      （只含 room / n / round / ts，不含任何身份信息）
 *
 * 通道：ntfy.envs.net 为主、ntfy.sh 为备。ntfy.sh 对同一出口 IP 限 250 条/天，
 *       一局的心跳就能把额度烧光，之后全部 429、看板永远为空——所以主通道不能是它。
 *       哪个上次成功就用哪个（avalon-relay-idx），失败自动换。
 *
 * 只读模式下（data-ro=1 / 带 #r= / AvalonReplay.following()）绝不发布。
 */
(function (global) {
  'use strict';

  var HOSTS = ['https://ntfy.envs.net', 'https://ntfy.sh'];
  var HIDX = 0;
  var ROOM = '';
  var CODE_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789';
  var lastKey = '', lastBeat = 0, pubTimer = null, pendSnap = null, lastPubAt = 0;
  var lastBeatRound = -1, lastBeatRes = '';

  /* 五轮的成败压成 5 个字符：s=成功 f=失败 -=未打 */
  function resOf(snap) {
    var out = '';
    for (var i = 0; i < 5; i++) {
      var m = (snap && snap.ms || [])[i] || [];
      out += (m[2] === 'success' ? 's' : m[2] === 'fail' ? 'f' : '-');
    }
    return out;
  }

  try {
    var hv = parseInt(localStorage.getItem('avalon-relay-idx'), 10);
    if (hv === 0 || hv === 1) HIDX = hv;
  } catch (e) {}

  function host() { return HOSTS[HIDX] || HOSTS[0]; }
  function setHost(i) {
    if (i === HIDX) return;
    HIDX = i;
    try { localStorage.setItem('avalon-relay-idx', String(i)); } catch (e) {}
  }

  function isReadOnly() {
    try { if (document.documentElement.getAttribute('data-ro') === '1') return true; } catch (e) {}
    try { if (/[#&]r=[a-z0-9]{4,10}/i.test(location.hash || '')) return true; } catch (e) {}
    try { if (global.AvalonReplay && typeof AvalonReplay.following === 'function' && AvalonReplay.following()) return true; } catch (e) {}
    return false;
  }

  function genCode() {
    var s = '';
    try {
      var buf = new Uint8Array(6);
      (global.crypto || global.msCrypto).getRandomValues(buf);
      for (var i = 0; i < 6; i++) s += CODE_CHARS.charAt(buf[i] % CODE_CHARS.length);
    } catch (e) {
      for (var j = 0; j < 6; j++) s += CODE_CHARS.charAt(Math.floor(Math.random() * CODE_CHARS.length));
    }
    return s;
  }

  function ensureRoom() {
    if (ROOM) return ROOM;
    try { var a = localStorage.getItem('avalon-room'); if (a && /^[a-z0-9]{6}$/.test(a)) ROOM = a; } catch (e) {}
    if (!ROOM) { try { var b = sessionStorage.getItem('avalon-room'); if (b && /^[a-z0-9]{6}$/.test(b)) ROOM = b; } catch (e) {} }
    if (!ROOM) ROOM = genCode();
    try { localStorage.setItem('avalon-room', ROOM); } catch (e) {}
    try { sessionStorage.setItem('avalon-room', ROOM); } catch (e) {}
    return ROOM;
  }

  function currentState() { return global.__avalonState || global.state || null; }

  function votesStr(v, n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var t = v && v[i];
      s += (t === 'approve' ? 'a' : t === 'reject' ? 'r' : '-');
    }
    return s;
  }

  /* 与 replay.js 读取端严格同构（v3）。只含桌上公开信息。 */
  function snapshot(st) {
    if (!st || !st.playerCount) return null;
    var n = st.playerCount | 0;
    var ms = (st.missions || []).map(function (m) {
      if (!m) return [-1, [], '', 0, [], ''];
      var atts = (m.launchAttempts || []).map(function (a) {
        return [
          (a && a.leader != null ? a.leader : -1),
          ((a && a.team) || []).slice(),
          votesStr((a && a.votes) || {}, n),
          (a && a.approved) ? 1 : 0
        ];
      });
      return [
        (m.leader == null ? -1 : m.leader),
        (m.team || []).slice(),
        m.result || '',
        m.size || 0,
        atts,
        votesStr(m.votes || {}, n)
      ];
    });
    return {
      v: 4,
      n: n,
      names: (st.playerNames || []).slice(0, n),
      round: st.currentRound | 0,
      w: st.winner || '',
      ms: ms,
      /* v326：把「这局怎么配的」也带上，只读端选桌时要能看到
         r = 勾选的角色名（忠臣只出现一次，其余按席位补足）
         L = 湖中女神，X = 王者之剑 */
      cfg: {
        r: (st.activeRoles || []).slice(0, 12),
        L: st.ladyOfLakeEnabled ? 1 : 0,
        X: st.excaliburEnabled ? 1 : 0
      },
      ts: Date.now()
    };
  }

  /* ── v327：把「游戏里点截图」用的那份记录原样发布 ──────────────────────
     只读端的截图以前是自己把只读页 DOM 拍一遍，跟主持端点「截图」出的那张
     图从版式到内容都不是一回事。现在主持端直接把 buildHistoryModalHtml 要吃
     的那份记录发出来，只读端交给同一个渲染函数，两边出图一致。
     记录 v2 里队伍/投票写的都是「1号 阿弟」这种整串标签，一条消息装不下，
     所以发之前把标签压成 \u0001+席位号，只读端按 names 还原。 */
  var lastRecKey = '';

  function packStr(s, names) {
    var m = /^(\d+)号 (.*)$/.exec(s);
    if (!m) return s;
    var seat = parseInt(m[1], 10) - 1;
    if (seat < 0 || seat >= names.length) return s;
    if (String(names[seat] || '') !== m[2]) return s;
    return '\u0001' + seat;
  }

  function packRec(o, names) {
    if (o === null || o === undefined) return o;
    if (typeof o === 'string') return packStr(o, names);
    if (typeof o !== 'object') return o;
    var out, k;
    if (Object.prototype.toString.call(o) === '[object Array]') {
      out = [];
      for (k = 0; k < o.length; k++) out.push(packRec(o[k], names));
      return out;
    }
    out = {};
    for (k in o) {
      if (!Object.prototype.hasOwnProperty.call(o, k)) continue;
      out[packStr(k, names)] = packRec(o[k], names);
    }
    return out;
  }

  function pubRec() {
    try {
      if (typeof global._buildLiveRecordForShot !== 'function') return;
      if (typeof global.toRecordV2 !== 'function') return;
      var rec = global._buildLiveRecordForShot();
      if (!rec) return;
      var v2 = global.toRecordV2(rec);
      var names = (v2.ids || []).map(function (id) { return String(id.n || ''); });
      if (!names.length) return;
      /* ids 里的 role 一直是空串（_buildLiveRecordForShot 只放名字），不剧透；
         但不能删——渲染时靠它把「1号 阿弟」这类标签落回席位，删了队伍就空了 */
      /* 「今日第 N 局」是按主持端本机历史算的，只读端没有这份历史，
         所以连同文字一起发过去，只读端渲染时顶上，出图才真的一样 */
      var g = '';
      try { if (typeof global.liveTodayGameText === 'function') g = global.liveTodayGameText() || ''; } catch (e) {}
      var body = { t: Date.now(), n: names, g: g, r: packRec(v2, names) };
      /* 去重只看内容（不含时间戳），否则每秒都算"变了"，一条记录会刷满整个 topic */
      var s = JSON.stringify({ n: body.n, g: body.g, r: body.r });
      if (s === lastRecKey) return;
      if (s.length > 3800) return;         /* 万一超了就不发，只读端退回拍整页 */
      lastRecKey = s;
      send('/avalon-' + ensureRoom() + '-rec', body);
    } catch (e) {}
  }

  /* 发一条；失败换另一台主机再发一次；两台都挂就静默放弃（下一秒还会再来） */
  function send(path, body, retried) {
    try {
      fetch(host() + path, {
        method: 'POST',
        body: JSON.stringify(body),
        cache: 'no-store',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
      }).then(function (r) {
        if (r && r.ok === false && !retried) { setHost(HIDX === 0 ? 1 : 0); send(path, body, true); }
      }).catch(function () {
        if (!retried) { setHost(HIDX === 0 ? 1 : 0); send(path, body, true); }
      });
    } catch (e) {}
  }

  function publish(snap) {
    if (!snap) return;
    pendSnap = snap;
    if (pubTimer) return;
    var wait = lastPubAt ? Math.max(0, 1200 - (Date.now() - lastPubAt)) : 0;
    pubTimer = setTimeout(function () {
      pubTimer = null;
      var s = pendSnap; pendSnap = null;
      if (!s) return;
      lastPubAt = Date.now();
      send('/avalon-' + ensureRoom(), s);
      pubRec();
    }, wait);
  }

  function liveGame(snap) {
    if (!snap) return false;
    if (snap.w) return false;                     // 已分出胜负不算"正在进行"
    if ((snap.round | 0) > 0) return true;
    if (snap.ms && snap.ms.length) return true;    // 刚开局、还没组队也算，别留空窗
    return false;
  }

  /* 真的"正在打"= 盘面在进行 且 界面就停在游戏页。
     少了后面这半句，一台挂着旧局的设备（比如手机上次打到一半关掉）会一直往看板报一张死桌，
     还会把自己标成主持端，下次点「游戏」就被判成"你要自己开局"——第二台设备进不去就是这么来的。 */
  function onGamePage() {
    try {
      var st = currentState();
      if (st && String(st._currentPage || '') === 'game') return true;
      var pg = document.getElementById('page-game');
      return !!(pg && pg.classList.contains('active'));
    } catch (e) { return false; }
  }

  function beat(snap) {
    if (!liveGame(snap) || !onGamePage()) return;
    var now = Date.now();
    var rd = snap.round | 0;
    /* 轮次或比分变了就立刻发一次（选桌页要靠这条心跳看进度），
       局面没变则 15 秒续一次命，否则一桌静置十分钟会从看板上消失 */
    var urgent = (rd !== lastBeatRound) || (resOf(snap) !== lastBeatRes);
    if (!urgent && now - lastBeat < 15000) return;
    lastBeat = now;
    lastBeatRound = rd;
    lastBeatRes = resOf(snap);
    try { localStorage.setItem('avalon-host', '1'); } catch (e) {}
    /* v326：心跳里带人数、轮次、配置、名单和每轮结果（s=成功 f=失败 -=未打）。
       只读端选桌时全靠这一条，不用再一间间去翻房间消息——翻房间会被 ntfy 限流。 */
    send('/avalon-table-board', {
      room: ensureRoom(), n: snap.n | 0, round: snap.round | 0, ts: now,
      w: snap.w || '', cfg: snap.cfg || null,
      names: (snap.names || []).slice(0, 10), res: resOf(snap)
    });
  }

  function pump() {
    if (isReadOnly()) return;
    var snap = snapshot(currentState());
    if (!snap) return;
    var key = snap.n + '|' + snap.round + '|' + JSON.stringify(snap.ms) + '|' + snap.names.join(',') + '|' + snap.w;
    if (key === lastKey) return;
    lastKey = key;
    publish(snap);
    beat(snap);
  }

  /* 局面不变也要续命，否则一桌静置十分钟就从看板上消失 */
  setInterval(function () {
    if (isReadOnly()) return;
    var snap = snapshot(currentState());
    if (liveGame(snap)) beat(snap);
  }, 5000);

  setInterval(pump, 1000);
  try { document.addEventListener('DOMContentLoaded', pump); } catch (e) {}

  global.AvalonLive = { room: ensureRoom, snapshot: snapshot, pump: pump, packRec: packRec, pubRec: pubRec };
})(window);
