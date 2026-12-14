/*! 阿瓦隆 · 复盘 / 多人同看 v2.0
 *
 *  入口在顶栏「复盘」按钮，不再挂悬浮胶囊。
 *  面板里给的是两件事：拿房间码让别人进来、或自己进别人的房间。
 *
 *  三条通道，都自带降级：
 *    ① 复盘链接：把当前局面压成 base64 放进 spectator.html 的 #s= 里，
 *       发给别人（或自己另开一窗）就能只读围观。零后端。
 *    ② 房间码实时：主持端把每次变化 POST 到 ntfy.sh 的 avalon-<房间码>，
 *       别的设备输同一个码就订阅同一主题，跟着变。
 *    ③ 同机实时：BroadcastChannel 广播，本机另开的复盘标签页自动跟着变。
 *  绝不外传 roles / failCount / failVoters 等任何身份信息。
 */
(function (global) {
  'use strict';

  var CHANNEL = 'avalon-live';
  var MASK_ID = 'rp-mask';

  /* ── UTF-8 安全的 base64 ─────────────────────────────── */
  function enc(str) {
    try {
      return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } catch (e) { return ''; }
  }

  function currentState() {
    return global.__avalonState || global.state || null;
  }

  /* 只挑「桌上本来就公开」的复盘字段：队长、队伍、上车票型、任务成败。 */
  function votesStr(v, n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var t = v && v[i];
      s += (t === 'approve' ? 'a' : t === 'reject' ? 'r' : '-');
    }
    return s;
  }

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
      v: 3,
      n: n,
      names: (st.playerNames || []).slice(0, n),
      round: st.currentRound | 0,
      w: st.winner || '',
      ms: ms,
      ts: Date.now()
    };
  }

  /* ── 房间码 + 跨设备实时通道（ntfy，免注册免建表） ──────
     v322：ntfy.sh 对同一出口 IP 限 250 条/天，一局的心跳+快照就能烧光，
           之后 POST 全回 429，看板因此永远是空的（别的设备找不到这一桌）。
           改成主用 ntfy.envs.net（实测可写可读、留 12 小时、不限条数），
           ntfy.sh 只做备用；哪个上次成功就用哪个，失败自动换。 */
  var HOSTS = ['https://ntfy.envs.net', 'https://ntfy.sh'];
  var HIDX = 0;
  try {
    var _hv = parseInt(localStorage.getItem('avalon-relay-idx'), 10);
    if (_hv === 0 || _hv === 1) HIDX = _hv;
  } catch (e) {}

  function host() { return HOSTS[HIDX] || HOSTS[0]; }
  function setHost(i) {
    if (i === HIDX) return;
    HIDX = i;
    try { localStorage.setItem('avalon-relay-idx', String(i)); } catch (e) {}
  }

  /* 发一条，失败就换另一台主机再发一次；两台都失败就静默放弃（下次 pump 还会来） */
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

  var ROOM = '';
  var CODE_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789';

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
    if (!ROOM) {
      try {
        var saved = localStorage.getItem('avalon-room');
        if (saved && /^[a-z0-9]{6}$/.test(saved)) ROOM = saved;
      } catch (e) {}
      if (!ROOM) {
        try {
          var s2 = sessionStorage.getItem('avalon-room');
          if (s2 && /^[a-z0-9]{6}$/.test(s2)) ROOM = s2;
        } catch (e) {}
      }
      if (!ROOM) ROOM = genCode();
      try { localStorage.setItem('avalon-room', ROOM); } catch (e) {}
      try { sessionStorage.setItem('avalon-room', ROOM); } catch (e) {}
    }
    return ROOM;
  }

  var pubTimer = null, pendSnap = null, lastPubAt = 0;

  function publish(snap) {
    if (!snap) return;
    pendSnap = snap;
    if (pubTimer) return;
    var wait = lastPubAt ? Math.max(0, 1500 - (Date.now() - lastPubAt)) : 0;
    pubTimer = setTimeout(function () {
      pubTimer = null;
      var s = pendSnap; pendSnap = null;
      if (!s) return;
      lastPubAt = Date.now();
      /* v322：只发 Content-Type（简单请求，不触发 CORS 预检），主机失联自动换 */
      send('/avalon-' + ensureRoom(), s);
    }, wait);
  }

  function pageBase() {
    return location.href.replace(/[^/]*$/, '');
  }

  function buildLink() {
    var snap = snapshot(currentState());
    if (!snap) return null;
    publish(snap);
    return pageBase() + 'index.html#s=' + enc(JSON.stringify(snap)) + '&r=' + ensureRoom();
  }

  /* 无对局时也能拿到进别人房间的固定地址；
     v313：指向游戏页本身（index.html#r=），对方点开就是只读的同桌视角，不再另开一个页面。 */
  function roomLink(code) {
    return pageBase() + 'index.html#r=' + (code || ensureRoom());
  }

  /* ── 同机实时广播：局面变了就推 ──────────────────────── */
  var lastKey = '';
  var bc = null;
  try { if ('BroadcastChannel' in global) bc = new BroadcastChannel(CHANNEL); } catch (e) { bc = null; }

  function pump() {
    var snap = snapshot(currentState());
    if (!snap) return;
    var key = snap.n + '|' + snap.round + '|' + JSON.stringify(snap.ms) + '|' + snap.names.join(',') + '|' + snap.w;
    if (key === lastKey) return;
    lastKey = key;
    try { if (bc) bc.postMessage({ type: 'snap', snap: snap }); } catch (e) {}
    publish(snap);
    beat(snap);
  }

  /* ── 看板心跳（v315）──────────────────────────────────
     有局在进行就每 15 秒报一次，让同桌的人「点游戏」就能找过来。
     顺带把这台设备记成「主持」，以后不再被跟去别人的桌上。 */
  var lastBeat = 0;

  function liveGame(snap) {
    if (!snap) return false;
    if (snap.w) return false;                       // 已经分出胜负的不算"正在进行"
    if ((snap.round | 0) > 0) return true;
    if (snap.ms && snap.ms.length) return true;      // v322：刚开局、还没组队也算，别让这十几秒是空窗
    return false;
  }

  function beat(snap) {
    if (!liveGame(snap)) return;
    var now = Date.now();
    if (now - lastBeat < 15000) return;
    lastBeat = now;
    try { localStorage.setItem('avalon-host', '1'); } catch (e) {}
    send('/avalon-table-board', { room: ensureRoom(), n: snap.n | 0, round: snap.round | 0, ts: now });
  }

  /* 局面没变也要续命（不然一桌静置三分钟就从看板上消失了） */
  setInterval(function () {
    var snap = snapshot(currentState());
    if (liveGame(snap)) beat(snap);
  }, 5000);

  /* ── 顶栏「复盘」面板 ─────────────────────────────────── */
  var CSS = ''
    + '#' + MASK_ID + '{position:fixed;inset:0;z-index:9600;display:none;align-items:center;justify-content:center;'
    + 'padding:16px;background:rgba(47,39,36,.45);backdrop-filter:blur(2px)}'
    + '#' + MASK_ID + '.on{display:flex}'
    + '#' + MASK_ID + ' .rp-sheet{width:min(430px,100%);max-height:86vh;overflow:auto;background:#FAF5E9;'
    + 'border:1.4px solid #615751;border-radius:16px;box-shadow:0 12px 34px rgba(0,0,0,.3);'
    + 'padding:14px 16px 16px;color:#2F2724;font-size:14px;font-family:inherit}'
    + '#' + MASK_ID + ' .rp-hd{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:800}'
    + '#' + MASK_ID + ' .rp-hd .rp-x{margin-left:auto;border:0;background:none;font-size:20px;line-height:1;'
    + 'color:#7C7369;cursor:pointer;padding:2px 4px}'
    + '#' + MASK_ID + ' .rp-sub{font-size:12px;color:#7C7369;line-height:1.7;margin:6px 0 0;'
    + 'border-top:1.5px dashed #CDBB99;padding-top:8px}'
    + '#' + MASK_ID + ' .rp-k{font-size:11.5px;font-weight:800;color:#7C7369;letter-spacing:.06em;margin:14px 0 6px}'
    + '#' + MASK_ID + ' .rp-code{font-family:ui-monospace,SFMono-Regular,monospace;font-size:30px;font-weight:800;'
    + 'letter-spacing:.22em;color:#3B2A26;background:#F1E5CA;border:1.2px solid #8E8579;border-radius:12px;'
    + 'text-align:center;padding:10px 6px 10px 14px}'
    + '#' + MASK_ID + ' .rp-acts{display:flex;gap:8px;margin-top:10px}'
    + '#' + MASK_ID + ' .rp-btn{flex:1;font:inherit;font-size:13.5px;font-weight:800;height:42px;border-radius:10px;'
    + 'cursor:pointer;border:1.2px solid #8E8579;background:#FEFAEF;color:#3B2A26;box-shadow:0 2px 0 #CDBB99}'
    + '#' + MASK_ID + ' .rp-btn:active{transform:translateY(1px);box-shadow:0 1px 0 #CDBB99}'
    + '#' + MASK_ID + ' .rp-btn.primary{background:#F4C975;border-color:#96690F;box-shadow:0 2px 0 #96690F}'
    + '#' + MASK_ID + ' .rp-row{display:flex;gap:8px;align-items:center;margin-top:0}'
    + '#' + MASK_ID + ' .rp-row input{flex:1;min-width:0;font:inherit;font-size:16px;letter-spacing:.16em;'
    + 'text-transform:lowercase;padding:9px 12px;border-radius:10px;border:1.1px solid #8E8579;background:#FEFAEF;'
    + 'color:#2E2A26}'
    + '#' + MASK_ID + ' #rp-link{font-size:12px;letter-spacing:0;text-transform:none;color:#4A403A;'
    + 'font-family:ui-monospace,SFMono-Regular,monospace;text-overflow:ellipsis}'
    + '#' + MASK_ID + ' .rp-note{font-size:11.5px;color:#7C7369;line-height:1.7;margin-top:8px}'
    + '#' + MASK_ID + ' .rp-follow{display:flex;gap:8px;align-items:flex-start;margin-top:12px;padding-top:10px;'
    + 'border-top:1.5px dashed #CDBB99;font-size:12.5px;color:#4A403A;line-height:1.6;cursor:pointer}'
    + '#' + MASK_ID + ' .rp-follow input{width:17px;height:17px;margin:1px 0 0;flex:0 0 auto;accent-color:#C48A16}';

  function inject() {
    if (document.getElementById('avalon-replay-style')) return;
    var s = document.createElement('style');
    s.id = 'avalon-replay-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function ensureUI() {
    var mask = document.getElementById(MASK_ID);
    if (mask) return mask;
    inject();
    mask = document.createElement('div');
    mask.id = MASK_ID;
    mask.innerHTML = ''
      + '<div class="rp-sheet" role="dialog" aria-modal="true">'
      +   '<div class="rp-hd">复盘<span class="rp-x" id="rp-x" role="button" aria-label="关闭">×</span></div>'
      +   '<p class="rp-sub">同桌的人不用链接也不用输码：打开本网站点「游戏」，只要你这局在进行，就直接跟进来看（同一个页面，只读，改不了任何东西；能点上方圆圈回看任意一轮，也能随时截图）。下面这条链接只是备用，发群里更稳。</p>'
      +   '<div class="rp-k">备用：一条链接直接进这局</div>'
      +   '<div class="rp-row">'
      +     '<input id="rp-link" readonly onclick="this.select()">'
      +     '<button class="rp-btn" id="rp-copy-link" type="button" style="flex:0 0 88px">复制</button>'
      +   '</div>'
      +   '<div class="rp-acts">'
      +     '<button class="rp-btn primary" id="rp-open" type="button">自己先看一眼</button>'
      +     '<button class="rp-btn" id="rp-share" type="button">分享给对方</button>'
      +   '</div>'
      +   '<div class="rp-note" id="rp-note">对方点开这条链接就直接进这一局，你这边一变那边跟着变。</div>'
      +   '<label class="rp-follow" for="rp-follow-cb">'
      +     '<input type="checkbox" id="rp-follow-cb">'
      +     '<span>进入游戏时自动跟随同桌最新的局（不用这条链接、不用输码）</span>'
      +   '</label>'
      + '</div>';
    document.body.appendChild(mask);
    return mask;
  }

  function say(txt) {
    var el = document.getElementById('rp-note');
    if (el) el.textContent = txt;
  }

  function copyText(txt) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt);
        return true;
      }
    } catch (e) {}
    try {
      var t = document.createElement('textarea');
      t.value = txt;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(t);
      return ok;
    } catch (e) { return false; }
  }

  function hasLiveGame(snap) { return liveGame(snap); }

  function followPref() {
    try { return localStorage.getItem('avalon-follow') !== '0'; } catch (e) { return true; }
  }

  function open() {
    var mask = ensureUI();
    ensureRoom();
    var pg = document.getElementById('page-game');
    var onGamePage = !!(pg && pg.classList.contains('active'));
    var hasGame = hasLiveGame(snapshot(currentState())) || onGamePage;
    var local = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname);
    var linkEl = document.getElementById('rp-link');
    publish(snapshot(currentState()));
    if (linkEl) linkEl.value = roomLink();
    say(hasGame
      ? (local ? '已开一局。当前是本机地址（127.0.0.1），别的设备打不开这条链接；部署上线后同一条链接发过去即可直接进。'
               : '已开一局。把这条链接发过去，对方点开就是这局的只读视图（同一页，改不了东西）。')
      : '还没开局。先把链接发过去，对方开着等；这边一开局就自动推过去。');
    mask.classList.add('on');
  }

  function close() {
    var mask = document.getElementById(MASK_ID);
    if (mask) mask.classList.remove('on');
  }

  function joinLink() {
    return document.getElementById('rp-link').value || roomLink();
  }

  function bindUI() {
    var mask = ensureUI();
    document.getElementById('rp-x').onclick = close;
    mask.onclick = function (e) { if (e.target === mask) close(); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    var cb = document.getElementById('rp-follow-cb');
    if (cb) {
      cb.checked = followPref();
      cb.onchange = function () {
        try { localStorage.setItem('avalon-follow', cb.checked ? '1' : '0'); } catch (e) {}
        if (cb.checked) { try { localStorage.removeItem('avalon-host'); } catch (e) {} }
        say(cb.checked
          ? '已开启：下次点「游戏」，只要同桌有局在进行就直接跟进这局（只读）。'
          : '已关闭自动跟随。点「游戏」只会打开自己的局。');
      };
    }

    document.getElementById('rp-open').onclick = function () {
      var link = roomLink();
      var w = global.open(link, '_blank');
      say('已在新标签打开只读视图。这条链接发给别人，点开就进同一局。');
      if (!w) location.href = link;
    };

    document.getElementById('rp-copy-link').onclick = function () {
      say(copyText(joinLink()) ? '链接已复制，发到群里，对方点开就直接进。' : '复制没成功，点一下输入框再手动复制。');
    };

    document.getElementById('rp-share').onclick = function () {
      var link = joinLink();
      if (global.navigator && navigator.share) {
        try {
          navigator.share({ title: '阿瓦隆 · 复盘', text: '这一局的复盘，点开就能看', url: link });
          say('已唤起系统分享，选个人发过去就行。');
          return;
        } catch (e) {}
      }
      say(copyText(link) ? '这台设备不支持系统分享，链接已复制，粘贴发过去即可。' : '复制没成功，点一下输入框再手动复制。');
    };
  }

  /* ── 启动 ─────────────────────────────────────────────── */
  function boot() {
    /* v313：别人从 index.html#r=… 进来时，不再跳去另一个页面，
       由 replay.js 在本页直接切进「只读复盘」视图（顶栏整条隐藏，只留截图）。*/
    bindUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  setInterval(pump, 1000);

  global.AvalonSpectate = { open: open, close: close, buildLink: buildLink, snapshot: snapshot, room: ensureRoom };
})(window);
