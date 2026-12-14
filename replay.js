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
  var boardBlockedUntil = 0;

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
    /* ── v328：只读页直接用记录界面（与游戏里那张截图同版式） ── */
    + '#ro-wrap .ro-live-line{display:flex;align-items:center;gap:6px;font-size:11.5px;color:#7C7369;'
    + 'padding:2px 4px 8px;font-variant-numeric:tabular-nums}'
    + '#ro-wrap .ro-live-line i{width:7px;height:7px;border-radius:50%;background:#8E8579;display:block}'
    + '#ro-wrap .ro-live-line.on i{background:#07C160;box-shadow:0 0 0 3px rgba(7,193,96,.18)}'
    + '#ro-wrap .hci-modal{width:100%;max-width:100%;max-height:none;overflow:visible;'
    + 'box-shadow:none;animation:none;margin:0;border-radius:14px}'
    + '#ro-wrap .hci-modal-body{max-height:none;overflow:visible;flex:0 0 auto}'
    + '.ro-fab{position:fixed;right:16px;bottom:18px;z-index:9400;font:inherit;font-size:13px;font-weight:800;'
    + 'height:44px;padding:0 18px;border-radius:999px;cursor:pointer;border:1.4px solid #6B625D;'
    + 'background:#FAF5E9;color:#3B2A26;box-shadow:0 3px 0 #CDBB99}'
    + '.ro-fab:active{transform:translateY(1px);box-shadow:0 2px 0 #CDBB99}'
    + '.ro-fab[disabled]{opacity:.6}'
    /* 只读视图里不应该再出现「断网也能继续打这一局」这类对局提示 */
    + 'html[data-ro="1"] #offline-banner,html[data-ro="1"] #avalon-offline-banner,html[data-ro="1"] #av-offline{display:none !important}'
    /* ── v326：多桌选择 ── */
    + '#ro-pick{position:fixed;inset:0;z-index:9200;overflow-y:auto;-webkit-overflow-scrolling:touch;'
    + 'background:radial-gradient(circle at 20% 0%,rgba(255,255,255,.55),transparent 60%),#EDDFC1;color:#2E2A26;'
    + 'font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased}'
    + '#ro-pick .pk-in{max-width:620px;margin:0 auto;padding:16px 14px 30px}'
    + '.pk-h{display:flex;align-items:center;gap:9px}'
    + '.pk-h .t{font-size:18px;font-weight:800;letter-spacing:.01em}'
    + '.pk-h .c{font-size:11.5px;font-weight:800;color:#3B2A26;background:#F4C975;border:1px solid #96690F;border-radius:999px;padding:2px 9px}'
    + '.pk-sub{font-size:12.5px;color:#6F665C;line-height:1.75;margin:6px 0 14px}'
    + '.pk-card{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;color:inherit;cursor:pointer;'
    + 'margin-bottom:13px;background:#FAF5E9;border:1.4px solid #6B625D;border-radius:15px;box-shadow:0 3px 0 #CDBB99;padding:13px 14px 11px}'
    + '.pk-card:active{transform:translateY(1px);box-shadow:0 2px 0 #CDBB99}'
    + '.pk-top{display:flex;align-items:center;gap:7px;flex-wrap:wrap}'
    + '.pk-top .big{font-size:17px;font-weight:800;font-variant-numeric:tabular-nums}'
    + '.pk-top .ago{margin-left:auto;font-size:11.5px;color:#7C7369;font-variant-numeric:tabular-nums;white-space:nowrap}'
    + '.pk-line{display:flex;align-items:center;gap:10px;margin:10px 0 2px}'
    + '.pk-line .pk-dots{margin:0}'
    + '.pk-score{margin-left:auto;font-size:11.5px;color:#6F665C;font-variant-numeric:tabular-nums;white-space:nowrap}'
    + '.pk-dots{display:flex;align-items:center;gap:7px;margin:10px 0 2px}'
    + '.pk-dot{width:31px;height:31px;border-radius:50%;display:flex;align-items:center;justify-content:center;'
    + 'font-size:12.5px;font-weight:800;font-variant-numeric:tabular-nums;background:#DFD2B8;border:1.3px solid #A8967A;color:#4A403A}'
    + '.pk-dot.ok{background:#07C160;border-color:#04813F;color:#fff}'
    + '.pk-dot.bad{background:#C4472F;border-color:#8C2F1C;color:#fff}'
    + '.pk-dot.cur{background:#F4C975;border-color:#96690F;color:#3B2A26}'
    + '.pk-lb{font-size:11.5px;font-weight:800;color:#7C7369;margin:9px 0 4px}'
    + '.pk-roles,.pk-names{display:flex;flex-wrap:wrap;gap:5px}'
    + '.pk-role{font-size:12px;font-weight:700;padding:3px 8px;border-radius:7px;background:#F1E5CA;border:1px solid #A8967A;color:#2E2A26}'
    + '.pk-role.evil{background:#FBEAE5;border-color:#C4472F;color:#8C2F1C}'
    + '.pk-role.flag{background:#EAF9F0;border-color:#04813F;color:#04693A;font-weight:800}'
    + '.pk-name{font-size:12px;padding:3px 7px;border-radius:7px;background:#FEFAEF;border:1px solid #DDD0B8;color:#3B342D;white-space:nowrap}'
    + '.pk-name b{font-family:ui-monospace,monospace;font-size:10.5px;color:#7C7369;margin-right:3px;font-weight:700}'
    + '.pk-go{display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-top:11px;padding-top:9px;'
    + 'border-top:1px dashed #D8C9AE;font-size:13px;font-weight:800;color:#3B2A26}'
    + '.pk-go .ar{width:22px;height:22px;border-radius:50%;background:#F4C975;border:1px solid #96690F;'
    + 'display:flex;align-items:center;justify-content:center;font-size:14px;line-height:1;padding-bottom:1px}'
    + '.pk-foot{margin-top:18px;text-align:center;font-size:12px;color:#7C7369}'
    + '.pk-foot a{color:#7C7369;text-decoration:none;border-bottom:1px solid #CDBB99;padding-bottom:1px}'
    + '.pk-note{font-size:12px;color:#8A7F72;margin-top:2px}'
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
      +   '<div class="ro-live-line" id="ro-live"><i></i><span id="ro-live-txt">连接中</span></div>'
      +   '<div id="ro-body"></div>'
      +   '<div class="ro-foot" id="ro-foot"></div>'
      +   '<div class="ro-exit-line" id="ro-exit-line" style="display:none">'
      +     '<a href="javascript:void 0" id="ro-switch-link">换一桌看</a>'
      +     '<span style="color:#CDBB99"> · </span>'
      +     '<a href="javascript:void 0" id="ro-exit-link">这台设备要自己开局？退出只读</a>'
      +   '</div>'
      + '</div>'
      + '<button class="ro-fab" id="ro-shot" type="button">截图</button>';
    document.body.appendChild(wrap);

    headEl = null;
    trackEl = null;
    bodyEl = document.getElementById('ro-body');
    liveEl = document.getElementById('ro-live');

    document.getElementById('ro-shot') &&
      (document.getElementById('ro-shot').onclick = shot);
    var exLink = document.getElementById('ro-exit-link');
    if (exLink) exLink.onclick = function (ev) { if (ev) ev.preventDefault(); exitFollow(); };
    var swLink = document.getElementById('ro-switch-link');
    if (swLink) swLink.onclick = function (ev) {
      if (ev) ev.preventDefault();
      toast('正在看还有哪几桌…');
      freshTables(function (list, failed) {
        if (failed || !list.length) { toast('这会儿没扫到别的桌'); return; }
        if (list.length < 2) { toast('现在只有这一桌在打'); return; }
        reset();
        showPicker(list);
      });
    };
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
        .then(function (r) {
          /* 公共 ntfy 每个 IP 有请求配额，撞上就 429。记住这个时刻，一分钟内不再硬问，
             改用上次的看板缓存，免得越问越死。 */
          if (r.status === 429) { boardBlockedUntil = Date.now() + 60000; return Promise.reject(new Error('429')); }
          return r.ok ? r.text() : Promise.reject(new Error('http ' + r.status));
        })
        .then(function (txt) {
          /* v326：备用主机偶发「200 但正文为空」，以前当成成功，于是永远看不到任何一桌。
             没有一行 JSON 就当这台没给数据，换另一台去问。 */
          if (!/\{/.test(String(txt || ''))) { finish(new Error('empty')); return; }
          finish(null, txt);
        })
        .catch(function (e) { finish(e || new Error('fetch')); });
    } catch (e) { finish(e); }
  }

  /* v322：按「上次成功的那个主机」优先，失败自动换另一个；每个主机 3 秒上限 */
  /* v326：两台主机并行问，谁先给出有效数据就用谁。
     以前是一台失败才问下一台，碰上「备用主机 200 但正文为空」就白等到超时。 */
  function fetchBoardOnce(ms, done) {
    var settled = false, left = BOARDS.length;
    BOARDS.forEach(function (b, hi) {
      var base = b.replace('/avalon-table-board', '');
      fetchOne(base, ms, function (err, txt) {
        if (settled) return;
        if (!err && txt) { settled = true; setRelayIdx(hi); done(null, txt); return; }
        if (--left === 0) { settled = true; done(new Error('all hosts failed')); }
      });
    });
  }

  function freshTables(cb) {
    var tries = 0;
    function run() {
      tries++;
      if (Date.now() < boardBlockedUntil) {
        var bc = readBoardCache();
        if (bc) { cb(bc, false, true); return; }
        cb([], true);
        return;
      }
      /* 每台 3 秒上限、两台并行；第一轮全失败就再来一轮——
         刚打开页面时 Service Worker 正在装资源，很容易把首轮挤掉 */
      fetchBoardOnce(3000, function (err, txt) {
        if (err) {
          if (tries < 2) { run(); return; }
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
          /* v326：只认「还在跳的」——10 分钟内都可能，但心跳是每 15 秒一次，
             超过 90 秒没动静的当作已经打完了，不再拿来当"正在进行的局" */
          if (now - (byRoom[k].ts || 0) <= 90000) out.push(byRoom[k]);
        }
        if (!out.length && all.length) {
          all.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
          if (now - (all[0].ts || 0) <= 90000) out = [all[0]];
        }
        out.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
        if (out.length) writeBoardCache(out);
        cb(out, false, false);
      });
    }
    run();
  }

  /* ── 多桌选择（v326）──────────────────────────────────
     看板上同时有 ≥2 桌在打时才出现这一页：把每一桌的人数、配置、
     进度、名单都摆出来，点一桌进去看，只读、不影响他们。 */
  var pickEl = null, pickTimer = null, pickList = [], detailAt = {};
  var EVIL_ROLE_NAMES = ['莫甘娜', '刺客', '莫德雷德', '奥伯伦', '爪牙', '兰斯洛特(红)'];

  function agoText(ts) {
    var d = Math.max(0, Date.now() - (ts || 0));
    if (d < 4000) return '刚刚还在动';
    if (d < 60000) return Math.round(d / 1000) + ' 秒前';
    if (d < 3600000) return Math.round(d / 60000) + ' 分钟前';
    return '很久没动';
  }

  /* 心跳里已经带了人数、轮次、配置、名单和每轮结果，凑成一份「够画卡片」的盘面。
     不再逐桌去翻房间消息：公共 ntfy 的 GET 有配额，翻多了直接 429，反而一桌都看不到。 */
  function snapOfBeat(t) {
    var n = t.n | 0;
    var res = String(t.res || '');
    var ms = [], i;
    for (i = 0; i < 5; i++) {
      var c = res.charAt(i);
      ms.push([-1, [], c === 's' ? 'success' : c === 'f' ? 'fail' : '', 0, [], '']);
    }
    return {
      n: n,
      round: t.round | 0,
      ms: ms,
      names: (t.names || []).slice(0, n),
      cfg: t.cfg || null,
      w: t.w || ''
    };
  }

  /* ── 卡片 ───────────────────────────────────────────── */
  function roleChips(s) {
    var roles = ((s.cfg && s.cfg.r) || []).slice();
    var n = s.n | 0;
    if (!roles.length) return '';
    var other = [], i, r;
    for (i = 0; i < roles.length; i++) {
      r = String(roles[i] || '');
      if (r && r !== '忠臣') other.push(r);
    }
    var loyal = n - other.length;
    var h = '';
    if (loyal > 0) h += '<span class="pk-role">忠臣×' + loyal + '</span>';
    for (i = 0; i < other.length; i++) {
      h += '<span class="pk-role' + (EVIL_ROLE_NAMES.indexOf(other[i]) >= 0 ? ' evil' : '') + '">' + esc(other[i]) + '</span>';
    }
    if (s.cfg && s.cfg.L) h += '<span class="pk-role flag">湖中女神</span>';
    if (s.cfg && s.cfg.X) h += '<span class="pk-role flag">王者之剑</span>';
    return h;
  }

  function cardHtml(t, d) {
    var s = d || { n: t.n | 0, round: t.round | 0, ms: [], names: [] };
    /* 房间消息没翻到（或对方还是老版本没带配置）时，用心跳里的配置先顶上 */
    if (!s.cfg && t.cfg) s = { n: s.n, round: s.round, ms: s.ms, names: s.names, w: s.w, cfg: t.cfg };
    var n = (s.n | 0) || (t.n | 0);
    var round = s.round | 0;
    var ended = !!s.w;
    var dots = '', i;
    for (i = 0; i < 5; i++) {
      var m = (s.ms || [])[i] || [];
      var res = m[2] || '';
      var cls = 'pk-dot', txt = roundSize(s, i);
      if (res === 'success') { cls += ' ok'; txt = '✓'; }
      else if (res === 'fail') { cls += ' bad'; txt = '✗'; }
      else if (i === round && !ended) { cls += ' cur'; }
      dots += '<div class="' + cls + '">' + txt + '</div>';
    }
    var status = ended ? '已结束' : (round > 0 ? '第 ' + (round + 1) + '/5 轮' : '刚开局');
    var stCls = ended ? 'ro-st bad' : 'ro-st cur';

    /* 比分：心跳里的 res 已经标了每轮成败 */
    var res = String(t.res || '');
    var win = 0, lose = 0;
    for (i = 0; i < res.length; i++) {
      if (res.charAt(i) === 's') win++;
      else if (res.charAt(i) === 'f') lose++;
    }

    var names = '';
    var nl = (s.names || []).slice(0, n);
    for (i = 0; i < nl.length; i++) {
      names += '<span class="pk-name"><b>' + (i + 1) + '</b>' + esc(nl[i] || ('座位' + (i + 1))) + '</span>';
    }
    var roles = roleChips(s);

    return '<div class="pk-card" data-room="' + esc(String(t.room || '')) + '" role="button" tabindex="0">'
      + '<div class="pk-top"><span class="big">' + n + ' 人局</span>'
      + '<span class="' + stCls + '">' + status + '</span>'
      + '<span class="ago">' + agoText(t.ts) + '</span></div>'
      + '<div class="pk-line"><div class="pk-dots">' + dots + '</div>'
      + '<span class="pk-score">' + (win || lose ? '好人 ' + win + ' · 坏人 ' + lose : '尚无结果') + '</span></div>'
      + (names ? '<div class="pk-lb">名单</div><div class="pk-names">' + names + '</div>'
               : '<div class="pk-note">名单还没同步到，进去就能看到</div>')
      + (roles ? '<div class="pk-lb">配置</div><div class="pk-roles">' + roles + '</div>'
               : '<div class="pk-note">配置还没同步到</div>')
      + '<div class="pk-go">进入只读<span class="ar">›</span></div>'
      + '</div>';
  }

  function bindCards() {
    if (!pickEl) return;
    Array.prototype.forEach.call(pickEl.querySelectorAll('.pk-card'), function (el) {
      var go = function () {
        var room = el.getAttribute('data-room');
        var t = null, i;
        for (i = 0; i < pickList.length; i++) if (String(pickList[i].room) === room) t = pickList[i];
        if (!t) return;
        closePicker();
        enterFollow(t);
      };
      el.onclick = go;
      el.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    });
  }

  function renderPickCards() {
    if (!pickEl) return;
    var box = document.getElementById('pk-list');
    if (!box) return;
    var list = pickList.slice(0, 6);
    var cnt = document.getElementById('pk-count');
    if (cnt) cnt.textContent = list.length + ' 桌';
    if (!list.length) {
      box.innerHTML = '<div class="pk-note" style="line-height:1.9">这会儿没扫到正在进行的局。<br>'
        + '主持端停在「游戏」页就会每 15 秒发一次心跳，稍等一下再进来。</div>';
      return;
    }
    box.innerHTML = list.map(function (t) { return cardHtml(t, snapOfBeat(t)); }).join('');
    bindCards();
  }

  function refreshPick() {
    if (!pickEl) return;
    freshTables(function (list, failed) {
      if (failed || !list || !list.length || !pickEl) return;
      var sig = function (a) { return a.map(function (x) { return x.room + '@' + x.ts; }).join(','); };
      if (sig(list) === sig(pickList)) return;
      pickList = list;
      renderPickCards();
    });
  }

  function showPicker(list) {
    if (entered) return;
    injectStyle();
    document.documentElement.setAttribute('data-ro', '1');
    if (!pickEl) {
      pickEl = document.createElement('div');
      pickEl.id = 'ro-pick';
      pickEl.className = 'ro-pick';
      document.body.appendChild(pickEl);
    }
    pickList = (list || []).slice();
    pickEl.innerHTML = ''
      + '<div class="pk-in">'
      +   '<div class="pk-h"><span class="t">正在进行的对局</span><span class="c" id="pk-count">' + pickList.length + ' 桌</span></div>'
      +   '<div class="pk-sub">点一桌进去看：只读，不会影响他们打牌。同时有两桌以上才会出现这一页。</div>'
      +   '<div id="pk-list"></div>'
      +   '<div class="pk-foot"><a href="javascript:void 0" id="pk-self">这台设备要自己开局</a></div>'
      + '</div>';
    var self = document.getElementById('pk-self');
    if (self) self.onclick = function (ev) {
      if (ev) ev.preventDefault();
      closePicker();
      if (typeof global.showPage === 'function') global.showPage('setup');
    };
    renderPickCards();
    if (pickTimer) clearInterval(pickTimer);
    pickTimer = setInterval(refreshPick, 20000);
  }

  function closePicker() {
    if (pickTimer) { clearInterval(pickTimer); pickTimer = null; }
    if (pickEl) { try { pickEl.parentNode.removeChild(pickEl); } catch (e) {} pickEl = null; }
    if (!entered) { try { document.documentElement.removeAttribute('data-ro'); } catch (e) {} }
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
      /* v326：缓存里就有两桌以上 → 直接摆出来让他挑，不再替他把第一桌定下来 */
      if (raw.list && raw.list.length >= 2) {
        showPicker(raw.list);
        done('ok', 'stale');
        setTimeout(refreshPick, 1200);
        return;
      }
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
        if (pickEl) return;               /* 正在让他挑桌，别替他把页面换掉 */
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
      if (list.length >= 2) { showPicker(list); done('ok'); return; }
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

  /* ── v328：只读页直接显示「记录界面」 ──────────────────
     游戏里点截图出的那张图，就是 buildHistoryModalHtml 渲染的记录卡。
     这里把同一份 HTML 直接铺在页面上（hideIdentities / liveBadge 与截图同口径），
     于是页面和截图从版式到内容完全是一套东西，不再有两份只读样式。
     记录由主持端发布（grabRec）；主持端还是旧版本、或网络没通时，
     用房间快照临时拼一份同样的记录顶上，先能看，等记录到了再换成真的。 */
  var REC = null, recBusy = false, recAt = 0;

  function labelAt(s, i) {
    if (i == null || i < 0) return '';
    return (i + 1) + '号 ' + nm(s, i);
  }

  function votesOf(s, vstr) {
    var o = {}, n = s.n | 0;
    for (var k = 0; k < n; k++) {
      var c = String(vstr || '').charAt(k);
      o[labelAt(s, k)] = (c === 'a' ? 'approve' : c === 'r' ? 'reject' : 'pending');
    }
    return o;
  }

  /* 仅作兜底：把房间快照拼成同形状的记录（没有剑/湖女的细节） */
  function recFromSnap(s) {
    var n = s.n | 0, ids = [], i;
    for (i = 0; i < n; i++) ids.push({ name: nm(s, i), role: '', index: i });
    var ms = (s.ms || []).map(function (m, ri) {
      m = m || [];
      var ld = (m[0] == null ? -1 : m[0]);
      var atts = (m[4] || []).map(function (a) {
        a = a || [];
        return {
          team: (a[1] || []).map(function (x) { return labelAt(s, x); }),
          votes: votesOf(s, a[2]),
          leader: (a[0] == null ? -1 : a[0]),
          approved: a[3] === 1
        };
      });
      return {
        round: ri, size: (m[3] | 0) || roundSize(s, ri), leader: ld,
        team: (m[1] || []).map(function (x) { return labelAt(s, x); }),
        result: (m[2] || null), failCount: 0, shieldedFails: 0, failVoters: [],
        exCanceled: 0, exCanceledTarget: null, launchFailures: 0,
        launchAttempts: atts, votes: votesOf(s, m[5])
      };
    });
    return {
      date: '', startTime: '', endTime: '', playerCount: n, winner: s.w || '',
      identities: ids, missions: ms, currentRound: s.round | 0,
      activeRoles: (s.cfg && s.cfg.r) || [],
      excaliburEnabled: !!(s.cfg && s.cfg.X),
      ladyCheckHistory: [], excaliburHistory: [], identityMarks: [],
      assassinTarget: null, assassinSuccess: false
    };
  }

  function paintRec(rec) {
    if (!bodyEl || !rec) return false;
    if (typeof global.buildHistoryModalHtml !== 'function') return false;
    var html = '';
    try {
      html = global.buildHistoryModalHtml(rec, '', { forImage: true, hideIdentities: true, liveBadge: true });
    } catch (e) { html = ''; }
    if (!html) return false;
    bodyEl.innerHTML = html;
    var modal = bodyEl.querySelector('.hci-modal');
    if (!modal) return false;
    /* 页面上按整篇铺开，不裁滚动、不带外阴影（与出图那套一致） */
    modal.style.maxHeight = 'none';
    modal.style.overflow = 'visible';
    modal.style.boxShadow = 'none';
    modal.style.animation = 'none';
    var bd = modal.querySelector('.hci-modal-body');
    if (bd) { bd.style.maxHeight = 'none'; bd.style.overflow = 'visible'; bd.style.flex = '0 0 auto'; }
    var ft = modal.querySelector('.hci-modal-footer');
    if (ft && ft.parentNode) ft.parentNode.removeChild(ft);
    return true;
  }

  function refreshRec(done) {
    var cb = (typeof done === 'function') ? done : null;
    if (!ROOM) { if (cb) cb(null); return; }
    if (recBusy) { if (cb) cb(REC); return; }
    recBusy = true;
    grabRec(function (rec) {
      recBusy = false;
      recAt = Date.now();
      if (rec) { REC = rec; if (snap) paintRec(REC); }
      if (cb) cb(rec || REC);
    });
  }

  function render(s) {
    snap = s;
    if (!s || !(s.n | 0)) {
      if (bodyEl) bodyEl.innerHTML = '<div class="hci-modal" style="padding:18px 16px">'
        + '<div class="hci-modal-title">阿瓦隆对局复盘</div>'
        + '<div style="font-size:13.5px;color:#7C7369;line-height:1.9;margin-top:10px">'
        + '链接已经连上房间，但主持端还没开局。等他们点「开始游戏」，这里会自动出现盘面。</div></div>';
      return;
    }
    /* 有真记录就画真记录（和截图同一份）；没有就先用快照拼一份 */
    if (!(REC && paintRec(REC))) paintRec(recFromSnap(s));
    /* 记录另开一条主题，取一次要一个请求，节流 4 秒、页面在后台就不取 */
    if (!REC || (Date.now() - recAt > 4000 && !document.hidden)) refreshRec();

    var dt = new Date(s.ts || Date.now());
    var foot = document.getElementById('ro-foot');
    if (foot) foot.innerHTML =
      '数据时间 ' + dt.toLocaleTimeString()
      + ' · 主持端一变，这边跟着变'
      + '<div class="lg">本页只显示桌上公开信息：队长、队伍、每次发车的票型、任务成败。<br>'
      + '不含任何身份或失败票归属，也不能操作对局。</div>';
  }

  /* ── 截图 ───────────────────────────────────────────── */
  /* v327：截图必须和「游戏里点截图」出的那张一模一样。
     主持端点截图时，是把当前对局拼成一份记录，交给 buildHistoryModalHtml 渲染
     成离屏 DOM 再出图；只读端以前是自己拍只读页，版式内容全不一样。
     现在主持端把那份记录压好发在 avalon-<房间码>-rec，这里取回来喂给同一个
     渲染函数 _renderRecordDomToCanvas，出图与主持端完全一致。
     取不到记录（老版本主持端 / 网络不通）才退回拍整页。 */
  function unpackStr(s, names) {
    if (typeof s !== 'string' || s.charAt(0) !== '\u0001') return s;
    var seat = parseInt(s.slice(1), 10);
    if (isNaN(seat) || seat < 0 || seat >= names.length) return s;
    return (seat + 1) + '号 ' + (names[seat] || ('玩家' + (seat + 1)));
  }

  function unpackRec(o, names) {
    if (o === null || o === undefined) return o;
    if (typeof o === 'string') return unpackStr(o, names);
    if (typeof o !== 'object') return o;
    var out, k;
    if (Object.prototype.toString.call(o) === '[object Array]') {
      out = [];
      for (k = 0; k < o.length; k++) out.push(unpackRec(o[k], names));
      return out;
    }
    out = {};
    for (k in o) {
      if (!Object.prototype.hasOwnProperty.call(o, k)) continue;
      out[unpackStr(k, names)] = unpackRec(o[k], names);
    }
    return out;
  }

  function fetchRecOnce(base) {
    return new Promise(function (resolve) {
      var ctl = null, timer = null;
      try { ctl = new AbortController(); } catch (e) {}
      if (ctl) timer = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 6000);
      var url = base + 'avalon-' + ROOM + '-rec/json?poll=1&since=12h';
      global.fetch(url, { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.text(); })
        .then(function (txt) {
          if (timer) clearTimeout(timer);
          var best = null;
          String(txt || '').split('\n').forEach(function (ln) {
            if (!ln || ln.indexOf('{') < 0) return;
            var w, m;
            try { w = JSON.parse(ln); } catch (e) { return; }
            if (!w || w.event !== 'message' || !w.message) return;
            try { m = JSON.parse(w.message); } catch (e) { return; }
            if (!m || !m.r || !m.n) return;
            if (!best || (m.t || 0) > (best.t || 0)) best = m;
          });
          resolve(best);
        })
        .catch(function () { if (timer) clearTimeout(timer); resolve(null); });
    });
  }

  function grabRec(cb) {
    if (!ROOM) { cb(null); return; }
    Promise.all([fetchRecOnce(RELAYS[0]), fetchRecOnce(RELAYS[1])].map(function (p) {
      return p.catch(function () { return null; });
    })).then(function (arr) {
      var best = null;
      arr.forEach(function (m) { if (m && (!best || (m.t || 0) > (best.t || 0))) best = m; });
      if (!best) { cb(null); return; }
      var rec = null;
      try { rec = global.fromRecordV2(unpackRec(best.r, best.n || [])); } catch (e) { rec = null; }
      /* 局次文字是主持端按本机历史算的，只读端没有这份历史，渲染前顶上去 */
      if (rec && best.g && typeof global.liveTodayGameText === 'function') {
        (function (txt) { global.liveTodayGameText = function () { return txt; }; })(String(best.g));
      }
      cb(rec);
    }).catch(function () { cb(null); });
  }

  function saveBlob(blob, name) {
    try {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = name || '阿瓦隆_进行中.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    } catch (e) {}
  }

  /* 兜底：取不到记录时，仍旧把当前这张记录卡拍下来（至少能存下来） */
  function shotFallback(done) {
    var el = bodyEl || wrap;
    if (!el) { done(); return; }
    try {
      global.html2canvas(el, { backgroundColor: '#EDDFC1', scale: Math.min(2, global.devicePixelRatio || 1), useCORS: true })
        .then(function (canvas) {
          canvas.toBlob(function (b) {
            if (!b) { toast('截图失败，可直接用系统截屏'); done(); return; }
            var t = new Date();
            saveBlob(b, '阿瓦隆复盘_' + t.getHours() + String(t.getMinutes()).padStart(2, '0') + '.png');
            toast('截图已保存');
            done();
          }, 'image/png');
        })
        .catch(function () { toast('截图失败，可直接用系统截屏'); done(); });
    } catch (e) {
      toast('截图失败，可直接用系统截屏');
      done();
    }
  }

  function shot() {
    var bar = document.getElementById('ro-shot');
    var el = bodyEl || wrap;
    if (!el) return;
    if (bar) bar.disabled = true;
    var done = function () { if (bar) bar.disabled = false; };
    var canSame = (typeof global._renderRecordDomToCanvas === 'function')
      && (typeof global.fromRecordV2 === 'function');
    if (!canSame) { shotFallback(done); return; }
    toast('正在生成截图…');
    var finished = false;
    var fb = function () { if (finished) return; finished = true; shotFallback(done); };
    grabRec(function (rec) {
      if (finished) return;
      if (!rec) { fb(); return; }
      /* 页面上显示的也就是这一份，点完截图后页面顺带对齐 */
      REC = rec;
      recAt = Date.now();
      paintRec(rec);
      try {
        global._renderRecordDomToCanvas(rec, { hideIdentities: true, liveBadge: true }, 4,
          function (blob, canvas, scale, err, fileName) {
            if (finished) return;
            if (!blob) { fb(); return; }
            finished = true;
            saveBlob(blob, fileName || '阿瓦隆_进行中.png');
            toast('截图已保存');
            done();
          }, '阿瓦隆_进行中');
      } catch (e) { fb(); }
    });
  }

  /* ── 数据通道 ───────────────────────────────────────── */
  var joined = false;
  var lastMsgAt = 0, watchTimer = null, sseTry = 0, watchTick = 0;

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
    watchTick = 0;
    watchTimer = setInterval(function () {
      if (!ROOM) return;
      watchTick++;
      if (!joined) {
        /* 刚进来的 30 秒每 2 秒补问一次；还不行就松到 6 秒一次，
           避免把公共 ntfy 的请求配额打光（打光就是 429，反而全都不通） */
        if (watchTick > 15 && watchTick % 3 !== 0) return;
        pollBoth(true, null);
        return;
      }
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
    closePicker();
    if (esRef) { try { esRef.close(); } catch (e) {} esRef = null; }
    if (bcRef) { try { bcRef.close(); } catch (e) {} bcRef = null; }
    if (watchTimer) { clearInterval(watchTimer); watchTimer = null; }
    sseTry = 0; lastMsgAt = 0; watchTick = 0;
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
    status: function () { return { room: ROOM, boot: !!BOOT_SNAP, entered: entered, follow: FOLLOW, snap: !!snap }; },
    _fresh: freshTables,
    _showPicker: showPicker,
    _pick: function () { return pickList; },
    _unpackRec: unpackRec,
    _grabRec: grabRec,
    _shot: shot
  };
})(window);
