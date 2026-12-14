/*! 阿瓦隆 · 身份概率推算 v1.0
 *
 *  只有一个数学上站得住的问题：
 *      "在已知的所有公开信息下，每个座位是反方的概率是多少？"
 *
 *  这不是猜。规则给了硬约束（出任务失败 ⇒ 队伍里必有反方），
 *  把所有符合约束的"反方分布"穷举出来，再按等概率归一，就是严格后验。
 *  8 人局 3 反方 = C(8,3) = 56 种，10 人局 4 反方 = C(10,4) = 210 种，
 *  穷举一次不到 1ms，手机上也没有压力。
 *
 *  说清楚一件事：梅林无法从公开信息推断。所有好人在公开信息下完全对称，
 *  算出"谁是梅林"只可能是噪声。所以这里只算反方概率——这才是能帮你
 *  判断"这支队伍该不该投反对"的东西。
 */
(function (global) {
  'use strict';

  /* ── 组合枚举 ─────────────────────────────────────────────── */
  function combinations(n, k) {
    var out = [];
    var cur = [];
    (function walk(start) {
      if (cur.length === k) { out.push(cur.slice()); return; }
      for (var i = start; i < n; i++) {
        cur.push(i);
        walk(i + 1);
        cur.pop();
      }
    })(0);
    return out;
  }

  /* ── 核心计算 ─────────────────────────────────────────────── */
  /* input = {
       n:            座位数
       evilCount:    反方人数
       missions:     [{ team:[座位下标...], result:'success'|'fail'|null, excalibur:false }]
       marks:        { 座位下标: 'trust' | 'suspect' }       // 你手动标的
       fixedEvil:    [座位下标...]                            // 湖中女神等已确认为反方
       fixedGood:    [座位下标...]
     }
     返回 {
       ok, seats:[{ idx, pEvil }], total,
       teamRisk(team) -> 0..1,        该队伍里至少有一个反方的概率
       teamAllGood(team) -> 0..1       该队伍全是好人的概率（= 1 - teamRisk）
       openSeats -> 信息量为 0 的座位数（还没被任何证据区分开）
     } */
  function compute(input) {
    var n = input.n | 0;
    var evilCount = input.evilCount | 0;
    var missions = input.missions || [];
    var marks = input.marks || {};
    var fixedEvil = input.fixedEvil || [];
    var fixedGood = input.fixedGood || [];

    if (n <= 0 || evilCount <= 0 || evilCount >= n) {
      return { ok: false, reason: '参数不合法：反方人数必须小于座位数' };
    }

    var hardFail = [];   // 必须含反方的队伍
    for (var i = 0; i < missions.length; i++) {
      var m = missions[i];
      if (!m || m.result !== 'fail') continue;
      // 王者之剑可以让一支全好人的队伍失败，这种失败不构成"必有反方"的证据
      if (m.excalibur) continue;
      if (m.team && m.team.length) hardFail.push(m.team);
    }

    var sets = combinations(n, evilCount);
    var kept = [];
    var total = 0;

    for (var s = 0; s < sets.length; s++) {
      var set = sets[s];
      var inSet = new Array(n);
      for (var a = 0; a < set.length; a++) inSet[set[a]] = true;

      var ok = true;
      for (var f = 0; f < fixedEvil.length && ok; f++) {
        if (!inSet[fixedEvil[f]]) ok = false;
      }
      for (var g = 0; g < fixedGood.length && ok; g++) {
        if (inSet[fixedGood[g]]) ok = false;
      }
      for (var h = 0; h < hardFail.length && ok; h++) {
        var team = hardFail[h], hit = false;
        for (var t = 0; t < team.length; t++) {
          if (inSet[team[t]]) { hit = true; break; }
        }
        if (!hit) ok = false;
      }
      if (!ok) continue;

      // 手动标记作为先验权重：一个"我信任"的人出现在反方集合里，权重降为 1/4
      var w = 1;
      for (var seat = 0; seat < n; seat++) {
        var mk = marks[seat];
        if (mk === 'trust' && inSet[seat]) w *= 0.25;
        else if (mk === 'suspect' && inSet[seat]) w *= 4;
        else if (mk === 'suspect' && !inSet[seat]) w *= 0.25;
      }

      kept.push({ set: inSet, w: w });
      total += w;
    }

    if (!kept.length) {
      return { ok: false, reason: '当前证据互相矛盾，没有符合规则的身份分布' };
    }

    var pEvil = new Array(n);
    for (var p = 0; p < n; p++) pEvil[p] = 0;
    for (var k = 0; k < kept.length; k++) {
      var kk = kept[k];
      for (var q = 0; q < n; q++) if (kk.set[q]) pEvil[q] += kk.w / total;
    }

    function teamRisk(team) {
      if (!team || !team.length) return 0;
      var safe = 0;
      for (var i2 = 0; i2 < kept.length; i2++) {
        var allGood = true;
        for (var t2 = 0; t2 < team.length; t2++) {
          if (kept[i2].set[team[t2]]) { allGood = false; break; }
        }
        if (allGood) safe += kept[i2].w / total;
      }
      return 1 - safe;
    }

    var distinct = {};
    for (var r = 0; r < n; r++) distinct[Math.round(pEvil[r] * 1000)] = 1;

    return {
      ok: true,
      seats: pEvil.map(function (v, idx) { return { idx: idx, pEvil: v }; }),
      total: total,
      modelCount: kept.length,
      openSeats: Object.keys(distinct).length <= 1 ? n : 0,
      teamRisk: teamRisk,
      teamAllGood: function (team) { return 1 - teamRisk(team); }
    };
  }

  /* ── 从阿瓦隆辅助的 state 读模型 ───────────────────────────
     读取是防御式的：字段缺失就跳过，不抛错，不影响主程序。
     需要先在源码里暴露一次： window.__avalonState = state;  */
  var EVIL_ROLES = ['莫甘娜', '刺客', '莫德雷德', '奥伯伦', '爪牙', '兰斯洛特(红)'];

  function fromState(state) {
    if (!state || !state.playerCount) return null;

    var n = state.playerCount;
    var roles = state.activeRoles || [];
    var evilCount = 0;
    for (var i = 0; i < roles.length; i++) {
      if (EVIL_ROLES.indexOf(roles[i]) >= 0) evilCount++;
    }
    if (!evilCount) return null;

    var missions = [];
    var ms = state.missions || [];
    for (var r = 0; r < ms.length; r++) {
      var m = ms[r];
      if (!m || !m.result) continue;
      var team = (m.team || []).slice();
      missions.push({
        team: team,
        result: m.result === 'success' ? 'success' : 'fail',
        excalibur: !!(m.excaliburUsed || m.failByExcalibur)
      });
    }

    var marks = {};
    if (state._probMarks) {
      for (var s in state._probMarks) marks[s] = state._probMarks[s];
    }

    return {
      n: n,
      evilCount: evilCount,
      missions: missions,
      marks: marks,
      names: (state.playerNames || []).slice(0, n),
      currentTeam: ms[state.currentRound] && ms[state.currentRound].team
        ? ms[state.currentRound].team.slice()
        : []
    };
  }

  /* ── 面板 UI ─────────────────────────────────────────────── */
  var CSS_ID = 'avalon-prob-style';
  var PANEL_ID = 'avalon-prob-mount';

  var STYLE = ''
    /* v329：不再右下角悬浮，改成游戏页右侧栏里的一张按钮卡（只在对局页出现） */
    + '#' + PANEL_ID + '{margin:0 0 8px;font-family:inherit}'
    + '#' + PANEL_ID + ' .ap-btn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:46px;padding:0 14px;border-radius:10px;'
    + 'border:1.4px solid var(--gold,#C9A227);background:var(--r3-surface,#FAF5E9);color:var(--r3-ink,#2F2724);'
    + 'font-size:15px;font-weight:800;letter-spacing:.06em;box-shadow:0 2px 0 rgba(97,87,81,.22);cursor:pointer}'
    + '#' + PANEL_ID + ' .ap-btn:active{transform:translateY(1px)}'
    + '#' + PANEL_ID + ' .ap-sheet{position:fixed;left:0;right:0;bottom:0;z-index:9400;max-height:76vh;overflow:auto;'
    + 'background:#FAF5E9;border-top:1px solid #615751;border-radius:16px 16px 0 0;'
    + 'box-shadow:0 -8px 40px rgba(0,0,0,.28);padding:18px 16px calc(22px + env(safe-area-inset-bottom,0px));'
    + 'transform:translateY(102%);transition:transform .22s cubic-bezier(.2,.8,.2,1)}'
    + '#' + PANEL_ID + ' .ap-sheet.open{transform:translateY(0)}'
    + '#' + PANEL_ID + ' .ap-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:4px}'
    + '#' + PANEL_ID + ' .ap-title{font-size:17px;font-weight:800;color:#2F2724;letter-spacing:.02em}'
    + '#' + PANEL_ID + ' .ap-close{border:0;background:transparent;font-size:15px;color:#615751;padding:8px 10px;cursor:pointer}'
    + '#' + PANEL_ID + ' .ap-sub{font-size:12px;color:#6B625D;line-height:1.6;margin:0 0 14px}'
    + '#' + PANEL_ID + ' .ap-row{display:grid;grid-template-columns:24px 1fr 46px 40px 40px;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #E7DCC6}'
    + '#' + PANEL_ID + ' .ap-seat{font-family:ui-monospace,monospace;font-size:12px;color:#8A7F76}'
    + '#' + PANEL_ID + ' .ap-name{font-size:14px;color:#2F2724;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '#' + PANEL_ID + ' .ap-bar{height:6px;border-radius:3px;background:#E9DEC8;overflow:hidden}'
    + '#' + PANEL_ID + ' .ap-fill{height:100%;border-radius:3px;background:#C4472F;transition:width .3s}'
    + '#' + PANEL_ID + ' .ap-pct{font-family:ui-monospace,monospace;font-size:13px;text-align:right;color:#2F2724}'
    + '#' + PANEL_ID + ' .ap-mk{height:30px;border-radius:8px;border:1px solid #C9BFAE;background:#fff;font-size:12px;cursor:pointer;color:#6B625D}'
    + '#' + PANEL_ID + ' .ap-mk.on{background:#2F2724;color:#fff;border-color:#2F2724}'
    + '#' + PANEL_ID + ' .ap-risk{margin-top:14px;padding:12px 14px;border-radius:10px;background:#F2E7D0;border:1px solid #DCCBAE;font-size:13px;color:#2F2724;line-height:1.7}'
    + '#' + PANEL_ID + ' .ap-risk b{font-size:18px;font-family:ui-monospace,monospace}'
    + '#' + PANEL_ID + ' .ap-empty{padding:14px 0;font-size:13px;color:#8A7F76}'
    /* 媒体查询：桌面端 —— 侧栏按钮加高一点，抽屉改成居中窄卡，不再拉成整条 */
    + '@media (min-width:768px){'
    + '#' + PANEL_ID + ' .ap-btn{height:44px;font-size:14px}'
    + '#' + PANEL_ID + ' .ap-btn:hover{border-color:#B08D18;box-shadow:0 2px 0 rgba(97,87,81,.3),0 6px 16px rgba(0,0,0,.12)}'
    + '#' + PANEL_ID + ' .ap-sheet{left:0;right:0;width:560px;margin:0 auto;max-height:66vh;'
    + 'border-radius:16px;padding:20px 22px 22px;box-shadow:0 -6px 44px rgba(0,0,0,.3)}'
    + '#' + PANEL_ID + ' .ap-row{grid-template-columns:26px 118px 1fr 56px 52px;gap:12px;padding:9px 8px}'
    + '#' + PANEL_ID + ' .ap-row:hover{background:rgba(244,201,117,.16);border-radius:8px}'
    + '}';

  function injectStyle() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement('style');
    st.id = CSS_ID;
    st.textContent = STYLE;
    document.head.appendChild(st);
  }

  function pct(v) { return Math.round(v * 100) + '%'; }

  function renderPanel(host, model, result) {
    var names = model.names || [];
    var marks = model.marks || {};
    var rows = '';

    if (!result || !result.ok) {
      rows = '<div class="ap-empty">' + ((result && result.reason) || '还没有可用的对局数据') + '</div>';
    } else {
      var sorted = result.seats.slice().sort(function (a, b) { return b.pEvil - a.pEvil; });
      for (var i = 0; i < sorted.length; i++) {
        var s = sorted[i];
        var name = names[s.idx] || ('玩家' + (s.idx + 1));
        var mk = marks[s.idx] || '';
        rows += '<div class="ap-row">'
          + '<span class="ap-seat">' + (s.idx + 1) + '</span>'
          + '<span class="ap-name">' + name + '</span>'
          + '<div class="ap-bar"><div class="ap-fill" style="width:' + Math.round(s.pEvil * 100) + '%"></div></div>'
          + '<span class="ap-pct">' + pct(s.pEvil) + '</span>'
          + '<button class="ap-mk' + (mk === 'suspect' ? ' on' : '') + '" data-mk="suspect" data-seat="' + s.idx + '">可疑</button>'
          + '</div>';
      }
    }

    var riskHtml = '';
    if (result && result.ok && model.currentTeam && model.currentTeam.length) {
      var tv = result.teamRisk(model.currentTeam);
      riskHtml = '<div class="ap-risk">本轮队伍 <b>' + pct(tv) + '</b> 含反方'
        + '<br>全网只要有一票失败就成立的概率。'
        + (tv > 0.7 ? '<br>建议投反对，或者换一个人。' : '') + '</div>';
    }

    host.innerHTML = ''
      + '<button class="ap-btn" id="ap-open">概率</button>'
      + '<div class="ap-sheet" id="ap-sheet">'
      + '<div class="ap-head"><span class="ap-title">身份概率推算</span>'
      + '<button class="ap-close" id="ap-close">收起</button></div>'
      + '<p class="ap-sub">只算反方概率，因为梅林在公开信息下与所有好人完全对称，算不出来。'
      + '红色条越长越可疑；「可疑」按钮是你自己的判断，会反过来修正计算结果。</p>'
      + rows + riskHtml
      + '</div>';

    var sheet = host.querySelector('#ap-sheet');
    host.querySelector('#ap-open').onclick = function () {
      if (host.__refresh) { host.__refresh(); return; }
      sheet.classList.add('open');
    };
    host.querySelector('#ap-close').onclick = function () { sheet.classList.remove('open'); };

    var marks2 = host.querySelectorAll('.ap-mk');
    for (var j = 0; j < marks2.length; j++) {
      marks2[j].onclick = function () {
        var seat = this.getAttribute('data-seat');
        var st = host.__state;
        if (!st) return;
        st._probMarks = st._probMarks || {};
        st._probMarks[seat] = st._probMarks[seat] ? '' : 'suspect';
        refresh(host);
      };
    }
  }

  function refresh(host) {
    var st = (host.__getState && host.__getState()) || host.__state;
    var model = fromState(st);
    var result = model ? compute(model) : null;
    renderPanel(host, model || { n: 0, names: [] }, result);
    var sheet = host.querySelector('#ap-sheet');
    if (sheet) sheet.classList.add('open');
  }

  function currentState() {
    return global.__avalonState || global.state || null;
  }

  /* 面板挂到对局页右侧栏（跟圣剑/湖女卡片同一列），对局页以外自然看不到。
     侧栏节点没有时退回到页面主体，仍然可用。 */
  function hostContainer() {
    return document.querySelector('#page-game .game-side')
      || document.querySelector('#page-game')
      || document.body;
  }

  function mount(stateGetter) {
    if (document.getElementById(PANEL_ID)) return;
    injectStyle();
    var host = document.createElement('div');
    host.id = PANEL_ID;
    hostContainer().appendChild(host);

    host.__getState = stateGetter || currentState;
    host.__state = host.__getState();

    renderPanel(host, { n: 0, names: [] }, null);
    host.__refresh = function () {
      host.__state = (stateGetter && stateGetter()) || global.__avalonState || global.state;
      refresh(host);
    };
    return host;
  }

  /* 只读模式（同桌在看别人的局）不该出现「概率」按钮：那是主持端算盘面用的工具，
     而且会压在只读页的「截图」按钮旁边。 */
  function isReadOnlyView() {
    try { if (document.documentElement.getAttribute('data-ro') === '1') return true; } catch (e) {}
    try { if (/[#&]r=[a-z0-9]{4,10}/i.test(location.hash || '')) return true; } catch (e) {}
    try { if (global.AvalonReplay && typeof AvalonReplay.following === 'function' && AvalonReplay.following()) return true; } catch (e) {}
    return false;
  }

  /* 自动挂载：主程序是单页应用，state 是全局变量。
     挂上去就常驻，面板打开时才重算，翻牌/换轮都会自动跟上。 */
  function boot() {
    if (!document.body) { setTimeout(boot, 30); return; }
    if (isReadOnlyView()) return;
    if (!document.getElementById(PANEL_ID)) mount(currentState);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  global.AvalonProb = {
    compute: compute,
    fromState: fromState,
    mount: mount,
    _combinations: combinations
  };
})(window);
