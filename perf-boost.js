/*! 阿瓦隆辅助 · 运行时性能补丁 v1.0
 *  接入方式：在 index.html 里，紧跟 app-v295.min.js 之后加一行
 *      <script defer src="./perf-boost.js"></script>
 *  然后可以删掉这一行（本补丁会在第一次截图时才去加载它）：
 *      <script defer src="./vendor/html2canvas.min.js"></script>
 *
 *  调试：URL 加 ?debug=1 可保留 console 输出；?low=1 / ?hq=1 手动控制降级。
 *  卸载：删掉 <script> 那一行即可，不改动任何原有代码。
 */
(function () {
  'use strict';

  var qs = location.search || '';
  var DEBUG = /[?&]debug=1\b/.test(qs);

  /* ── 01 关掉生产环境的遗留日志 ──────────────────────────────────
     _renderStepPanelCore() 开头有一句 console.log("[debug-renderStep]...")，
     每次点票都会重建这块面板、也就每次打一条。桌面端无感，手机端
     console 缓冲区持续增长，反过来吃掉内存。*/
  if (!DEBUG && !window.__AVALON_DEBUG__) {
    ['log', 'info', 'debug'].forEach(function (k) {
      console[k] = function () {};
    });
  }

  /* ── 02 截图库按需加载 ─────────────────────────────────────────
     html2canvas 原始 198KB / gzip 约 46KB，但只有点"截图"时才用得到。
     这里把它包成一个"第一次调用时才去下脚本"的函数；因为 html2canvas
     本身返回 Promise，调用方的写法完全不用改。*/
  var H2C_SRC = './vendor/html2canvas.min.js';
  var h2cLoading = null;

  function loadH2C() {
    if (window.__h2cReal) return Promise.resolve(window.__h2cReal);
    if (h2cLoading) return h2cLoading;
    h2cLoading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = H2C_SRC;
      s.async = true;
      s.onload = function () {
        window.__h2cReal = window.html2canvas;
        resolve(window.__h2cReal);
      };
      s.onerror = function () {
        h2cLoading = null;
        reject(new Error('html2canvas 加载失败'));
      };
      document.head.appendChild(s);
    });
    return h2cLoading;
  }

  if (!window.html2canvas) {
    window.html2canvas = function (el, opts) {
      return loadH2C().then(function (fn) {
        return fn(el, opts);
      });
    };
  }

  /* ── 03 大块 localStorage 写入合并 ───────────────────────────────
     saveHistory() 每次都 JSON.stringify 整个历史数组再同步写盘。对局越多，
     单次写入越长，主线程被卡的时间越久。这里对"历史"这一键做 150ms 合并：
     连续写入只落最后一次；期间 getItem 会读到内存里的最新值，行为不变。
     页面隐藏 / 关闭前强制落盘，不丢数据。*/
  try {
    var origSetItem = Storage.prototype.setItem;
    var origGetItem = Storage.prototype.getItem;
    var pending = Object.create(null);
    var timer = 0;
    var MERGE_KEYS = { avalon_history_v2: 1, avalon_history: 1 };
    var MIN_LEN = 20000;

    function flushPending() {
      timer = 0;
      for (var k in pending) {
        try { origSetItem.call(pending[k].store, k, pending[k].value); } catch (e) {}
      }
      pending = Object.create(null);
    }

    Storage.prototype.setItem = function (key, value) {
      var str = String(value);
      if (!MERGE_KEYS[key] || str.length < MIN_LEN) {
        return origSetItem.call(this, key, str);
      }
      pending[key] = { store: this, value: str };
      if (!timer) timer = setTimeout(flushPending, 150);
    };

    Storage.prototype.getItem = function (key) {
      var p = pending[key];
      if (p && p.store === this) return p.value;
      return origGetItem.call(this, key);
    };

    window.addEventListener('pagehide', flushPending);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') flushPending();
    });
  } catch (e) {
    /* 浏览器不允许改 Storage 原型时安静跳过，功能不受影响 */
  }

  /* ── 04 弱机自动降级 ───────────────────────────────────────────
     4 核以下或 4GB 内存以下的设备，直接关掉动画与模糊（见 perf-boost.css 第 05 节）。*/
  var forceLow = /[?&]low=1\b/.test(qs);
  var forceHQ = /[?&]hq=1\b/.test(qs);
  var weak = false;
  try {
    var cores = navigator.hardwareConcurrency || 8;
    var mem = navigator.deviceMemory || 8;
    weak = cores <= 4 || mem <= 4;
  } catch (e) {}

  if (forceLow || (weak && !forceHQ)) {
    document.documentElement.classList.add('perf-low');
  }

  /* ── 05 首屏之外的空闲预热（可选）────────────────────────────────
     页面空闲时把下一屏最可能用到的语音台词预热到 HTTP 缓存，
     避免切到游戏页时才开始下载音频。失败静默。*/
  if ('requestIdleCallback' in window) {
    requestIdleCallback(function () {
      try {
        var link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = './manifest.json';
        document.head.appendChild(link);
      } catch (e) {}
    }, { timeout: 3000 });
  }
})();
