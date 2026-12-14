/*! 阿瓦隆 · 只读复盘 v1.0（v313）
 *
 *  入口：同桌的人拿到主持端发的那条链接（index.html#r=房间码），点开就是这局
 *  的只读视图 —— 还是同一个游戏页，不是另一个端口、不是另一套页面。
 *
 *  只读：不显示任何身份 / 角色 / 失败票归属；页面上没有能改数据的按钮
 *        （顶栏导航整条隐藏，只留「截图」）。
 *  回看：点页面上方那一排圆圈（第 1~5 轮）可以回看任意一轮的队长、队伍、
 *        每次发车的票型与任务成败。
 *  通道：ntfy.sh 房间主题（跨设备实时）+ BroadcastChannel（同机实时）+ #s= 快照。
 */
(function (global) {
  'use strict';

  function hashParam(k, hash) {
    var m = new RegExp('[#&]' + k + '=([^&]*)').exec(hash || '');
    return m ? m[1] : '';
  }

  function b64dec(s) {
    try {
      s = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
      while (s.length % 4) s += '=';
      return decodeURIComponent(escape(atob(s)));
    } catch (e) { return ''; }
  }

  /* 每次读一遍地址：房间码 / 快照都可能是在页面已经打开之后才写进 hash 的
     （PWA 里点别人发来的链接就属于这种情况，不会重新加载页面）。*/
  function readHash() {
    var h = global.location.hash || '';
    var room = (hashParam('r', h) || '').toLowerCase();
    if (!/^[a-z0-9]{4,10}$/.test(room)) room = '';
    var boot = null;
    try {
      var raw = b64dec(hashParam('s', h));
      if (raw) boot = JSON.parse(raw);
    } catch (e) { boot = null; }
    return { room: room, snap: boot };
  }

  var ROOM = '';
  var BOOT_SNAP = null;
  /* v315：跟着同桌的局进来（点「游戏」自动进入），不是拿链接进来的 */
  var FOLLOW = false;
  /* v322：ntfy.sh 对同一出口 IP 限 250 条/天（RateLimit: messages;q=250;w=86400），
     一局打下来光心跳就把额度烧光，之后所有 POST 都回 429，看板永远是空的——
     这正是「另一台设备点游戏一直找不到局」的真因（不是超时）。
     现在主用 ntfy.envs.net（实测可写可读、留 12 小时、无每日条数限制），ntfy.sh 只做备用。
     读写两端都按「最近一次成功的那个」优先，失败自动换。 */
  var RELAYS = ['https://ntfy.envs.net/', 'https://ntfy.sh/'];
  var BOARD = 'https://ntfy.envs.net/avalon-table-board';
  var BOARDS = ['https://ntfy.envs.net/avalon-table-board', 'https://ntfy.sh/avalon-table-board'];
  var relayIdx = 0;

  function loadRelayIdx() {
    try {
      var v = parseInt(global.localStorage.getItem('avalon-relay-idx'), 10);
      if (v === 0 || v === 1) relayIdx = v;
    } catch (e) {}
    BOARD = BOARDS[relayIdx] || BOARDS[0];
    return relayIdx;
  }
  function setRelayIdx(i) {
    if (i === relayIdx) return;
    relayIdx = i;
    BOARD = BOARDS[i] || BOARDS[0];
    try { global.localStorage.setItem('avalon-relay-idx', String(i)); } catch (e) {}
  }
  loadRelayIdx();

  var MISSION_COUNTS = {
    5: [2, 3, 2, 3, 3],
    6: [2, 3, 4, 3, 4],
    7: [2, 3, 3, 4, 4],
    8: [3, 4, 4, 5, 5],
    9: [3, 4, 4, 5, 5],
    10: [3, 4, 4, 5, 5]
  };

  var snap = null;
  var viewRound = -1;
  var wrap = null, trackEl = null, bodyEl = null, headEl = null, liveEl = null;
  var esRef = null, bcRef = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function nm(s, i) {
    return (s && s.names && s.names[i]) || ('玩家' + (i + 1));
  }

  function vc(vstr, i) {
    return String(vstr || '').charAt(i) || '-';
  }

  function tally(vstr, n) {
    var a = 0, r = 0;
    for (var i = 0; i < n; i++) {
      var c = vc(vstr, i);
      if (c === 'a') a++; else if (c === 'r') r++;
    }
    return { a: a, r: r, p: Math.max(0, n - a - r) };
  }

  function roundSize(s, ri) {
    var m = (s.ms || [])[ri] || [];
    var sz = m[3] | 0;
    if (sz) return sz;
    var tbl = MISSION_COUNTS[s.n | 0] || [];
    return tbl[ri] || 0;
  }

  function votesGrid(s, vstr) {
    var h = '<div class="rp-votes">';
    for (var i = 0; i < s.n; i++) {
      var v = vc(vstr, i);
      var cls = v === 'a' ? 'v a' : v === 'r' ? 'v r' : 'v p';
      var mark = v === 'a' ? '同意' : v === 'r' ? '反对' : '未投';
      h += '<div class="' + cls + '"><b>' + (i + 1) + '</b><span class="n">' + esc(nm(s, i)) + '</span><span class="m">' + mark + '</span></div>';
    }
    return h + '</div>';
  }

  /* ── 样式 ───────────────────────────────────────────── */
  var CSS = ''
    + '#ro-wrap{position:fixed;inset:0;z-index:9000;overflow-y:auto;-webkit-overflow-scrolling:touch;'
    + 'background:radial-gradient(circle at 20% 0%,rgba(255,255,255,.55),transparent 60%),#EDDFC1;color:#2E2A26;'
    + 'font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;'
    + '-webkit-font-smoothing:antialiased}'
    + '#ro-wrap .ro-in{max-width:620px;margin:0 auto;padding:12px 14px 40px}'
    /* 顶条 */
    + '.ro-bar{display:flex;align-items:center;gap:8px;padding:9px 12px;background:#FEFAEF;'
    + 'border:1.2px solid #6B625D;border-radius:12px;box-shadow:0 2px 0 #CDBB99}'
    + '.ro-bar .t{font-size:15.5px;font-weight:800;letter-spacing:.02em;white-space:nowrap}'
    + '.ro-bar .tag{font-size:11px;font-weight:800;color:#3B2A26;background:#F4C975;border:1px solid #96690F;'
    + 'border-radius:999px;padding:2px 8px}'
    + '.ro-bar .live{display:flex;align-items:center;gap:5px;font-size:11px;color:#7C7369;margin-left:auto}'
    + '.ro-bar .live i{width:7px;height:7px;border-radius:50%;background:#8E8579;display:block}'
    + '.ro-bar .live.on i{background:#07C160;box-shadow:0 0 0 3px rgba(7,193,96,.18)}'
    + '.ro-bar .shot{font:inherit;font-size:12.5px;font-weight:800;height:32px;padding:0 12px;border-radius:9px;'
    + 'cursor:pointer;border:1.2px solid #8E8579;background:#FAF5E9;color:#3B2A26;box-shadow:0 2px 0 #CDBB99}'
    + '.ro-bar .shot:active{transform:translateY(1px);box-shadow:0 1px 0 #CDBB99}'
    /* v319：原来那条虚线跟随条整块删掉了。退出口挪到页脚一行小字，避免跟进来以后没有路出去。 */
    + '.ro-exit-line{margin:14px 0 4px;text-align:center}'
    + '.ro-exit-line a{font-size:12px;color:#7C7369;text-decoration:none;border-bottom:1px solid #CDBB99;padding-bottom:1px}'
    + '.ro-exit-line a:active{color:#3B2A26}'
    /* 概览 */
    + '.ro-score{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:10px;padding:9px 12px;'
    + 'background:#FAF5E9;border:1.2px solid #6B625D;border-radius:12px;box-shadow:0 2px 0 #CDBB99;font-size:13px}'
    + '.ro-score b{font-size:14.5px}'
    + '.ro-score .sp{margin-left:auto;color:#7C7369;font-size:12px}'
    + '.ro-score .g{color:#04813F;font-weight:800}'
    + '.ro-score .e{color:#8C2F1C;font-weight:800}'
    /* 圆圈（回看入口） */
    + '.ro-track{display:flex;justify-content:center;align-items:center;gap:12px;margin:14px 0 4px;padding:10px 4px}'
    + '.ro-dot{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;'
    + 'font-size:17px;font-weight:800;font-variant-numeric:tabular-nums;cursor:pointer;user-select:none;'
    + 'background:#DFD2B8;border:1.6px solid #A8967A;color:#4A403A;box-shadow:0 2px 0 #C7B79A;position:relative;'
    + 'transition:transform .08s}'
    + '.ro-dot:active{transform:translateY(1px)}'
    + '.ro-dot.ok{background:#07C160;border-color:#04813F;color:#fff;box-shadow:0 2px 0 #04813F}'
    + '.ro-dot.bad{background:#C4472F;border-color:#8C2F1C;color:#fff;box-shadow:0 2px 0 #8C2F1C}'
    + '.ro-dot.cur{background:#F4C975;border-color:#96690F;color:#3B2A26;box-shadow:0 2px 0 #96690F}'
    + '.ro-dot.sel{outline:3px solid rgba(59,42,38,.55);outline-offset:2px}'
    + '.ro-dot .bd{position:absolute;right:-3px;top:-3px;font-size:10px;font-weight:800;line-height:1;'
    + 'width:15px;height:15px;border-radius:50%;display:flex;align-items:center;justify-content:center;'
    + 'background:#FEFAEF;border:1px solid #6B625D}'
    + '.ro-track-hint{text-align:center;font-size:11.5px;color:#7C7369;margin-bottom:2px}'
    /* 卡片 */
    + '.ro-card{margin-top:12px;background:#FAF5E9;border:1.2px solid #6B625D;border-radius:14px;'
    + 'box-shadow:0 3px 0 #CDBB99;padding:13px 15px}'
    + '.ro-card h2{margin:0;font-size:15px;font-weight:800;display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
    + '.ro-sep{border-top:1.5px dashed #B7A487;margin:9px 0 11px}'
    + '.ro-st{font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:999px;border:1px solid #8E8579;'
    + 'color:#7C7369;background:#FEFAEF}'
    + '.ro-st.ok{background:#07C160;border-color:#04813F;color:#fff}'
    + '.ro-st.bad{background:#C4472F;border-color:#8C2F1C;color:#fff}'
    + '.ro-st.cur{background:#F4C975;border-color:#96690F;color:#3B2A26}'
    + '.ro-row{font-size:13.5px;line-height:1.9;color:#3B342D}'
    + '.ro-row .lb{color:#7C7369;font-size:12.5px;font-weight:700;margin-right:6px}'
    + '.ro-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}'
    + '.ro-chip{display:inline-flex;align-items:baseline;gap:5px;font-size:13px;font-weight:700;padding:4px 9px;'
    + 'border-radius:8px;background:#F1E5CA;border:1px solid #8E8579;color:#2E2A26}'
    + '.ro-chip b{font-family:ui-monospace,monospace;font-size:11px;color:#6B5A3A}'
    + '.ro-chip.lead{background:#F4C975;border-color:#96690F}'
    + '.ro-att{margin-top:11px;border-top:1px dashed #D8C9AE;padding-top:9px}'
    + '.ro-att:first-of-type{border-top:0;padding-top:0}'
    + '.ro-att-h{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;color:#3B342D;flex-wrap:wrap}'
    + '.ro-att-h .r{margin-left:auto;font-size:11.5px;font-weight:700;color:#7C7369;font-variant-numeric:tabular-nums}'
    + '.rp-votes{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:6px;margin-top:7px}'
    + '.rp-votes .v{display:flex;align-items:center;gap:6px;font-size:12.5px;padding:5px 8px;border-radius:8px;'
    + 'border:1px solid #DDD0B8;background:#FEFAEF;color:#7C7369;min-width:0}'
    + '.rp-votes .v b{font-family:ui-monospace,monospace;font-size:11px;opacity:.75;font-weight:700}'
    + '.rp-votes .v .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}'
    + '.rp-votes .v .m{margin-left:auto;font-weight:800;font-size:12px;white-space:nowrap}'
    + '.rp-votes .v.a{border-color:#04813F;background:#EAF9F0;color:#04693A}'
    + '.rp-votes .v.r{border-color:#8C2F1C;background:#FBEAE5;color:#8C2F1C}'
    + '.rp-votes .v.p{opacity:.8}'
    + '.ro-empty{font-size:13px;color:#7C7369;line-height:1.9}'
    + '.ro-foot{margin-top:14px;font-size:11.5px;color:#7C7369;text-align:center;line-height:1.85}'
    + '.ro-foot .lg{margin-top:8px;border-top:1.5px dashed #B7A487;padding-top:8px;opacity:.95}'
    + '.ro-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:9500;'
    + 'background:rgba(47,39,36,.92);color:#fff;font-size:13px;padding:8px 16px;border-radius:999px;'
    + 'opacity:0;transition:opacity .18s;pointer-events:none}'
    + '.ro-toast.on{opacity:1}'
    /* 只读视图里不应该再出现「断网也能继续打这一局」这类对局提示 */
    + 'html[data-ro="1"] #offline-banner,html[data-ro="1"] #avalon-offline-banner,html[data-ro="1"] #av-offline{display:none !important}'
    + '@media (max-width:430px){'
    + '.ro-bar{gap:6px;padding:8px 10px}.ro-bar .t{font-size:14px}'
    + '.ro-dot{width:40px;height:40px;font-size:15.5px}.ro-track{gap:8px}'
    + '.ro-in{padding:10px 10px 32px}.ro-card{padding:11px 12px}'
    + '}';

  function injectStyle() {
    if (document.getElementById('ro-style')) return;
    var s = document.createElement('style');
    s.id = 'ro-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function toast(txt) {
    var t = document.getElementById('ro-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'ro-toast';
      t.className = 'ro-toast';
      document.body.appendChild(t);
    }
    t.textContent = txt;
    t.classList.add('on');
    setTimeout(function () { t.classList.remove('on'); }, 1600);
  }

  /* ── 骨架 ───────────────────────────────────────────── */
  function build() {
    if (wrap) return;
    injectStyle();
    document.documentElement.setAttribute('data-ro', '1');
    try { document.title = '阿瓦隆 · 复盘（只读）'; } catch (e) {}

    wrap = document.createElement('div');
    wrap.id = 'ro-wrap';
    wrap.innerHTML = ''
      + '<div class="ro-in">'
      +   '<div class="ro-bar">'
      +     '<span class="t">阿瓦隆 · 复盘</span><span class="tag">只读</span>'
      +     '<span class="live" id="ro-live"><i></i><span id="ro-live-txt">连接中</span></span>'
      +     '<button class="shot" id="ro-shot" type="button">截图</button>'
      +   '</div>'
      +   '<div class="ro-score" id="ro-score"></div>'
      +   '<div class="ro-track" id="ro-track"></div>'
      +   '<div class="ro-track-hint" id="ro-hint">点上面的圆圈，回看任意一轮</div>'
      +   '<div id="ro-body"></div>'
      +   '<div class="ro-foot" id="ro-foot"></div>'
      +   '<div class="ro-exit-line" id="ro-exit-line" style="display:none"><a href="javascript:void 0" id="ro-exit-link">这台设备要自己开局？退出只读</a></div>'
      + '</div>';
    document.body.appendChild(wrap);

    headEl = document.getElementById('ro-score');
    trackEl = document.getElementById('ro-track');
    bodyEl = document.getElementById('ro-body');
    liveEl = document.getElementById('ro-live');

    document.getElementById('ro-shot') &&
      (document.getElementById('ro-shot').onclick = shot);
    var exLink = document.getElementById('ro-exit-link');
    if (exLink) exLink.onclick = function (ev) { if (ev) ev.preventDefault(); exitFollow(); };
    var exLine = document.getElementById('ro-exit-line');
    if (exLine) exLine.style.display = FOLLOW ? '' : 'none';
    if (FOLLOW) { try { document.title = '阿瓦隆 · 同桌的局（只读）'; } catch (e) {} }
  }

  /* 退出跟随：收掉只读视图，回到自己的流程（并记住「这台设备是主持」，以后不再被跟走） */
  function exitFollow() {
    try { global.localStorage.setItem('avalon-host', '1'); } catch (e) {}
    reset();
    if (typeof global.showPage === 'function') global.showPage('setup');
    if (typeof global.toast === 'function') global.toast('已退出，来配一局自己的');
  }

  /* ── 跟随同桌的局（v315）────────────────────────────
     公开看板：主持端每 15 秒往 ntfy 的 avalon-table-board 打一条心跳
     （只含 房间码 / 人数 / 轮次 / 时间戳），谁点「游戏」就来这里找最新一桌。*/
  /* v324：这里原来有三道拦路判断（avalon-follow / avalon-host / avalon-setup-visit），
     任何一道命中就回 'off'，界面表现就是「请先在设置页面配置游戏参数」——
     第二台设备明明有局在打也进不去。
     但 tryFollow 只在「本机没有局」时才会被调到（goToGame 第一句就把有局的情况挡回去了），
     所以"这台设备是主持"这类标记在这里只可能误伤，没有任何保护作用，整套判断全部去掉。 */
  function followAllowed() {
    return true;
  }

  /* v319：iOS 上「明明 PC 在打，却说没有进行中的局」的修法——
     ① 时间窗从 3 分钟放宽到 10 分钟（心跳会被后台标签节流，手机和电脑的时钟也可能对不齐）；
     ② 万一全被时间窗滤掉，就退一步取看板上最新的一条（宁可跟错也比说"没有"强，界面本来就是只读）；
     ③ 拉取失败单独回 'err'，好让调用方说清是"网络没连上"而不是"没有局"。 */
  /* v321：看板请求必须有超时。之前 fetch 没有超时，网络差时（ntfy 也要走境外）
     请求可以挂几十秒都不 settle，于是「点游戏 → 正在找同桌的局…」之后什么都没有。
     现在：单次 5 秒超时、最多两次；全失败时用本机上次成功拿到的看板（30 分钟内有效）兜底。 */
  var BOARD_CACHE_KEY = 'avalon-board-cache';

  function readBoardCacheRaw() {
    try {
      var raw = global.localStorage.getItem(BOARD_CACHE_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || !o.ts || !o.list || !o.list.length) return null;
      return o;
    } catch (e) { return null; }
  }
  function readBoardCache() {
    var o = readBoardCacheRaw();
    if (!o) return null;
    if (Date.now() - o.ts > 1800000) return null;   // 30 分钟前的不用
    return o.list;
  }
  function writeBoardCache(list) {
    try { global.localStorage.setItem(BOARD_CACHE_KEY, JSON.stringify({ ts: Date.now(), list: list })); } catch (e) {}
  }

  /* 单个主机的一次请求：AbortController + 超时，永不挂死。
     base 是主机根（如 https://ntfy.envs.net），topic 是看板主题。 */
  function fetchOne(base, ms, done) {
    var ctrl = null, timer = null, settled = false;
    function finish(err, txt) {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      if (ctrl) { try { ctrl.abort(); } catch (e) {} }
      done(err, txt);
    }
    try { ctrl = new AbortController(); } catch (e) { ctrl = null; }
    timer = setTimeout(function () { finish(new Error('timeout')); }, ms);
    try {
      fetch(base + '/avalon-table-board/json?poll=1&since=15m', { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.ok ? r.text() : Promise.reject(new Error('http ' + r.status)); })
        .then(function (txt) { finish(null, txt); })
        .catch(function (e) { finish(e || new Error('fetch')); });
    } catch (e) { finish(e); }
  }

  /* v322：按「上次成功的那个主机」优先，失败自动换另一个；每个主机 3 秒上限 */
  function fetchBoardOnce(ms, done) {
    var order = [relayIdx, relayIdx === 0 ? 1 : 0];
    var k = 0;
    function next() {
      if (k >= order.length) { done(new Error('all hosts failed')); return; }
      var hi = order[k++];
      var base = BOARDS[hi].replace('/avalon-table-board', '');
      fetchOne(base, ms, function (err, txt) {
        if (err) { next(); return; }
        setRelayIdx(hi);
        done(null, txt);
      });
    }
    next();
  }

  function freshTables(cb) {
    function run() {
      /* fetchBoardOnce 内部已经按主机轮询（每个 3 秒），这里不再叠加轮次，
         否则最坏会等成 12 秒以上 */
      fetchBoardOnce(3000, function (err, txt) {
        if (err) {
          var cached = readBoardCache();
          if (cached) { cb(cached, false, true); return; }
          cb([], true);
          return;
        }
        var all = [], byRoom = {}, now = Date.now();
        var lines = String(txt || '').trim().split('\n').filter(Boolean);
        for (var i = 0; i < lines.length; i++) {
          try {
            var w = JSON.parse(lines[i]);
            var b = JSON.parse(w.message);
            if (!b || !b.room || !(b.n | 0)) continue;
            all.push(b);
            if (!byRoom[b.room] || (b.ts || 0) > (byRoom[b.room].ts || 0)) byRoom[b.room] = b;
          } catch (e) {}
        }
        var out = [];
        for (var k in byRoom) if (Object.prototype.hasOwnProperty.call(byRoom, k)) {
          // 10 分钟内的才算"这一局"；时钟偏差导致 ts 偏大时也算（负数不拦）
          if (now - (byRoom[k].ts || 0) <= 600000) out.push(byRoom[k]);
        }
        if (!out.length && all.length) {
          all.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
          out = [all[0]];
        }
        out.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
        if (out.length) writeBoardCache(out);
        cb(out, false, false);
      });
    }
    run();
  }

  function enterFollow(t) {
    if (entered) reset();
    ROOM = String(t.room || '').toLowerCase();
    /* v322：把这间记成"上次那桌"，下次看板万一连不上，兜底就不会退回自己随手生成的空房间 */
    if (ROOM) { try { global.localStorage.setItem('avalon-room', ROOM); } catch (e) {} }
    BOOT_SNAP = null;
    FOLLOW = true;
    entered = true;
    build();
    var exLine = document.getElementById('ro-exit-line');
    if (exLine) exLine.style.display = '';
    connect();
  }

  /* 供 goToGame() 调用：有同桌在进行就直接进；没有回 'none'；连不上看板回 'err'
     v321：不再死等网络。
       ① 5 分钟内刚成功拿到过看板 → 立刻进，后台再刷新；
       ② 本机记着上次的房间号 → 等最多 4 秒还拿不到看板，就先按那桌进（只读，界面上会提示）；
       ③ 两样都没有，才等满 2×4 秒后明确报「连不上」。 */
  function tryFollow(cb) {
    cb = cb || function () {};
    if (!followAllowed()) { cb('off'); return; }
    var answered = false;
    function done(r, extra) { if (answered) return; answered = true; cb(r, extra); }

    var raw = readBoardCacheRaw();
    if (raw && (Date.now() - raw.ts) <= 300000) {
      enterFollow(raw.list[0]);
      done('ok', 'stale');
      freshTables(function () {});
      return;
    }

    var lastRoom = null;
    try { lastRoom = global.localStorage.getItem('avalon-room'); } catch (e) {}
    if (lastRoom && !/^[a-z0-9]{4,12}$/.test(String(lastRoom))) lastRoom = null;

    /* v322：先按「上次那桌」兜底进去之后，别就此停住——
       6 秒后再问一次看板，如果真有一桌在打，并且不是现在这间，就切过去。 */
    function watchRealTable() {
      setTimeout(function () {
        freshTables(function (list, failed) {
          if (failed || !list.length) return;
          var real = String(list[0].room || '').toLowerCase();
          if (real && real !== String(ROOM || '').toLowerCase()) enterFollow(list[0]);
        });
      }, 6000);
    }

    var fallback = setTimeout(function () {
      if (answered || !lastRoom) return;
      enterFollow({ room: String(lastRoom), n: 0 });
      done('ok', 'stale');
      watchRealTable();
    }, 4200);

    freshTables(function (list, failed, stale) {
      clearTimeout(fallback);
      if (failed) {
        if (lastRoom) { enterFollow({ room: String(lastRoom), n: 0 }); done('ok', 'stale'); watchRealTable(); return; }
        done('err');
        return;
      }
      if (!list.length) { done('none'); return; }
      enterFollow(list[0]);
      done('ok', stale ? 'stale' : '');
    });
  }

  function setLive(on, txt) {
    if (!liveEl) return;
    liveEl.classList.toggle('on', !!on);
    var t = document.getElementById('ro-live-txt');
    if (t && txt) t.textContent = txt;
  }

  /* ── 渲染 ───────────────────────────────────────────── */
  function resultOf(s, ri) {
    var m = (s.ms || [])[ri] || [];
    return m[2] || '';
  }

  function renderTrack(s) {
    var h = '';
    for (var i = 0; i < 5; i++) {
      var res = resultOf(s, i);
      var cls = 'ro-dot';
      var bd = '';
      if (res === 'success') { cls += ' ok'; bd = '<span class="bd">✓</span>'; }
      else if (res === 'fail') { cls += ' bad'; bd = '<span class="bd">✗</span>'; }
      else if (i === (s.round | 0)) cls += ' cur';
      if (i === viewRound) cls += ' sel';
      h += '<div class="' + cls + '" data-r="' + i + '" role="button" tabindex="0" '
        + 'title="第 ' + (i + 1) + ' 轮 · 需 ' + roundSize(s, i) + ' 人">'
        + roundSize(s, i) + bd + '</div>';
    }
    trackEl.innerHTML = h;
    Array.prototype.forEach.call(trackEl.querySelectorAll('.ro-dot'), function (d) {
      var go = function () { viewRound = parseInt(d.getAttribute('data-r'), 10) || 0; renderTrack(snap); renderBody(snap); };
      d.onclick = go;
      d.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') go(); };
    });
  }

  function renderRoundCard(s, ri) {
    var m = (s.ms || [])[ri] || [];
    var ld = (m[0] == null ? -1 : m[0]);
    var team = m[1] || [];
    var res = m[2] || '';
    var size = roundSize(s, ri);
    var atts = (m[4] || []).slice();
    var vstr = m[5] || '';
    var isCur = ri === (s.round | 0);

    var stCls = res === 'success' ? 'ro-st ok' : res === 'fail' ? 'ro-st bad' : (isCur ? 'ro-st cur' : 'ro-st');
    var stTxt = res === 'success' ? '任务成功' : res === 'fail' ? '任务失败' : (isCur ? '进行中' : '未开始');

    var h = '<div class="ro-card"><h2>第 ' + (ri + 1) + ' 轮'
      + '<span class="' + stCls + '">' + stTxt + '</span>'
      + '<span class="ro-st">需 ' + size + ' 人</span>'
      + '</h2><div class="ro-sep"></div>';

    h += '<div class="ro-row"><span class="lb">队长</span>'
      + (ld >= 0 ? '<b>' + (ld + 1) + ' 号 ' + esc(nm(s, ld)) + '</b>' : '<span style="color:#B9AC96">还没选</span>')
      + '</div>';

    h += '<div class="ro-row" style="margin-top:4px"><span class="lb">队伍</span></div>';
    if (team.length) {
      h += '<div class="ro-chips">';
      for (var t = 0; t < team.length; t++) {
        var pi = team[t];
        h += '<span class="ro-chip' + (pi === ld ? ' lead' : '') + '"><b>' + (pi + 1) + '号</b>' + esc(nm(s, pi)) + '</span>';
      }
      h += '</div>';
    } else {
      h += '<div class="ro-empty">这一轮还没上车</div>';
    }

    var list = atts.slice();
    var lastV = list.length ? (list[list.length - 1][2] || '') : '';
    if (vstr && (!list.length || lastV !== vstr)) list.push([ld, team, vstr, -1]);

    if (!list.length) {
      h += '<div class="ro-empty" style="margin-top:10px">还没有发车记录</div>';
    } else {
      for (var a = 0; a < list.length; a++) {
        var at = list[a] || [];
        var aLd = (at[0] == null ? -1 : at[0]);
        var aTeam = at[1] || [];
        var aV = at[2] || '';
        var passed = at[3] === 1 ? true : at[3] === 0 ? false : (tally(aV, (s.n | 0)).a > Math.floor((s.n | 0) / 2));
        var live = at[3] === -1 && !res;
        var tv = tally(aV, s.n | 0);
        h += '<div class="ro-att">'
          + '<div class="ro-att-h">第 ' + (a + 1) + ' 次发车 · ' + (live ? '投票中' : (passed ? '通过' : '否决'))
          + '<span class="r">同意 ' + tv.a + ' · 反对 ' + tv.r + (live && tv.p ? ' · 未投 ' + tv.p : '') + '</span></div>'
          + '<div class="ro-row" style="margin-top:5px;font-size:12.5px;color:#7C7369">队长 '
          + (aLd >= 0 ? (aLd + 1) + ' 号 ' + esc(nm(s, aLd)) : '—')
          + ' · 上车：' + (aTeam.length ? aTeam.map(function (x) { return (x + 1) + '号'; }).join(' ') : '—')
          + '</div>'
          + votesGrid(s, aV)
          + '</div>';
      }
    }

    return h + '</div>';
  }

  function renderBody(s) {
    var ri = viewRound >= 0 ? viewRound : (s.round | 0);
    bodyEl.innerHTML = renderRoundCard(s, Math.max(0, Math.min(4, ri)));
  }

  function render(s) {
    snap = s;
    var hint = document.getElementById('ro-hint');
    if (hint) hint.style.display = (s && (s.n | 0)) ? '' : 'none';
    if (!s || !(s.n | 0)) {
      if (headEl) headEl.innerHTML = '<b>还没有盘面</b><span class="sp">等主持端开局</span>';
      if (trackEl) trackEl.innerHTML = '';
      if (bodyEl) bodyEl.innerHTML = '<div class="ro-card"><div class="ro-empty">'
        + '链接已经连上房间，但主持端还没开局。等他们点「开始游戏」，这里会自动出现盘面。</div></div>';
      return;
    }
    if (viewRound < 0) viewRound = s.round | 0;

    var ok = 0, bad = 0, i;
    for (i = 0; i < 5; i++) {
      var r0 = resultOf(s, i);
      if (r0 === 'success') ok++; else if (r0 === 'fail') bad++;
    }
    var winTxt = s.w === 'evil' ? '坏人胜' : (s.w ? '好人胜' : '进行中');

    headEl.innerHTML = '<b>' + (s.n | 0) + ' 人局</b>'
      + '<span>第 ' + ((s.round | 0) + 1) + ' / 5 轮</span>'
      + '<span class="g">好人 ' + ok + '/3</span>'
      + '<span class="e">坏人 ' + bad + '/3</span>'
      + '<span class="sp">' + winTxt + '</span>';

    renderTrack(s);
    renderBody(s);

    var dt = new Date(s.ts || Date.now());
    document.getElementById('ro-foot').innerHTML =
      '数据时间 ' + dt.toLocaleTimeString()
      + ' · 主持端一变，这边跟着变'
      + '<div class="lg">本页只显示桌上公开信息：队长、队伍、每次发车的票型、任务成败。<br>'
      + '不含任何身份或失败票归属，也不能操作对局。</div>';
  }

  /* ── 截图 ───────────────────────────────────────────── */
  function shot() {
    var bar = document.getElementById('ro-shot');
    var el = wrap;
    if (!el) return;
    if (bar) bar.disabled = true;
    var done = function (name) { if (bar) bar.disabled = false; };
    try {
      /* perf-boost.js 已经把 html2canvas 包成「第一次调用才下载」 */
      global.html2canvas(el, { backgroundColor: '#EDDFC1', scale: Math.min(2, global.devicePixelRatio || 1), useCORS: true })
        .then(function (canvas) {
          var url = canvas.toDataURL('image/png');
          var a = document.createElement('a');
          var t = new Date();
          a.href = url;
          a.download = '阿瓦隆复盘_' + t.getHours() + String(t.getMinutes()).padStart(2, '0') + '.png';
          document.body.appendChild(a);
          a.click();
          a.remove();
          toast('截图已保存');
          done();
        })
        .catch(function () { toast('截图失败，可直接用系统截屏'); done(); });
    } catch (e) {
      toast('截图失败，可直接用系统截屏');
      done();
    }
  }

  /* ── 数据通道 ───────────────────────────────────────── */
  var joined = false;
  var lastMsgAt = 0, watchTimer = null, sseTry = 0;

  function take(s) {
    if (!s || !(s.n | 0)) return false;
    lastMsgAt = Date.now();
    joined = true;
    setLive(true, ROOM ? '实时同步' : '快照');
    render(s);
    return true;
  }

  /* 从一个主机的 /json 轮询里取出最新一条（从后往前读，最后写的就是最新） */
  function readHostOnce(base, done) {
    try {
      fetch(base + 'avalon-' + ROOM + '/json?poll=1&since=3h', { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.text() : Promise.reject(new Error('http ' + r.status)); })
        .then(function (txt) {
          var lines = String(txt || '').trim().split('\n').filter(Boolean);
          for (var i = lines.length - 1; i >= 0; i--) {
            try {
              var w = JSON.parse(lines[i]);
              var s = JSON.parse(w.message);
              if (s && (s.n | 0)) { done(null, s); return; }
            } catch (e) {}
          }
          done(new Error('empty'));
        })
        .catch(function (e) { done(e || new Error('fetch')); });
    } catch (e) { done(e); }
  }

  /* 两台主机都问一遍，谁给的数据新就用谁的，并且记住这台 ——
     v324：SSE 只能连一台，之前固定连"上次成功的那台"，那台可能根本不是主持端在发的那台，
     于是首屏有盘面、之后再也不动。现在以"谁真给得出数据"为准。 */
  function pollBoth(quiet, done) {
    var order = [relayIdx, relayIdx === 0 ? 1 : 0];
    var best = null, bestHi = -1, left = order.length;
    order.forEach(function (hi) {
      readHostOnce(RELAYS[hi], function (err, s) {
        if (!err && s && (!best || (s.ts || 0) >= (best.ts || 0))) { best = s; bestHi = hi; }
        if (--left === 0) {
          if (best) {
            setRelayIdx(bestHi);
            if (quiet || !snap || (best.ts || 0) > (snap.ts || 0)) take(best);
          }
          if (done) done(!!best);
        }
      });
    });
  }

  /* SSE：先连当前认定的那台，出错就换另一台；换过两次还不行就交给下面的轮询兜底 */
  function openSSE(hi) {
    if (esRef) { try { esRef.close(); } catch (e) {} esRef = null; }
    try {
      var es = new EventSource(RELAYS[hi] + 'avalon-' + ROOM + '/sse');
      esRef = es;
      es.onopen = function () { setLive(true, joined ? '实时同步' : '已连接'); };
      es.onmessage = function (e) {
        try {
          var w = JSON.parse(e.data);
          take(JSON.parse(w && w.message ? w.message : e.data));
        } catch (err) {}
      };
      es.onerror = function () {
        setLive(false, '重连中');
        try { es.close(); } catch (e) {}
        esRef = null;
        sseTry++;
        if (sseTry <= 2) {
          setTimeout(function () { openSSE(hi === 0 ? 1 : 0); }, 1200);
        }
      };
    } catch (e) {}
  }

  function connect() {
    if (BOOT_SNAP && take(BOOT_SNAP)) return;
    if (!ROOM) {
      setLive(false, '无数据');
      render(null);
      return;
    }

    render(null);

    /* ① 先把两台都问一遍，拿到最新盘面，并确定"谁在发" */
    pollBoth(false, function (ok) {
      if (ok) openSSE(relayIdx);
    });

    /* ② 兜底：SSE 在某些网络里会被掐断（尤其是长连接）。
          还没拿到任何盘面时每 2 秒补问一次（刚进来的那几秒不用干等）；
          已经连上后，只要 15 秒没收到新东西，也补问一次。
          这条保证"主持端一变，这边最多晚十几秒也一定会变"。 */
    if (watchTimer) clearInterval(watchTimer);
    watchTimer = setInterval(function () {
      if (!ROOM) return;
      if (!joined) { pollBoth(true, null); return; }
      if (Date.now() - (lastMsgAt || 0) < 15000) return;
      pollBoth(true, null);
    }, 2000);

    try {
      if ('BroadcastChannel' in global) {
        var bc = new BroadcastChannel('avalon-live');
        bcRef = bc;
        bc.onmessage = function (e) {
          if (e.data && e.data.snap && (e.data.type === 'snap' || e.data.type === 'state')) take(e.data.snap);
        };
      }
    } catch (e) {}
  }

  var entered = false;

  /* 地址里的房间换了（页面已经开着，又点了别人发来的另一条链接）：
     把上一间的东西收干净，按新地址重来。*/
  function reset() {
    if (esRef) { try { esRef.close(); } catch (e) {} esRef = null; }
    if (bcRef) { try { bcRef.close(); } catch (e) {} bcRef = null; }
    if (watchTimer) { clearInterval(watchTimer); watchTimer = null; }
    sseTry = 0; lastMsgAt = 0;
    if (wrap) { try { wrap.parentNode.removeChild(wrap); } catch (e) {} wrap = null; }
    var t = document.getElementById('ro-toast');
    if (t) t.className = 'ro-toast';
    snap = null; viewRound = -1; joined = false;
    entered = false;
    FOLLOW = false;
    document.documentElement.removeAttribute('data-ro');
  }

  function boot() {
    if (entered) return;
    var h = readHash();
    ROOM = h.room;
    BOOT_SNAP = h.snap;
    /* 既没有房间码也没有快照 —— 正常对局页，什么也不做 */
    if (!ROOM && !BOOT_SNAP) return;
    entered = true;
    build();
    connect();
  }

  function onHashChange() {
    var h = readHash();
    if (!h.room && !h.snap) { if (entered) reset(); return; }
    if (!entered) { boot(); return; }
    if (h.room !== ROOM) { reset(); boot(); }
  }

  /* 真的动手点过设置页的控件 → 认为他要自己开局，点「游戏」就不再被带去同桌的桌。
     （页面默认停在设置页，所以不能靠「进过设置页」判断，只能靠「摸过控件」） */
  function markSetupTouched(e) {
    try {
      var t = e.target;
      var pg = document.getElementById('page-setup');
      if (pg && t && pg.contains(t)) sessionStorage.setItem('avalon-setup-visit', '1');
    } catch (err) {}
  }
  document.addEventListener('pointerdown', markSetupTouched, true);
  document.addEventListener('change', markSetupTouched, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
  } else {
    setTimeout(boot, 0);
  }
  global.addEventListener('hashchange', onHashChange);
  global.addEventListener('pageshow', function () { setTimeout(onHashChange, 0); });

  global.AvalonReplay = {
    render: render,
    room: function () { return ROOM; },
    tryFollow: tryFollow,
    exit: exitFollow,
    following: function () { return FOLLOW; },
    status: function () { return { room: ROOM, boot: !!BOOT_SNAP, entered: entered, follow: FOLLOW, snap: !!snap }; }
  };
})(window);
