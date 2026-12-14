/* v332 统计页增强（无构建依赖，直接挂在 app-v295.min.js 之后运行）
   ①近 10 局走势条：绿=好人方胜 / 红=反方胜，点方块直接打开那一局复盘
   ②连击徽记：当前连胜/连败局数
   ③胜率环比：近 10 局 vs 前 10 局，好人胜场格右上角 ↑/↓
   ④人数卡底部占比条
   ⑤对局记录左侧胜负色带
   全部为「读取后增强」，不改动原有统计口径。 */
(function () {
  'use strict';

  function hist() {
    try { return (typeof statsHistoryFiltered === 'function' ? statsHistoryFiltered() : []) || []; }
    catch (e) { return []; }
  }
  function keyOf(rec) {
    try { return recKeyOf(rec) || ''; } catch (e) { return ''; }
  }
  function rate(goods, n) { return n > 0 ? Math.round(goods / n * 100) : 0; }

  /* ① 近 10 局走势条 */
  function buildStreak() {
    var grid = document.getElementById('stats-overview');
    if (!grid || !grid.parentNode) return;
    var box = document.getElementById('stats-streak');
    if (!box) {
      box = document.createElement('div');
      box.id = 'stats-streak';
      box.className = 'stats-streak';
      grid.parentNode.insertBefore(box, grid.nextSibling);
    }
    var h = hist();
    if (!h.length) { box.style.display = 'none'; return; }
    box.style.display = '';

    var arr = h.slice(0, 10).reverse();   // 历史通常最新在前 → 翻成左旧右新
    var good = 0, dots = '';
    for (var i = 0; i < arr.length; i++) {
      var isGood = arr[i].winner === 'good';
      if (isGood) good++;
      var k = keyOf(arr[i]);
      var tip = (arr[i].date || '') + (isGood ? ' 好人方胜' : ' 反方胜');
      dots += '<span class="ss-dot ' + (isGood ? 'good' : 'evil') + '" style="animation-delay:' + (i * 45) + 'ms"' +
        ' data-k="' + k + '" title="' + tip + '">' + (isGood ? '✓' : '✗') + '</span>';
    }

    // 连击：从最近一局往回数，同一方连续赢下的局数
    var lastGood = h[0] && h[0].winner === 'good';
    var streak = 0;
    for (var j = 0; j < h.length; j++) {
      if ((h[j].winner === 'good') === lastGood) streak++; else break;
    }
    var badge = streak >= 2
      ? '<span class="ss-badge ' + (lastGood ? 'good' : 'evil') + '">' + (lastGood ? '好人' : '反方') + ' ' + streak + ' 连胜</span>'
      : '';

    box.innerHTML =
      '<span class="ss-label">近 ' + arr.length + ' 局</span>' +
      '<span class="ss-dots">' + dots + '</span>' +
      '<span class="ss-right">' + badge +
      '<span class="ss-rate">' + good + ' 胜 ' + (arr.length - good) + ' 负</span></span>';

    var ds = box.querySelectorAll('.ss-dot');
    for (var d = 0; d < ds.length; d++) {
      ds[d].addEventListener('click', function () {
        var k = this.getAttribute('data-k');
        if (k && typeof openHistoryModal === 'function') openHistoryModal(k);
      });
    }
  }

  /* ② 胜率环比（好人胜场格） */
  function buildTrend() {
    var h = hist();
    if (h.length < 11) return;
    var recent = h.slice(0, 10), prev = h.slice(10, 20);
    if (!prev.length) return;
    var cur = rate(recent.filter(function (r) { return r.winner === 'good'; }).length, recent.length);
    var old = rate(prev.filter(function (r) { return r.winner === 'good'; }).length, prev.length);
    var d = cur - old;
    if (!d) return;
    var card = document.querySelectorAll('#stats-overview .stat-card')[1];
    var sub = card && card.querySelector('.stat-sub');
    if (!sub || sub.querySelector('.ss-trend')) return;
    sub.insertAdjacentHTML('beforeend',
      '<i class="ss-trend ' + (d > 0 ? 'up' : 'down') + '" title="近 10 局 vs 前 10 局">' +
      (d > 0 ? '↑' : '↓') + Math.abs(d) + '%</i>');
  }

  /* ③ 人数卡底部占比条 */
  function buildBars() {
    var row = document.getElementById('stats-pc-row');
    if (!row) return;
    var all = null;
    try { all = loadNormalizedHistory() || []; } catch (e) { all = []; }
    var total = all.length || 0;
    var cnt = {};
    for (var i = 0; i < all.length; i++) {
      var n = 0;
      try { n = statsPcOfRec(all[i]); } catch (e) { n = 0; }
      if (n) cnt[n] = (cnt[n] || 0) + 1;
    }
    var btns = row.querySelectorAll('.stats-pc-btn');
    for (var b = 0; b < btns.length; b++) {
      var btn = btns[b];
      var pc = parseInt(btn.getAttribute('data-pc'), 10) || 0;
      var bar = btn.querySelector('.pc-bar');
      if (!bar) {
        bar = document.createElement('span');
        bar.className = 'pc-bar';
        bar.innerHTML = '<span class="pc-bar-fill"></span>';
        btn.appendChild(bar);
      }
      var num = pc === 0 ? total : (cnt[pc] || 0);
      var w = total > 0 ? Math.round(num / total * 100) : 0;
      var fill = bar.querySelector('.pc-bar-fill');
      if (fill) fill.style.width = w + '%';
    }
  }

  /* ④ 对局记录左侧胜负色带 */
  function paintItems() {
    var list = document.getElementById('history-compact-list');
    if (!list) return;
    var items = list.querySelectorAll('.history-compact-item');
    for (var i = 0; i < items.length; i++) {
      var t = items[i].querySelector('.hci-result');
      var txt = t ? t.textContent : '';
      items[i].classList.toggle('hci-win-good', txt.indexOf('好人') >= 0);
      items[i].classList.toggle('hci-win-evil', txt.indexOf('反方') >= 0);
    }
  }

  function fx() {
    try { buildBars(); } catch (e) { }
    try { buildStreak(); } catch (e) { }
    try { buildTrend(); } catch (e) { }
    try { paintItems(); } catch (e) { }
  }

  function hook() {
    if (typeof window.renderStats !== 'function' || window.__statsFxHooked) return;
    var orig = window.renderStats;
    window.renderStats = function () {
      var r = orig.apply(this, arguments);
      fx();
      return r;
    };
    window.__statsFxHooked = true;
    if (document.getElementById('page-stats') && document.getElementById('page-stats').classList.contains('active')) fx();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hook);
  } else {
    hook();
  }
  window.setTimeout(hook, 400);
  window.setTimeout(function () {
    var p = document.getElementById('page-stats');
    if (p && p.classList.contains('active') && !document.getElementById('stats-streak')) fx();
  }, 1200);
})();
