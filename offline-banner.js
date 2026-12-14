/*! 阿瓦隆 · 离线优先提示 v1.0
 *
 *  线下牌局断网是常态。原来的表现是"默默失败"，
 *  玩家不知道记录到底存进去了没有，于是开始慌。
 *  这里只做一件事：把状态说清楚。
 *
 *    断网时   → 顶部常驻一条浅黄提示：本局照常记录，联网后自动同步
 *    恢复时   → 变成绿色 2 秒后淡出：已恢复连接
 *    真正写盘失败 → 红色：这条没存上，点这里重试
 *
 *  接入：app-v295.min.js 之后加 <script defer src="./offline-banner.js"></script>
 *  不依赖任何业务函数，也不需要改原有代码。
 */
(function () {
  'use strict';

  if (window.__avalonOfflineBanner) return;
  window.__avalonOfflineBanner = true;

  var CSS = ''
    + '#av-offline{position:fixed;left:0;right:0;top:0;z-index:9600;'
    + 'display:flex;align-items:center;justify-content:center;gap:8px;'
    + 'padding:calc(8px + env(safe-area-inset-top,0px)) 14px 8px;'
    + 'font-size:13px;line-height:1.4;font-weight:600;letter-spacing:.01em;'
    + 'transform:translateY(-100%);transition:transform .24s cubic-bezier(.2,.8,.2,1);'
    + 'font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}'
    + '#av-offline.show{transform:translateY(0)}'
    + '#av-offline.off{background:#F7E7BD;color:#6B4E15;border-bottom:1px solid #D9C48E}'
    + '#av-offline.on{background:#DDF2E4;color:#04692F;border-bottom:1px solid #A9D6B9}'
    + '#av-offline.err{background:#F7DCD5;color:#8C2F1C;border-bottom:1px solid #E0A695}'
    + '#av-offline .dot{width:7px;height:7px;border-radius:50%;background:currentColor;'
    + 'animation:av-blink 1.6s ease-in-out infinite}'
    + '#av-offline.on .dot,#av-offline.err .dot{animation:none}'
    + '@keyframes av-blink{0%,100%{opacity:1}50%{opacity:.25}}'
    + '@media (prefers-reduced-motion:reduce){#av-offline{transition:none}#av-offline .dot{animation:none}}';

  var el = null;
  var hideTimer = 0;

  function ensure() {
    if (el) return el;
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    el = document.createElement('div');
    el.id = 'av-offline';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
    return el;
  }

  function paint(kind, text) {
    var e = ensure();
    e.className = kind;
    e.innerHTML = '<span class="dot"></span><span>' + text + '</span>';
    // 强制一次回流，保证 transform 过渡能触发
    void e.offsetHeight;
    e.classList.add('show');
  }

  function hide(delay) {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      if (el) el.classList.remove('show');
    }, delay || 0);
  }

  function offline() {
    paint('off', '当前离线 · 本局照常记录，联网后自动同步');
  }

  function online() {
    paint('on', '已恢复连接');
    hide(2200);
  }

  /* 真正的写盘失败：包一层 localStorage.setItem，抛错时提示重试 */
  try {
    var raw = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      try {
        return raw.call(this, k, v);
      } catch (err) {
        // 配额满 / 隐私模式
        paint('err', '这条记录没存上（存储已满），点这里重试');
        el.onclick = function () {
          try { raw.call(localStorage, k, v); el.className = 'on'; hide(1500); }
          catch (e2) { /* 仍然失败就留着提示 */ }
        };
        throw err;
      }
    };
  } catch (e) {}

  if ('onLine' in navigator && !navigator.onLine) offline();
  window.addEventListener('offline', offline);
  window.addEventListener('online', online);

  /* 离线就绪：SW 接管且缓存已落地后，提示一次"断网也能打这一局"。
     这是「离线优先」真正要保证的东西 —— 玩家得知道自己现在不怕断网。 */
  function readyChip() {
    try {
      if (!('serviceWorker' in navigator)) return;
      if (sessionStorage.getItem('av-offline-ready')) return;
      if (!navigator.serviceWorker.controller) return;
      if (!(window.caches && caches.keys)) return;
      caches.keys().then(function (keys) {
        var has = keys.some(function (k) { return k.indexOf('avalon-pwa-') === 0; });
        if (!has) return;
        sessionStorage.setItem('av-offline-ready', '1');
        paint('on', '已缓存 · 断网也能继续打这一局');
        hide(3000);
      }).catch(function () {});
    } catch (e) {}
  }
  setTimeout(readyChip, 1600);

  /* 首屏检查一次：有些环境 navigator.onLine 一直是 true，
     但连不上后端。只在应用报错时才有必要加探测，这里保持克制。 */
})();
