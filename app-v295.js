/* ==================== v293 ==================== */
// v293：王者之剑「用剑」图形标识——
//   ①任务牌组上一行新增一行：圆形剑徽 + 持剑者圈号 → 目标座位圈号（纯图形，无文字），
//     牌面仍是原来的红/绿牌组，只在该轮「确实用了剑」时出现；
//   ②用了剑的轮次，原来牌组后的括号说明（剑对N号：成功→失败 / 已使用）不再重复输出；
//   未用剑（剑在N号：未使用）与无剑轮的括号说明保持不变；
//   ③发车组队行前的「剑 N号」持剑者标识保持不变；
//   ④同一渲染函数 svMissionTilesHTML 输出，覆盖对局界面、复盘、历史详情、历史生成截图。

// v292 两项改动：
//   ①对局界面恢复「今日第N局」显示（v285 删除、v289 又拆了自增计数，导致 iPad/手机直接截屏的对局界面
//     上根本看不到第几局，这才是「截图没有第几局」的真正落点）。口径不再用 localStorage 自增，
//     改为与进行中截图完全一致：今日已保存（未删除）局数 + 1，删除中间某局后自动顺延。
//     容器 #daily-game-info 重建在 #page-game 标题区，样式 .daily-game-chip（细边框胶囊 + 金色）。
//   ②历史对局截图局次排序修正：此前按原始记录（云端 v2 里 st 有的存 UTC、有的存北京时间）排序，
//     同一天会出现「22:50 那局 = 第三局、19:27 那局 = 第四局」的乱序。现在先 normalizeRecord 再排序。
//   index.html 引用 app-v292.min.js、style.css?v=v292，SW_VERSION = 'v292'；sw.js CACHE_NAME = avalon-pwa-v292。
/* ==================== v291 ==================== */
// v291 三项改动：
//   ①倒数语音：剩余 10 秒的「十秒」补上真实预渲染音频（此前 manifest 漏登记，实际一直掉到系统 TTS，常常听不到）；
//     「十、九…一」同批补登记，三二一也从 TTS 换成真人音色；触发条件由 remaining===10 改为「进入 10 秒区间首次命中」。
//   ②到点静音：321 结束后不再播三连「嘀嘀嘀」与结束「叮」，只保留震动。
//   ③历史对局截图：标题下的局次不再限定今日——今日显示「今日第X局」，往日显示「当日第X局」。
//   index.html 引用 app-v291.min.js、style.css?v=v291，SW_VERSION = 'v291'；sw.js CACHE_NAME = avalon-pwa-v291。
/* ==================== v290 ==================== */
// v290（倒数 10 秒文案 + 历史截图今日局次）：
//   ①发言倒数：剩余 10 秒的提醒文案由「十」改为「十秒」（NV_CD_TEN_TEXT = '十秒'），
//     仍每轮只播一次；最后 3 秒「三 / 二 / 一」0.85 倍速放慢不变。
//   ②统计-历史对局-生成截图：在「阿瓦隆对局复盘」标题下一行显示「今日第 X 局」。
//     口径：仅统计表内未被删除的今日对局，按开局时间升序排列，最早保留的一局为第一局；
//     中间某局被删除后，其后的局次自动顺延。只作用于历史对局截图（opts.forImage && !opts.liveBadge），
//     历史详情弹窗与进行中截图不受影响。样式 .hci-modal-title-sub 与标题同字号/字重/字距/颜色。
//   index.html 引用 app-v290.min.js、style.css?v=v290，window.SW_VERSION 升 'v290'；
//   sw.js CACHE_NAME 升 avalon-pwa-v290，预缓存清单同步 './style.css?v=v290' 与 './app-v290.min.js?v=v290'。
/* ==================== v289 ==================== */
// v289（今日局次口径 + 截图卡牌颜色 + 倒数语音节奏）：
//   ①删除「今日第几局」设定：移除 localStorage 自增计数（bumpTodayGameNo / getTodayGameCount / todayGameText）、
//     对局界面容器 #daily-game-info 与样式、renderDailyGameInfo()；新记录不再写 dailyGameNo / gameNoText（旧记录仍兼容读取）。
//     局次改为「只以已保存的历史对局为依据」：进行中截图的标题栏显示「今日第 N 局」，N = 今日历史已保存局数 + 1。
//   ②游戏过程截图卡牌没颜色：根因是当轮未结算时整轮被跳过（!m.result 且无组队尝试即 continue），不是色值丢失。
//     进行中记录/截图现在会渲染当前进行中的这一轮，未结算牌输出实心米金「待定」牌（新增 .sv-tile-pending），
//     轮次标题未结算时显示「进行中」而不再误标「失败」；已结束对局的历史详情口径不变。
//   ③发言倒数语音节奏：不再逐秒播 10→1，改为剩余 10 秒单独提醒一次「十」，最后 3 秒播「三 / 二 / 一」，
//     三条播放链路（audio 元素 / WebAudio 缓冲 / 系统 TTS）统一按 0.85 倍速放慢，不再急促。
//   index.html 引用 app-v289.min.js、style.css?v=v289，window.SW_VERSION 升 'v289'；
//   sw.js CACHE_NAME 升 avalon-pwa-v289，预缓存清单同步 './style.css?v=v289' 与 './app-v289.min.js?v=v289'。
/* ==================== v288 ==================== */
// v288（对局开始时间口径修正）：用户反馈历史详情页「开始时间」比实际早——
//   原先 state.gameStartTime 在 doStartGame（点「开始游戏」瞬间）打点，把发牌、夜间身份播报认人、
//   等人选队长这些准备阶段全算进了对局时长。v288 改为：doStartGame 仅写兜底值，
//   真正起点在 _renderStepPanelCore 里「首轮进入组队页」那一刻打点（currentRound===0 且首次，
//   用 state._gameStartStamped 防重复），此时播报/认人已结束，队长已确定，进入正式组队讨论。
//   结束时间口径不变（仍为点「保存记录」时刻）；index.html 引用 app-v288.min.js、style.css?v=v288，
//   window.SW_VERSION 升 'v288'；sw.js CACHE_NAME 升 avalon-pwa-v288，预缓存清单同步。
/* ==================== v280b ==================== */
// v280b（按用户口径修正 v280 版式）：
//   ①圆点还原方案 C 原型：实心绿 #1F9D55 / 实心红 #BE002F + 白字，未进行为 2px 虚线空心圆；
//     直径 22→28px、字号 12→15px、间距 5→7px。
//   ②新增 historyRoundSummaryHTML(rec)：「N 成 N 败」从身份标题行移出，只保留 5 枚圆点在身份行。
//   ③复盘弹窗 header 只留日期/进行中/操作按钮；胜负结果另取一行 .hci-modal-result-row，
//     「好人方胜」徽标与「N 成 N 败」同排居中（14px 徽标 + 15px 汇总）。
/* ==================== v280 ==================== */
// v280（对局记录「身份」区加 5 轮任务结果标志 + 复盘弹窗大标题）：
//   ①【新增】历史详情/历史截图 buildHistoryModalHtml 的身份段落，标题右侧并排 5 枚圆点：
//     绿勾=该轮成功、红叉=该轮失败、灰虚圆（内含轮次号）=该轮未进行；右侧补「N 成 N 败」汇总。
//     结果口径与「任务回顾」完全一致，取 missionFinalSuccess（王者之剑改完后的最终结果），
//     已进行轮次上限取 recEnteredRoundLimit（只打到第 3 轮时第 4-5 轮为灰虚圆）。
//   ②【新增】复盘弹窗顶部加一行大标题「阿瓦隆对局复盘」（.hci-modal-title-bar，18px/800），
//     历史详情与生成截图同款，不改动其余字号与配色。
//   ③【不动】进行中截图（hideIdentities/liveBadge）不显示身份段，标志随之不出现；其余环节零改动。
/* ==================== v279 ==================== */
// v279（结束后「录入失败票」：保护轮全成功不再要求录入）：
//   ①【口径】failVoterEntryEnabled 去掉「保护轮成功一律可录入」的兜底：
//     保护轮只要最终成功且没有净失败票（shieldedFails = 0），结束页就不再出现该轮的出票人录入；
//     只有真的存在 1 张及以上失败票（含保护轮被剑翻成成功的那张除外，口径同 missionEffectiveFailCount）时才录入谁打的失败票。
//   ②【不动】失败轮（result === 'fail'）照旧必须录入；成功轮含净失败票（shieldedFails > 0）照旧可录入。
/* ==================== v278 ==================== */
// v278（发言阶段「持剑者用剑记录」重做 + 记录框位置调整）：
//   ①【位置】发言阶段信息记录框从 #step-container 内「发言进行中」说明卡下面，
//     移到 page-game 侧栏 #speech-info-area（「当前湖中女神」下方、「第N轮 进行中」上方）；
//     渲染方式改为 renderSpeechPhaseInfoPanel() 单独写入该容器，不再拼进步骤面板；
//   ②【口径】用剑卡不再叫「湖中女神声明」：它是「每轮对上一轮持剑者的记录 / 持剑者用剑情况」，
//     标题改「王者之剑 · 用剑记录」，副信息为「第N轮 持剑者 2号 → 4号 已用/未使用」；
//   ③【UI】整体改成「对局回顾」同款风格：外壳 review-card（rc-header + rc-body.open），
//     卡片内部沿用 lady-ck 纸质卡 + sv-row/sv-seat/sv-sword/sv-fate 座位行，方向改按钮点选（不再用下拉框）；
//   ④【任务回顾】组队队员后面的剑只显示「剑2号」，不再追加「→ 4号 已用」（使用情况不在此处显示）；
//     roundEventChips（历史任务回顾）与 buildReviewHTML（结束页对局复盘）两处口径同步。
/* ==================== v277 ==================== */
// v277（两处显示口径修正）：
//   ①【组队阶段不标未使用】v276 把「未使用」写进了组队 chip 文本（回合内组队 chip、旧记录兜底 chip、新建 chip）
//     以及回放组队段「持剑：剑 2号 未用」，本轮全部撤回：组队时候的剑只显示持剑人；
//     「发车带剑但没用」仍由任务牌组后的括号「（剑在2号：未使用）」表达（任务结果口径，不动）。
//   ②【进行中截图不标任务牌座位号】svMissionTilesHTML 新增 opts.noSeat：牌块改成无字虚线方块、不再按座位染红，
//     并补一句「（本轮 N 张失败票）」/「（全票通过）」。游戏过程中根本不知道是谁打的成功、谁打的失败。
//     buildHistoryModalHtml 以 opts.hideIdentities / opts.liveBadge 判定进行中，只有截图链路会带这两个开关，
//     历史详情、回合回放、任务回顾的号码口径不受影响。
/* ==================== v276 ==================== */
// v276（王者之剑：发车时带了剑、本轮最终没用剑，也要明确标注「未使用」）：
//   ①【新增 excalIdleRecForRound】取本轮「发车时剑在某号手上、事后确认不使用」的剑记录（used === false）：
//     先看本轮 launchAttempts 最后一次组队快照的 ex，再看记录级 excaliburHistory 里轮次精确匹配的记录；
//     已用剑（used === true）返回 null，绝不把「已用剑」误标成「未使用」。
//   ②【新增 excalUnusedText】输出一句话「剑在3号：未使用」；本轮已用剑或本来没有剑返回 ''。
//   ③【牌组后括号】excalNoteHTML 在 excalNoteText 为空时改用它，于是历史详情 / 回合回放 / 任务回顾 / 生成截图
//     里任务牌组后的括号统一补出「（剑在3号：未使用）」，位置与「（剑对3号：失败→成功）」完全一致。
//   ④【回放结果行】buildReplayTimeline 第 r 轮任务结果括号同步补出未使用说明，「成功（全票通过）」判定不受影响。
//   ⑤【任务回顾 chip】已发车且 used === false 的剑 chip 文本由「剑 3号」改为「剑 3号 · 未使用」（v277 已撤回：组队阶段不标未使用）
//     （此前只在 hover 提示里写「未使用」，截图上完全看不出来）；未发车的剑 chip 文案不动。
//   ⑥【不动失败卡/未致失败判定】_rvHasSword、_hciHasSword 仍只认「已用剑」，未使用不会挤掉
//     「失败卡」「未致失败失败票」这些行。index.html 引用 app-v276.min.js、style.css?v=v276，window.SW_VERSION 升 'v276'；
//     sw.js CACHE_NAME 升 avalon-pwa-v276。
/* ==================== v275 ==================== */
// v275（刺杀未命中：括号内补出梅林座位号）：
//   ①【新增 merlinSeatNumOf】从 rec.identities 里找出 role 为「梅林」的座位号（优先用录入的 index + 1，缺失按数组顺序 + 1），
//     取不到梅林身份时返回 null，界面上就不加括号，绝不猜。
//   ②【历史详情刺杀段落】「刺杀　❶　未命中」后面补「（梅林 ❷）」，只给座位圈号，不给姓名；命中时不加（命中即刺杀目标本人）。
//   ③【拍刀轮 chip】「刺杀 ❶ 未命中」同样补「（梅林 ❷）」。
//   ④【进行中截图不剧透】opts.hideIdentities 为真（进行中对局截图）时两处都不加括号，避免提前泄露梅林是谁；
//      历史详情/历史截图（hideIdentities 为假）正常显示。
//   ⑤【旧详情页不改】showGameDetail 已是无调用点的死代码，其「未命中，好人方胜」保持原样。
//   ⑥ index.html 引用 app-v275.min.js、style.css?v=v275，window.SW_VERSION 升 'v275'；sw.js CACHE_NAME 升 avalon-pwa-v275。
/* ==================== v274 ==================== */
// v274 发版（王者之剑：保护轮「录入有失败票、最终结果成功」必须显示成「失败→成功」并被剑翻掉）：
//   ①【方向结合最终结果】excalFlipDir 新增 result 判定：剑目标在本轮失败票出票人名单里时，
//     本轮最终成功 →「失败→成功」（这张票就是被剑翻回来的）；本轮失败 →「成功→失败」。
//     旧写法只看「目标是否在名单里」，保护轮录入 1 张失败票却最终成功时会误写成「成功→失败」。
//   ②【净失败票扣掉被翻回的那张】missionEffectiveFailCount 在「本轮用剑 + 方向为失败→成功」时
//     返回 failCount - 1（下限 0）：保护轮录入的这 1 张失败票已被剑翻成成功票，不再是净失败票。
//     连带结果行「成功（含N张失败票）」、轮次标题、票型汇总、任务进度统计全部自动归零。
//   ③【红牌不再落在剑目标座位】svMissionTilesHTML 把方向为「失败→成功」的目标座位从红牌集合剔除，
//     避免 failCount > 1 时把红牌错分给被剑翻回的那个人。
//   ④【修剑记录串轮】excalRecForRound 改为「精确轮次优先」：旧写法遇到 round + 1 的已用记录会直接返回，
//     导致第3轮没用剑、第4轮用了时，第3轮也显示「剑对3号：…」。现在只有本轮完全没有记录时才回退 round + 1 兼容旧记录漂移。
//   ⑤ index.html 引用 app-v274.min.js、style.css?v=v274，window.SW_VERSION 升 'v274'；sw.js CACHE_NAME 升 avalon-pwa-v274。
/* ==================== v273 ==================== */
// v273 发版（王者之剑：过程记录 / 截图的显示口径以「结算录入的事实」为准，取消一切倒推）：
//   ①【结算不再自动扣票】finalizeMission 删掉 v269 那段「剑目标在队内 + 本轮失败 → 失败票 -1、
//     减到 0 就改判成功」。失败票张数和出票人本来就是结算时玩家按牌局实际（剑翻之后）录入的，
//     系统再扣一次会出错：例 1~4 号全成功、剑对 1 号 → 实际 1 张失败票，旧逻辑扣成 0 张还改判成功。
//   ②【方向由录入事实证明，不再猜】新增 excalFlipDir：剑目标在失败票出票人名单里 →「成功→失败」；
//     不在名单里（本轮有失败票）→「失败→成功」；本轮 0 张失败票 →「失败→成功」；
//     出票人还没录 → 只写「已使用」；目标不在队内 →「未生效」。
//   ③【弃用推断】exFlipInfo 只认 v269~v272 旧记录里明确写入的 exCanceled；missionEffectiveFailCount
//     直接返回录入的 failCount；missionFinalResult 直接返回录入的 result。
//   ④【红牌与括号】任务牌组红牌只按 failVoters 落座位，删掉「把剑目标座位从失败牌集合剔除」的逻辑；
//     括号文案改为「（剑对3号：成功→失败）」「（剑对3号：失败→成功）」「（剑对3号：已使用）」「（剑对3号：未生效）」。
//   ⑤ index.html 引用 app-v273.min.js、style.css?v=v273，window.SW_VERSION 升 'v273'；sw.js CACHE_NAME 升 avalon-pwa-v273。
/* ==================== v272 ==================== */
// v272 发版（王者之剑说明口径统一：一句话、放在任务牌组后的括号里）：
//   ①【为什么有时有说明有时没有】v272 之前剑说明只在 exFlipInfo().canceled > 0 时输出，
//     所以「剑用了但目标没打出失败票」「旧记录归因不到改票」这些回合整段说明直接消失。现在改为
//     只看「本轮是否用了剑」：只要 used === true，就在任务牌组后固定输出一句括号说明。
//   ②【位置】剑说明一律挂在任务牌组（svMissionTilesHTML）末尾的括号里，不再单独占一行金色文字。
//   ③【文案】极致缩短：「（剑对3号：1张失败票→成功票）」「（剑对3号：未改票）」；没记目标时只写「（剑：1张失败票→成功票）」
//     或「（剑已使用）」。张数优先取结算写入的 m.exCanceled，缺失时才回退旧记录归因，避免显示成「未改票」。
//   ④【数据来源】新增 excalRecForRound：优先取本轮最后一次组队的剑快照（launchAttempts[].ex），
//     其次记录级 excaliburHistory（兼容 round 的 0-based / 1-based 漂移），最后才是当前对局 state；
//     历史详情按任务卡轮次索引取，不再串当前对局。
//   ⑤ index.html 引用 app-v272.min.js、style.css?v=v272，window.SW_VERSION 升 'v272'；sw.js CACHE_NAME 升 avalon-pwa-v272。
/* ==================== v270 ==================== */
// v270 发版（任务结果口径：任务结果只显示王者之剑改完之后的最终结果）：
//   ①【结果行去过程】复盘 / 回放 / 回合详情 / 结束页标题 / 历史详情轮次标题的「任务结果」括号里，
//     不再写「王者之剑对 X 使用，N 张失败票改成成功票」，只按净失败票数显示：净 0 →「成功」，净 >0 →「成功（含N张失败票）」。
//     净失败票统一取 missionEffectiveFailCount(m)，不再用 shieldedFails（旧记录 shieldedFails 是过程量，会导致「成功（含1张失败票）」）。
//   ②【过程独立成行】（v272 起改为牌组后括号）王者之剑的改票说明保留在独立金色说明行（复盘「王者之剑：…」、回放新增一行「王者之剑：对 X 使用，N 张失败票被改成成功票」、
//     回合详情「王者之剑持剑者…」段），信息不丢，但不再污染结果行。
//   ③【失败票归属】回合详情「失败票归属」与票型汇总「失败票：」行改按净失败票数判断，净 0 时不再列出被剑改掉的出票人。
//   ④ index.html 引用 app-v270.min.js、style.css?v=v270，window.SW_VERSION 升 'v270'；sw.js CACHE_NAME 升 avalon-pwa-v270，预缓存同步。
/* ==================== v268 ==================== */
// v268 发版（王者之剑 / 湖中女神取消弹窗，改为页面内联；修复反转记录不显示）：
//   ①【王者之剑】取消「合并确认弹窗」，组队页「步骤B：选择队伍成员」下方新增「步骤B2：选择王者之剑持剑者」，
//     候选只列本轮队伍中除队长外的成员（setTeamHolderInline）；队伍变动导致持剑者不在队内或变成队长时自动清空；
//     confirmTeam 增加校验：启用王者之剑时未选持剑者不允许确认队伍。
//   ②【湖中女神】取消验人弹窗，发言环节下方常驻「湖中女神查验信息」卡（buildLadyCheckInfoCard）：
//     显示当前持有人、按序号列出已记录查验（第N轮 · A号→B号 结果）并可逐条撤销（undoLadyCheckBySeq），
//     卡内直接选查验对象 + 结果 + 备注后记录，不再依赖计时模式与当前发言人。
//   ③【发言环节】buildSpeechPhaseInfoPanel 不再因 timerMode!=='off' 直接返回；用剑反馈卡在未计时局同样展示；
//     移除发言页「填写反馈 / 选择持剑者」弹窗入口按钮与 reopenCombinedModal 调用链。
//   ④【反转记录】结束页「对局复盘」的特殊信息新增兰斯洛特区块（buildReviewSpecialInfo），
//     回合回放弹窗新增「兰斯洛特」小节（buildRoundModalHTML 第6.5节），抽过牌的回合必显示「反转（阵营互换）/未反转（无变化）」；
//     抽牌写入改为合并式（同回合重复录入不再用后一次结果覆盖已发生的反转）。
//   ⑤index.html 引用 app-v268.min.js、style.css?v=v268，window.SW_VERSION 升 'v268'；sw.js CACHE_NAME 升 avalon-pwa-v268，预缓存同步。
/* ==================== v267 ==================== */
// v267 发版（对局记录号码口径 + 未进入轮次收敛 + 王者之剑持剑者步骤 + 剑归属修正 + 反转结果入账 + 拍刀标注）：
//   ①对局记录里湖中女神、王者之剑一律只显示座位号（N号），不再出现姓名；身份卡仍按号码展示。
//   ②【未进入轮次】新增 recEnteredRoundLimit(rec)：只统计真正进入过的轮次（有结果 / 有组队尝试 / 有队长 / 有队伍），
//     再以刺客拍刀轮（assassinAfterRound）收口；历史详情「任务回顾」按该上限 break，只打到第3轮就不再显示第4-5轮；
//     roundEventChips() 也以 capRound 收口，超出轮次的 chip 回落到最后一轮并在 title 注明「本局未进行到该轮」。
//   ③【王者之剑】合并确认弹窗新增「步骤：选择王者之剑持剑者」：候选只列本轮队伍成员并排除队长；
//     未选持剑者点「完成」会被拦截并提示；onCombinedSetHolder 增加合法性校验；发言页入口文案改为「选择持剑者 / 填写反馈」。
//   ④【剑位置修正】confirmVotes 每次组队都写 launchAttempts[].ex（含 holder/target 索引，未发车也保留）；
//     toRecordV2/fromRecordV2 增 v2.ex.h/.t、buildRecordSnapshot 同步写索引；新增 seatIdxOfAny / normalizeSeatFields，
//     旧记录里以「N号 姓名」字符串存的 holder/target 自动归一为索引，避免字符串参与 +1 造成座位号错位；
//     roundEventChips 用 exRoundMap 按轮次+队长号双向校验，轮次与队长不一致时到相邻轮找同队长轮次纠正；
//     saveHistoryEdit 重建 missions 时保留每次组队的 ap/ex，避免编辑保存后丢失被否决队伍的剑记录。
//   ⑤【反转结果入账】state.lancelotDrawResults → 快照 → v2.ldrr 全链路落盘；lancelotFlipInfo 兼容 lancelotDrawResults
//     （round 0 为「开局前不抽牌」占位，排除），历史任务回顾按轮显示「反转 N号↔M号」或「未反转」，旧无数据局只留一条「反转 未记录」。
//   ⑥【拍刀】有拍刀时记录 assassinAfterRound / assassinFromMission 与当前轮次，保存的是拍刀前的完整内容；
//     任务回顾在拍刀轮追加「反方拍刀 · 本局在此终止」+「刺杀 N号 命中/未命中」两个 chip，下方刺杀段落保留。
//   ⑦index.html 引用 app-v267.min.js、style.css?v=v267，window.SW_VERSION 升 'v267'；sw.js CACHE_NAME 升 avalon-pwa-v267，预缓存同步。
/* ==================== v266 ==================== */
// v266 发版（湖中女神回合归属口径修正）：
//   ①根因：旧口径 ladyEffectiveRoundIdx() = clamp(当前轮次 - 1)，随录入时机漂移；
//     历史记录里大量对局把「第2轮结束前」的第一次查验存成 round=1，展示落到第1轮任务卡。
//   ②新增 ladyRoundIdxBySeq(seq)：按「第几次查验」固定归属——第1次=第2轮结束前、第2次=第3轮、第3次及以后=第4轮（沿用 2~4 轮上限）。
//   ③ladyEffectiveRoundIdx() 改为按已录入查验次数推断，录入时机不再影响落轮；ladyRoundIdxForUi() 不变。
//   ④roundEventChips() 湖女 chip 改为 pushAt(ladyRoundIdxBySeq(a))，历史详情与截图共用，旧数据里错存的 round 不再参与展示。
//   ⑤详情降级段落收窄：仅该局完全没有任务卡可挂时才把湖女放进独立段落，避免与任务卡重复展示。
//   ⑥实时页同步：buildReviewSpecialInfo / buildRoundModalHTML / 复盘回放 改为按序号匹配轮次；复盘文本改「第N轮结束前」。
//   ⑦历史编辑面板：湖女回合由可手填 input 改为固定文案「计入第N轮结束前」，hceSyncScalars / hceSave 按序号写入，杜绝手改错位。
//   ⑧evRoundPickerHtml() 文案「第N轮结束」统一改为「第N轮结束前」。
//   ⑨index.html 引用 app-v266.min.js、style.css?v=v266，window.SW_VERSION 升 'v266'；sw.js CACHE_NAME 升 avalon-pwa-v266，预缓存同步。
/* ==================== v264 ==================== */
// v264 发版（累积 v255-v264，全部只在前端，无云端结构变更）：
//   ①【修复】历史记录「删除」点了没反应：v196 区块注释漏了收尾 "*/"，8692-8823 整段被当成注释吞掉，
//     HISTORY_DELETE_PASSWORD / deleteGameRecord / submitHistoryDeletePassword / confirmDeleteGame 全部未定义；
//     已补回收尾，并把这三个函数显式挂到 window，防止 terser 压缩改名后内联 onclick 再次失效。
//   ②历史详情旧局（12-06 及更早）与新局（s|81 起）统一结构：反转按轮归属、剑/反转用 hci-ev-row-sword/-flip 分组行，
//     删除 hci-flip-legacy-note 橙色虚线框。
//   ③截图改为复用记录详情 DOM（引入本地 vendor/html2canvas 1.4.1），历史截图与游戏中途截图同一套 HTML/CSS；
//     旧手绘 canvas 代码删除；新增 SHOT_MAX_AREA/SHOT_MAX_SIDE 与降倍重试。
//   ④截图任务行绿色改为浅色方案 C（仅出图链路注入 .shot-dom-host 专用样式，不动全站 .att-passed）：
//     底 #F9FCF4、描边 #D8EBDD、左缘 4px #93CDB0、文字 #04813F；绕开 html2canvas 把 inset box-shadow 渲染成整块深绿的问题。
//   ⑤v261-v263：身份卡红蓝统一、统计卡外框、刺杀只显示号码、剑弱态、历史卡牌视觉对齐。
/* ==================== v253 ==================== */
// v253（三项改动发版：评分记录丢失修复 + 道具事件按回合归属 + 默认回合跨轮补录）：
//   ①评分记录「看似丢失」修复：记录键漂移（s|<sid> / u|<uuid> / f|<指纹>）导致读到新键、旧分不可达；
//     新增 prRecordIds / prFindEntryKeyByName / prMergeEntry，改写 prEntryOf / prPersist / prRenderPanel，
//     评分按记录多键归一读取与合并写入（旧 u| 键自动迁移到 s|）；
//   ②评分面板默认评审人不再跳空面板：优先上次评审人 → 任一已完成 → 第一个未完成 → 1 号，
//     并在评审人已在他处录入时显示 #pr-elsewhere-hint 提示；
//   ③湖中女神查验 / 王者之剑持剑 / 兰斯洛特反转挡刀按规则回合归属：历史详情与截图共用 roundEventChips(rec) 口径，
//     湖女第 2~4 轮、挡刀 clamp 2~5 各自归格；未发车记录标注「剑 N · 未发车」；chip 支持点击纠错回写；
//   ④默认记入回合改为「最早尚未记录查验/挡刀」的规则回合（firstUnrecordedRoundNo），已录回合自动顺延，
//     手选回合仍然优先；
//   ⑤index.html：引用 app-v253.min.js、style.css?v=v253，window.SW_VERSION 升 'v253'；
//   ⑥sw.js：CACHE_NAME 升 avalon-pwa-v253，预缓存清单同步 './app-v253.min.js' 与 './style.css?v=v253'，缓存策略与路由逻辑不变。
/* ==================== v252 ==================== */
// v252（八项改动发版，本地全量校验后发布）：
//   ①王者之剑 / 湖中女神道具卡选中态高亮（日 #F4C975 / 夜 #E8B95F，取自 #sel-unify --sel-fill）；
//   ②兰斯洛特反转后「撤销」回退修复（round/flipCount/modalOpen 同步回滚，可重复撤销不异常）；
//   ③截图与界面对局信息显示「今日第 N 局」（bumpTodayGameNo + cnNumText，刷新后计数保持）；
//   ④对局与截图显示王者之剑持有者（「王者之剑 · 持剑者：N号 姓名」）；
//   ⑤互评评分界面移除平均分列与均分提示（保留已录 X/N 与 CSV 导出的平均分统计）；
//   ⑥兰斯洛特变节标记落格到对应回合任务卡标题（新增 lancelotRoundFlips/lancelotFlipCount，toRecordV2 短键 lrf/lfc），删除独立变节段与身份卡浮标；截图同步行内绘制；
//   ⑦历史记录变节标记同样落格（lancelotFlipInfo 统一 DOM/canvas 口径）；
//   ⑧个人数据表玩家姓名列 sticky 左冻结（表头 z-index:4 / 容器 3 / 行首 2，窄屏 background-clip:padding-box）；
//   ⑨index.html：引用 app-v252.min.js、style.css?v=v252，window.SW_VERSION 升 'v252'；
//   ⑩sw.js：CACHE_NAME 升 avalon-pwa-v252，预缓存清单同步 './app-v252.min.js' 与 './style.css?v=v252'，缓存策略与路由逻辑不变。
/* ==================== v251 ==================== */
// v251（Bug 修复发版，除版本号外仅一行改动，不动任何视觉与流程）：
//   ①修复 applyLancelotAutoDraw() 内误用未定义变量：showModal(modeHtml) -> showModal(html)。
//     该 ReferenceError 使弹窗未创建，lancelotDoAutoDraw()/lancelotDoManualDraw() 中的 checkGameEnd() 不执行，
//     currentRound 不递增，表现为 8 人局（含兰斯洛特）第二回合任务成功后点击「进入下一回合」无反应、无法进入第三回合；
//   ②index.html：引用 app-v251.min.js、style.css?v=v251，window.SW_VERSION 升 'v251'；
//   ③sw.js：CACHE_NAME 升 avalon-pwa-v251，预缓存清单同步为 './app-v251.min.js' 与 './style.css?v=v251'，缓存策略与路由逻辑保持不变。
/* ==================== v250 ==================== */
// v250（单独发版：Service Worker 注册接回，无业务逻辑改动）：
//   ①index.html 恢复 serviceWorker.register('./sw.js?v=' + SW_VERSION, { scope: './' })，
//     仅在 https / localhost 且 'serviceWorker' in navigator 时注册；注册失败只 console.warn，不影响页面启动；
//   ②页面侧轻量更新提示：检测到 waiting SW 或 controllerchange 时，底部弹出可点一次性提示「有新版本，点击刷新」，
//     点击后 postMessage({type:'SKIP_WAITING'}) 并由 controllerchange 触发一次 reload，样式走内联、不改 style.css，不与浮动按钮/投票/卡牌冲突；
//   ③sw.js：CACHE_NAME 升 avalon-pwa-v250，预缓存清单去重补齐图标与图片；新增 message 监听 SKIP_WAITING；
//     导航 network-first 的离线回退补 ignoreSearch，兜底命中 cached './index.html'；
//   ④v249 全部业务与视觉（红色体系 #BE002F、统计页卡牌、投票金色选中态、三个 fixed 浮动按钮）保持不变。
/* ==================== v247 ==================== */
// v247：在 v246 基线上的四项改动（逻辑改动集中在回合详情弹窗与历史记录卡牌，其余为 index.html 内联样式）：
//   ①否定语义按钮红色实心选中态：投票「不同意」、任务「失败」、失败票数按钮选中后为红实心（--r3-red #BE002F 正红（v249 统一换色））+ 白字 + 深红描边；
//   ②回合详情弹窗（openRoundModal / buildRoundModalHTML）统一承载七段信息（阶段步骤时序、组队名单与队长、投票明细、任务票结果、
//     湖中女神验人、王者之剑、票型汇总），替换原「复盘回放」常驻区块与票型看板；弹窗不展示任何玩家具体身份角色名；
//   ③统计页历史记录卡牌 .ms-chip 配色：成功绿实心（--r3-green #07C160）、失败红实心（--r3-red #BE002F 正红（v249 统一换色）），去掉文字仅保留 aria/title；
//   ④v246 已上线内容（互评面板两行分组/显式确认/评分清零/导出全部、王者之剑标题、比分文案、金色选中态、湖中女神与王者之剑堆叠）保持不变。
/* ==================== v246 ==================== */
// v246：本轮累积改动统一发版（无逻辑重写，均为 v245 基线上的增量）：
//   ①互评面板：评审人按「待评分 / 已完成」两行分组；底部显式「确认评分」按钮；分值点击单点清零（prClearScore）；
//     「评分清零」整位清零当前评审人（prClearReviewer / prClearReviewerDo，二次确认态）；导出合并为唯一入口「导出全部」（prExportAllCSV，单份 CSV）；
//   ②多个互评人评分聚合与导出合并（旧 prExportDetailCSV / prExportAvgCSV / prExportJSON 已删除）；
//   ③王者之剑历史详情标题修复为「王者之剑」；
//   ④比分修正文案统一为「任务 成功:失败」并显式标注刺杀结果（例：反方胜 · 任务3:1 · 刺2号命中）；
//   ⑤版面：湖中女神与王者之剑上下堆叠、票型看板置底、全站金色选中态 —— 样式均在 index.html 内联 style 块。
/* ==================== v244 ==================== */
// v244：回滚 v243 的个人数据表首行「合计」行。基线取 app-v242.js（v243 除合计行外无其他改动），
//       表格结构与样式恢复为 v242：无合计行、首行即首位玩家、排序/展开收起行为不变。
/* ==================== v239 ==================== */
// v239：夜间行动播报「名字放慢 + 名字独占一行」（网页端与 iPad 一致生效）。改动四处：
//   ①名字放慢不再只限两个固定环节：一句里出现两个及以上角色名（「莫甘娜、刺客、莫德雷德、爪牙」这类并列名单）
//     即逐名切成独立片段，按 0.82 倍速单读，其余文本保持原速；
//   ②名字片段之后统一留白 NV_NAME_PAUSE=300ms（TTS 与音频两条链路一致），每个名字像单独念一句；
//   ③音频链路：若某一片段缺预置音频，则整句退回原样播放（整句音频），避免半句掉进系统语音造成音色突变；
//   ④字幕从纯文本改为按名字换行渲染（nvCaptionHTML）：并列名字一名一行，单个名字仍与前后文连排，不打断语感。
/* ==================== v238 ==================== */
// v238：修复「夜间行动播报有时整场没声音 / 有时播到一半停住」——根因三处，都在音频播放链上：
//   ① 看门狗按 manifest 时长 + 2.5s 盲判失败：首播、冷缓存、弱网缓冲时必然误判为「音频播放超时」；
//      每误判一次 failCount+1，累计 5 次即 NV_AU.disabled=true，整场永久降级系统语音 ——
//      设备没有中文音色或系统语音被静音时，就是整场没声音。现改为「播放进度停滞」判定：
//      currentTime 仍在前进即视为健康并清零失败计数；仅停滞超过 9s 才回退，且不计失败。
//   ② 回退时从整句开头重读：一句多片段播到第 2、3 片段失败时会跳回句首，听感就是「播到一半停了又重来」。
//      现改为从当前片段起把余下文本续读，不再回头。
//   ③ 每句开头都调 nvAudioUnlock（unlocked 因 abort 不置位），反复把播放元素 src 重置成静音源，
//      极端时序下会打断正在播的片段；现仅在还没有播放元素时解锁。
//   另加：播放本句时预热余下片段与下一句（fetch + SW 缓存），弱网下也能连续播完；迟到的旧片段 ended 不再推进。
/* ==================== v235 ==================== */
// v235：①修复「两个预设音色开局播报没动静 + 顿号句号被念出来」——根因是 v234 每音色音频段由 129 增至 139，
//         老设备缓存永远差 10 段，nvRestoreAudioVoice 因此把 NV_AU.ttsVoice 置上，nvAudioPlayLine 又把它当硬短路，
//         整场播报直接走系统 TTS（系统语音会把「、」「。」读出来）；现改为：在线按句判断，本句片段齐全就走音频，
//         补下结束即清除该标记，段数不足不再降级整场；
//      ②系统语音兜底文本统一去标点（nvSpeechText），纯标点片段不出声只留停顿；
//      ③清单缺片段属正常回退，不再计入连续失败计数（阈值 3 → 5），避免偶发网络抖动整场禁用音频
/* ==================== v234 变更 ====================
   ①任务回顾：失败轮标题把失败票归属并入括号，显示为「第X轮 · 任务失败 ×1（1号 名字）」，不再单独占一行「失败票：…」
   ②统计口径统一：梅林被刺率与刺客命中率都以「进入刺杀环节（assassinTarget 非空）」为分母——
     统计页概览格、角色战绩榜、个人数据表的梅林被刺列三处一致；未进入刺杀环节的局不再计入梅林被刺率分母
   ③历史旧角色名归一：蓝兰斯洛特/红兰斯洛特 读取时统一为 兰斯洛特(蓝)/兰斯洛特(红)，
     历史详情里的兰斯洛特翻转行不再转回旧短名（该场 2026-06-17 记录数据已按新名修正）
   ④个人数据表：玩家名称与表头首列改为居中，名称仍完整显示不省略
   ⑤删除「补录对局」功能（按钮、弹窗、38 个补录函数全部移除）
   ⑥填写反馈入口精简为一个：删除计时器按钮行常驻的「填写反馈」，发言阶段入口只在确实有待填反馈时出现
   ⑦计时最后 10 秒语音逐秒倒数（十、九、八 … 一），复用夜间播报的两套真人音色音频，缺失时回退浏览器 TTS
   ==================================================== */
/* ==================== DATA ==================== */
var MISSION_COUNTS = {5:[2,3,2,3,3],6:[2,3,4,3,4],7:[2,3,3,4,4],8:[3,4,4,5,5],9:[3,4,4,5,5],10:[3,4,4,5,5]};
var DEFAULT_NAME_POOL = ['振宁','鹭文','小小','菜头','阿弟','齐齐','延平','小吴','涛','小黄','淏文','宝强','小洪'];
var ALL_ROLES = ['梅林','派西维尔','忠臣','莫甘娜','刺客','莫德雷德','奥伯伦','爪牙','兰斯洛特(蓝)','兰斯洛特(红)','混子'];
var UNIQUE_ROLES = ['梅林','派西维尔','莫甘娜','刺客','莫德雷德','奥伯伦','兰斯洛特(蓝)','兰斯洛特(红)','混子'];
var GOOD_ROLES = ['梅林','派西维尔','忠臣','兰斯洛特(蓝)'];
var EVIL_ROLES = ['莫甘娜','刺客','莫德雷德','奥伯伦','爪牙','兰斯洛特(红)'];
var NEUTRAL_ROLES = ['混子'];
var DEFAULT_ACTIVE_ROLES = ['梅林','派西维尔','忠臣','莫甘娜','刺客'];

/* ============ v198：各人数局默认配置（仅决定开局默认勾选，用户仍可手动修改） ============
   注意：界面按角色名勾选，忠臣以单一名目代表 N 名，人数由席位数补足；
   这里保留「忠臣×N」的计数形式用于默认下拉（按人数换算初始勾选）。
   7 人：无湖中女神、无王者之剑    8 人：有湖女、有圣剑
   9 人：有湖女、无圣剑            10 人：有湖女、有圣剑（兰斯洛特一蓝一红标准配对） */
function defaultRoleCountedFor(pc) {
  if (pc === 7) return ['梅林','派西维尔','忠臣','忠臣','刺客','莫甘娜','奥伯伦'];
  if (pc === 8) return ['梅林','派西维尔','忠臣','忠臣','兰斯洛特(蓝)','兰斯洛特(红)','刺客','莫甘娜'];
  if (pc === 9) return ['梅林','派西维尔','忠臣','忠臣','忠臣','忠臣','刺客','莫甘娜','莫德雷德'];
  if (pc === 10) return ['梅林','派西维尔','忠臣','忠臣','忠臣','兰斯洛特(蓝)','兰斯洛特(红)','刺客','莫甘娜','莫德雷德'];
  return null;
}
// 开局勾选用的角色名集合（同名只勾一次）
function defaultRoleSetFor(pc) {
  var counted = defaultRoleCountedFor(pc);
  if (counted) {
    var out = [], i;
    for (i = 0; i < counted.length; i++) {
      if (out.indexOf(counted[i]) === -1) out.push(counted[i]);
    }
    return out;
  }
  return DEFAULT_ACTIVE_ROLES.slice();   // 6 人及以下保持原有默认
}
function defaultLadyFor(pc) { return pc !== 7; }          // 7 人无湖中女神，其余保持现状（开启）
function defaultExcaliburFor(pc) { return pc === 8 || pc === 10; }

/* ============ BEIJING TIME HELPERS (UTC+8) ============ */
function _bjNow() {
  // v288 时区修正：北京时间 = UTC + 8h，直接在 UTC 时间轴上加 8 小时，
  // 调用方一律用 getUTC* 读取即为北京时间，结果与运行设备的系统时区无关。
  // 旧写法 `d.getTime() + d.getTimezoneOffset()*60000 + 8*3600000` 在 UTC+8 设备上
  // 两项正好抵消，等于直接输出 UTC，导致所有时间比北京时间早 8 小时。
  return new Date(Date.now() + 8 * 60 * 60 * 1000);
}
function _bjTimestamp() {
  var b = _bjNow();
  return b.getUTCFullYear() + '-' + String(b.getUTCMonth() + 1).padStart(2, '0') + '-' + String(b.getUTCDate()).padStart(2, '0') + ' ' + String(b.getUTCHours()).padStart(2, '0') + ':' + String(b.getUTCMinutes()).padStart(2, '0') + ':' + String(b.getUTCSeconds()).padStart(2, '0');
}
function _bjDate() {
  var b = _bjNow();
  return b.getUTCFullYear() + '-' + String(b.getUTCMonth() + 1).padStart(2, '0') + '-' + String(b.getUTCDate()).padStart(2, '0');
}
function _bjFileStamp() {
  var b = _bjNow();
  return b.getUTCFullYear() + '-' + String(b.getUTCMonth() + 1).padStart(2, '0') + '-' + String(b.getUTCDate()).padStart(2, '0') + '-' + String(b.getUTCHours()).padStart(2, '0') + '-' + String(b.getUTCMinutes()).padStart(2, '0') + '-' + String(b.getUTCSeconds()).padStart(2, '0');
}

/* ==================== v252：今日局次 / 持剑者 / 选中态 helper ==================== */

// 中文数字（1-99：11=十一、20=二十、21=二十一）
function cnNumText(n) {
  n = parseInt(n, 10);
  if (!isFinite(n) || n <= 0) return '';
  var d = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  if (n < 10) return d[n];
  if (n < 20) return '十' + (n % 10 === 0 ? '' : d[n % 10]);
  if (n < 100) { var t = Math.floor(n / 10), r = n % 10; return d[t] + '十' + (r === 0 ? '' : d[r]); }
  return String(n);
}

/* v289：删除「开局自增今日局数」这一设定（不再写 localStorage 计数、不再写入记录字段）。
   局次只以「保存在历史记录里的对局」为唯一依据；今日第一局若还在对局中（尚未存档），
   截图按「今日第一局」处理，因此 N = 今日已保存局数 + 1。 */
function todaySavedGameCount() {
  try {
    if (typeof loadHistory !== 'function') return 0;
    var list = loadHistory() || [];
    var today = _bjDate();
    var n = 0;
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (!r) continue;
      var d = r.date || r.d || '';
      if (d === today) n++;
    }
    return n;
  } catch (e) { return 0; }
}

/* v292：对局界面常驻显示「今日第N局」。
   v285 按需求删掉了这块显示，v289 又把 localStorage 自增计数整条链路拆掉，于是对局界面（含直接截屏）
   上没有任何局次信息。这里改成完全由历史记录推算，不存在自增漂移：
   N = 今日已保存（未删除）局数 + 1，即当前正在打的这一局；删掉当天某局后其后自动顺延。 */
function renderDailyGameInfo() {
  var el = document.getElementById('daily-game-info');
  if (!el) return;
  var txt = '';
  try { txt = (typeof liveTodayGameText === 'function') ? (liveTodayGameText() || '') : ''; } catch (e) { txt = ''; }
  if (!txt) {
    el.style.display = 'none';
    el.innerHTML = '';
    state._dailyGameTextCache = '';
    return;
  }
  el.style.display = '';
  if (state._dailyGameTextCache === txt && el.firstChild) return;
  state._dailyGameTextCache = txt;
  el.innerHTML = '<span class="daily-game-chip">' + txt + '</span>';
}

// 进行中截图用的局次文案：今日已保存局数 + 1（即当前进行中的这一局）
function liveTodayGameText() {
  var n = todaySavedGameCount() + 1;
  var t = cnNumText(n);
  return t ? ('今日第' + t + '局') : '';
}

/* v290：历史对局截图的今日局次文案。
   口径：统计表内「还保留（未被删除）」的对局里，今日最早的一局记为「今日第一局」，其余按开始时间顺延。
   今日以外的记录返回空串（不显示）。loadHistory() 已过滤掉已删除记录，可直接作为「保留对局」全集。 */
function _recStartTs(r) {
  if (!r) return Infinity;
  var s = r.startTime || r.st || r.endTime || r.et || '';
  var t = NaN;
  try { t = Date.parse(String(s).replace(' ', 'T')); } catch (e) {}
  return isFinite(t) ? t : Infinity;
}
function _sameHistoryRecord(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  if (a._uuid && b._uuid && a._uuid === b._uuid) return true;
  if (a._sid && b._sid && a._sid === b._sid) return true;
  if (a._supabaseId && b._supabaseId && a._supabaseId === b._supabaseId) return true;
  var sa = a.startTime || a.st, sb = b.startTime || b.st;
  if (sa && sb && sa === sb) return true;
  return false;
}
/* v291：历史对局截图的局次文案——不再限定「今日」。
   口径：按该记录所属日期（rec.date）统一次日的对局，统计表内未被删除的记录按开始时间升序编号，
   最早一局为第一局；删掉中间某局后其后自动顺延。今日 → 「今日第X局」，往日 → 「当日第X局」。
   v290 只认今日，昨天/更早的对局一律返回空串，于是那些截图标题下什么都不显示——这就是「第几局没显示」的根因。 */
function historyGameNoText(rec) {
  try {
    if (!rec || typeof loadHistory !== 'function') return '';
    var day = rec.date || rec.d || '';
    if (!day) return '';
    var isToday = (day === _bjDate());
    var list = loadHistory() || [];
    var rows = [];
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (!r) continue;
      // v292：先归一化成北京时间再比日期/排时间。原始 v2 记录里 st 有的存 UTC、有的存北京时间，
      // 直接按原始字段排序会把同一天的对局顺序排乱（局次就会显示成 22:50 是第三局、19:27 是第四局）。
      var nr = r;
      try { var _n = normalizeRecord(r); if (_n) nr = _n; } catch (eN) { nr = r; }
      var d = nr.date || nr.d || r.date || r.d || '';
      if (d !== day) continue;
      // 已删除的对局不参与序号（云端缓存尚未剔除时这里兜一层）
      try { if (typeof isRecordDeleted === 'function' && isRecordDeleted(r)) continue; } catch (eD) {}
      rows.push({ r: nr, raw: r, i: i, t: _recStartTs(nr) });
    }
    if (!rows.length) {
      // 该日只剩这一局（或历史尚未回填）时也要显示，直接按第一局算
      var only = cnNumText(1);
      return only ? ((isToday ? '今日第' : '当日第') + only + '局') : '';
    }
    // 当日最早一局 = 第一局；开始时间缺失的排到最后，同时间按原顺序（云端 created_at 升序）
    rows.sort(function (a, b) { return (a.t - b.t) || (a.i - b.i); });
    var no = 0;
    for (var m = 0; m < rows.length; m++) {
      if (_sameHistoryRecord(rows[m].r, rec) || _sameHistoryRecord(rows[m].raw, rec)) { no = m + 1; break; }
    }
    if (!no) {
      // 兜底：记录未在列表里命中（例如刚保存还没回写），按开始时间推算「当日早于它的局数 + 1」
      var mt = _recStartTs(rec);
      no = 1;
      for (var q = 0; q < rows.length; q++) { if (rows[q].t < mt) no++; }
    }
    var txt = cnNumText(no);
    return txt ? ((isToday ? '今日第' : '当日第') + txt + '局') : '';
  } catch (e) { return ''; }
}
// 旧名保留，避免其它调用点失踪
function historyTodayGameNoText(rec) { return historyGameNoText(rec); }

// v252：王者之剑/湖中女神候选项专用 class —— 复用队长选队员的琥珀黄选中色，不污染真实刺杀目标的红色选中态
function pickBtnClass(kind, isSel) {
  return 'assassin-target-btn ' + (kind === 'lady' ? 'lady-pick-btn' : 'excal-pick-btn') + (isSel ? ' selected' : '');
}

// 被选中项追加勾选标记，保证「谁被选中」一眼可读
function pickBtnLabel(label, isSel) {
  return isSel ? (label + ' ✓') : label;
}

// 琥珀黄信息芯片（持剑者等）
function pickChip(text, isSel) {
  return '<span class="pick-chip' + (isSel ? ' selected' : '') + '">' + text + '</span>';
}

// 当前回合（或最近一回合）的王者之剑持剑者文案；无该角色或无持剑者时返回空串
function currentExcaliburHolderText() {
  if (!state.excaliburEnabled) return '';
  var round = state.currentRound;
  var rec = null, i, r;
  if (state.excaliburHistory) {
    for (i = state.excaliburHistory.length - 1; i >= 0; i--) {
      r = state.excaliburHistory[i];
      if (r && r.round === round && r.holder >= 0) { rec = r; break; }
    }
    if (!rec) {
      for (i = state.excaliburHistory.length - 1; i >= 0; i--) {
        r = state.excaliburHistory[i];
        if (r && r.round <= round && r.holder >= 0) { rec = r; break; }
      }
    }
  }
  if (!rec) return '';
  return '王者之剑 · 持剑者：' + playerLabel(rec.holder)
    + (rec.round === round ? '' : '（第' + (rec.round + 1) + '轮）')
    + (rec.used ? '（已使用）' : '');
}

// 对局界面常驻显示王者之剑持剑者
function renderExcaliburHolderInfo() {
  var el = document.getElementById('excalibur-holder-info');
  if (!el) return;
  var txt = currentExcaliburHolderText();
  if (!txt) { el.style.display = 'none'; el.innerHTML = ''; return; }
  el.style.display = '';
  el.innerHTML = pickChip(txt, true);
}

/* v314：侧栏「王者之剑 · 用剑记录」——一块小卡片，纯图形：
     剑徽 + 持剑号 → 目标号；本局开了剑但一次没用显示「没有用剑」；
     这局没有王者之剑（8/10 人才默认有）整块隐藏，不留空白条。 */
function renderExcaliburUseCard() {
  var card = document.getElementById('excal-use-card');
  var el = document.getElementById('excal-use-list');
  if (!card || !el) return;
  if (!state.playerCount || !state.excaliburEnabled) {
    card.style.display = 'none';
    el.innerHTML = '';
    return;
  }
  var hist = (state.excaliburHistory || []).filter(function (r) {
    return r && typeof r.holder === 'number' && r.holder >= 0;
  }).sort(function (a, b) { return (a.round | 0) - (b.round | 0); });

  card.style.display = '';
  var h = '';
  if (!hist.length) {
    el.innerHTML = '<span class="excal-idle">没有用剑</span>';
    return;
  }
  for (var i = 0; i < hist.length; i++) {
    var r = hist[i];
    var hn = (r.holder | 0) + 1;
    var rn = (r.round | 0) + 1;
    var txt, tip;
    if (r.used === true && typeof r.target === 'number' && r.target >= 0) {
      var tn = (r.target | 0) + 1;
      txt = hn + '号<span class="excal-arrow">&#8594;</span>' + tn + '号';
      tip = '第' + rn + '轮 · ' + hn + '号 对 ' + tn + '号 用剑';
    } else if (r.used === false) {
      txt = hn + '号<span class="excal-tag">未使用</span>';
      tip = '第' + rn + '轮 · ' + hn + '号 拿到剑但没用';
    } else {
      txt = hn + '号<span class="excal-tag">未记录</span>';
      tip = '第' + rn + '轮 · ' + hn + '号的用剑情况还没录';
    }
    /* v316：胶囊里直接标出「第几轮」，不用悬停看 title 才知道是哪一轮 */
    h += '<span class="excal-chip" title="' + escAttr(tip) + '">'
      + '<span class="excal-round">第' + rn + '轮</span>'
      + '<img class="excal-sword" src="' + SV_SWORD_ICO + '" alt="">' + txt + '</span>';
  }
  el.innerHTML = h;
}

/* v285：按需求删除对局界面的「今日第 N 局」显示。
   v289：该设定整体移除（含 localStorage 计数与记录字段），局次仅在「进行中截图」按历史记录推算显示。 */

/* ==================== SUPABASE ==================== */
var SUPABASE_URL = 'https://nzbpopxrxniixnhnqktw.supabase.co';
var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56YnBvcHhyeG5paXhuaG5xa3R3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4ODQ2MzQsImV4cCI6MjA5NzQ2MDYzNH0.wLk-FdQlKha8YObTvgINW2M_9QVSpJk8c91bKJeQO7Q';
var _supabase = null;
var _supabaseConnected = false;
var _supabaseChannel = null;
function getSupabase() {
  if (_supabase) return _supabase;

  var sdkGlobal = typeof supabase !== 'undefined' ? supabase : (typeof window.supabase !== 'undefined' ? window.supabase : null);
  if (sdkGlobal) {
    try {
      _supabase = sdkGlobal.createClient(SUPABASE_URL, SUPABASE_KEY);
      if (_supabase) {
        _supabaseConnected = true;
        console.log('[Supabase] client created successfully, URL:', SUPABASE_URL, ', keys:', Object.keys(_supabase).length);
        return _supabase;
      }
    } catch(e) {
      console.error('[Supabase] createClient failed:', e.message, '| sdkGlobal keys:', Object.keys(sdkGlobal).slice(0, 5));
    }
  }

  // Supabase SDK 不可用 → 使用 REST API 降级方案（直接 XHR/fetch 调用）
  console.warn('[Supabase] SDK not loaded (typeof supabase=' + typeof supabase + '), using REST API fallback');
  _supabase = createRestFallbackClient();
  _supabaseConnected = true;
  return _supabase;
}

/* ---- REST API Fallback (Supabase SDK 不可用时直接用 fetch 调用 REST API) ---- */
function createRestFallbackClient() {
  function restFetch(method, table, opts) {
    var url = SUPABASE_URL + '/rest/v1/' + table;
    var headers = {
      'apikey': SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Content-Type': 'application/json',
      'Prefer': ''
    };
    if (opts.single) headers['Prefer'] = 'return=representation';
    if (opts.upsert) {
      headers['Prefer'] = (headers['Prefer'] ? headers['Prefer'] + ',' : '') + 'resolution=merge-duplicates';
    }
    if (opts.onConflict) {
      // v185：Supabase REST 的冲突列参数名是 on_conflict（写成 onConflict 会被 PostgREST 拒绝 PGRST100）
      url += (url.indexOf('?') === -1 ? '?' : '&') + 'on_conflict=' + encodeURIComponent(opts.onConflict);
    }
    if (opts.select) {
      url += (url.indexOf('?') === -1 ? '?' : '&') + 'select=' + encodeURIComponent(opts.select);
    }
    if (opts.filter) {
      url += (url.indexOf('?') === -1 ? '?' : '&') + encodeURIComponent(opts.filter.col) + '=eq.' + encodeURIComponent(String(opts.filter.val));
    }
    if (opts.order && opts.order.col) {
      url += (url.indexOf('?') === -1 ? '?' : '&') + 'order=' + encodeURIComponent(opts.order.col + (opts.order.asc === false ? '.desc' : '.asc'));
    }

    return {
      then: function(fn) {
        fetch(url, {
          method: method,
          headers: headers,
          body: opts.body ? JSON.stringify(opts.body) : undefined
        }).then(function(resp) {
          if (method === 'DELETE') {
            if (!resp.ok) return resp.text().then(function(t) { fn({ data: null, error: { message: resp.status + ': ' + t } }); });
            return resp.json().then(function(d) { fn({ data: d, error: null }); }).catch(function() { fn({ data: null, error: null }); });
          }
          if (!resp.ok) return resp.text().then(function(t) { fn({ data: null, error: { message: resp.status + ': ' + t } }); });
          return resp.json().then(function(d) {
            if (opts.single && Array.isArray(d)) {
              fn({ data: d.length > 0 ? d[0] : null, error: null });
            } else {
              fn({ data: d, error: null });
            }
          });
        }).catch(function(err) {
          fn({ data: null, error: { message: err.message || 'Network error' } });
        });
      }
    };
  }

  function queryBuilder(table) {
    var _select = null, _single = false, _filter = null, _order = null, _body = null, _onConflict = null, _upsert = false, _method = 'GET';
    var q = {
      insert: function(body) { _body = body; _method = 'POST'; return q; },
      delete: function() { _method = 'DELETE'; return q; },
      upsert: function(body, opts) {
        _body = body; _method = 'POST'; _upsert = true;
        if (opts && opts.onConflict) _onConflict = opts.onConflict;
        return q;
      },
      select: function(cols) { _select = cols || '*'; return q; },
      eq: function(col, val) { _filter = { col: col, val: val }; return q; },
      single: function() { _single = true; return q; },
      order: function(col, dir) { _order = { col: col, asc: !dir || !dir.ascending !== false }; return q; },
      then: function(fn) {
        return restFetch(_method, table, { select: _select, single: _single, body: _body, filter: _filter, order: _order, upsert: _upsert, onConflict: _onConflict }).then(fn);
      }
    };
    return q;
  }

  return {
    from: function(table) { return queryBuilder(table); },
    channel: function() { return { on: function() { return this; }, subscribe: function() {} }; },
    removeChannel: function() {}
  };
}
/* ---- v185：Supabase SDK 延后加载（首屏不再下载 200KB SDK，空闲后再注入）---- */
var _sdkState = 'idle'; // idle | loading | loaded | failed
var _sdkWaiters = [];
function loadSupabaseSDK(cb) {
  if (typeof window.supabase !== 'undefined') {
    _sdkState = 'loaded';
    if (typeof cb === 'function') { try { cb(true); } catch(e) {} }
    return;
  }
  if (typeof cb === 'function') _sdkWaiters.push(cb);
  if (_sdkState === 'loading') return;
  _sdkState = 'loading';
  var s = document.createElement('script');
  s.src = './vendor/supabase.min.js?v=2.108.2';
  s.async = true;
  var finish = function(ok) {
    _sdkState = ok ? 'loaded' : 'failed';
    if (ok) {
      // SDK 到位后丢弃降级客户端，后续调用走真实 SDK（realtime 需要）
      _supabase = null;
      _supabaseConnected = false;
    }
    var ws = _sdkWaiters.slice();
    _sdkWaiters.length = 0;
    for (var i = 0; i < ws.length; i++) { try { ws[i](ok); } catch(e) {} }
  };
  s.onload = function() { finish(true); };
  s.onerror = function() { console.warn('[Supabase] SDK load failed, keep REST fallback'); finish(false); };
  document.head.appendChild(s);
}

/* v207：版本号单一来源 —— 由 index.html 内联脚本的 SW_VERSION 决定；此处仅兜底，禁止再写死旧版本号 */
var SW_VERSION = (typeof SW_VERSION !== 'undefined' && SW_VERSION) ? SW_VERSION : 'v207';
/* ---- v186：云端历史同步结果短期缓存（避免同一会话内重复发起同步 XHR） ---- */
var _cloudHistCache = null;
var _cloudHistCacheRaw = null;
var _cloudHistCacheAt = 0;
var CLOUD_HIST_TTL = 60000;
/* ---- v186：云端历史异步预取（不再使用同步 XHR，避免切页阻塞） ---- */
var _cloudRowsPrefetched = null;   // 已异步拉到的云端原始行（待合并一次）
var _cloudRowsPrefetching = false; // 是否正在预取
var _cloudLastPrefetchAt = 0;      // 上次预取时间（用于 TTL 节流）
var _migratedCount = 0; // \u8ddf\u8e2a UTC\u8f6c\u5316\u4e3a\u5317\u4eac\u65f6\u95f4\u7684\u8bb0\u5f55\u6570

/* ---- UUID utility ---- */
function generateUUID() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback: crypto.getRandomValues + hex
  var arr = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(arr);
  } else {
    for (var i = 0; i < 16; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  arr[6] = (arr[6] & 0x0f) | 0x40;
  arr[8] = (arr[8] & 0x3f) | 0x80;
  function hex(v) { return (v < 16 ? '0' : '') + v.toString(16); }
  return hex(arr[0]) + hex(arr[1]) + hex(arr[2]) + hex(arr[3]) + '-' +
    hex(arr[4]) + hex(arr[5]) + '-' + hex(arr[6]) + hex(arr[7]) + '-' +
    hex(arr[8]) + hex(arr[9]) + '-' + hex(arr[10]) + hex(arr[11]) + hex(arr[12]) + hex(arr[13]) + hex(arr[14]) + hex(arr[15]);
}

// ====== Pending Queue (离线重推) ======
function getPendingQueue() {
  try { return JSON.parse(localStorage.getItem('avalon_pending_queue') || '[]'); } catch(e) { return []; }
}
function savePendingQueue(queue) {
  localStorage.setItem('avalon_pending_queue', JSON.stringify(queue));
}
function processOfflineQueues() {
  var sb = getSupabase();
  if (!sb) return;
  var queue = getPendingQueue();
  if (queue.length === 0) return;
  var remaining = [];
  var processed = 0;
  for (var i = 0; i < queue.length; i++) {
    (function(item) {
      sb.from('game_records').insert({ game_data: item.record, game_data_v2: item.recordV2 }).select('id').single().then(function(res) {
        if (res.error) {
          console.warn('[PendingQueue] push failed:', res.error);
          remaining.push(item);
        } else {
          processed++;
        }
        if (i === queue.length - 1) {
          savePendingQueue(remaining);
          if (processed > 0) console.log('[PendingQueue] pushed ' + processed + ' items');
        }
      });
    })(queue[i]);
  }
}
// ====== End Pending Queue ======

var namePool = DEFAULT_NAME_POOL.slice();
var _historyRawCache = null;
var _historyCache = null;
var _normalizedHistoryRawCache = null;
var _normalizedHistoryCache = null;
var _tendScoreCacheKey = '';
var _tendScoreCacheValue = null;
var _statsRenderScheduled = false;

var state = {
  playerCount: 7,
  playerNames: [],
  selfIndex: -1,
  myRole: null,
  activeRoles: defaultRoleSetFor(7),
  missions: [],
  currentRound: 0,
  tendencies: {},
  winner: null,
  consecutiveRejects: {},
  _firstLeaderPicked: false,
  _lastLeaderIdx: -1,
  assassinTarget: null,
  assassinFromMission: false,
  assassinMode: false,
  _assassinPickTarget: null,
  _historyPage: 0,
  _historyPageSize: 5,
  _assassinTimerRemaining: 0,
  _assassinTimerEnd: 0,
  _assassinTimerInterval: null,
  _huntFollowTarget: undefined,
  ladyOfLakeEnabled: defaultLadyFor(7),
  excaliburEnabled: defaultExcaliburFor(7),
  excaliburHistory: [],
  ladyLakeHolder: -1,
  ladyLakeChecks: [],
  timerMode: 'all',
  timerSeconds: 300,
  timerInterval: null,
  timerRemaining: 0,
  _timerEnd: 0,
  // v211：本局计时时长快照（游戏内调整只影响本局，不回写设置页默认值）与暂停状态
  _roundTimerSeconds: null,
  _timerUserPaused: false,
  _modalPausedTimer: false,
  _undoStack: [],
  lancelotFlipped: false,
  lancelotDeck: null,
  lancelotDrawResults: [],
  lancelotDrawRounds: [],   // v253-本地：抽过阵营转换牌的回合（含抽到无变化）
  roundTendencies: [],
  identityMarks: [],
  ladyCheckHistory: [],
  knownIdentities: {}
};

function initState(n) {
  n = n || 7;
  state.playerCount = n;
  state.playerNames = [];
  for (var i = 0; i < n; i++) state.playerNames[i] = '玩家' + (i + 1);
  state.selfIndex = -1;
  state.myRole = null;
  state.activeRoles = defaultRoleSetFor(n);   // v198：按人数取默认角色
  state.missions = [];
  state.currentRound = 0;
  state.tendencies = {};
  state.winner = null;
  state.consecutiveRejects = {};
  state._firstLeaderPicked = false;
  state._lastLeaderIdx = -1;
  state.assassinTarget = null;
  state.assassinFromMission = false;
  state.assassinMode = false;
  state.gameStartTime = _bjTimestamp();          // v288：仅作兜底，真正起点在首轮组队页打点
  state._gameStartStamped = false;              // v288：排除发牌/认人播报/等人的时间
  state.dailyGameNo = 0;         // v289：字段保留为 0，仅兼容旧记录读取，不再参与任何计数或展示
  state._autoLeaderPick = false; // v252：渲染阶段自动接任队长（不建撤销快照）
  state._ladyPickSel = -1;       // v252：湖中女神当前选中项（仅用于高亮）
  state._ladyRoundSel = null;    // v252：湖中女神手选记入回合（0-based，null=按规则推断）
state._evSelScope = null;      // v252：手选回合所属面板作用域，换面板自动回默认
  state._ladyHolderTarget = null;// v252：持剑者弹窗内联湖女验人的已选目标（改选回合时回显）
  state._assassinPickTarget = null;
  state._assassinAfterRound = null;
  state.lancelotFlipped = false;
  state.lancelotDeck = null;
  state.lancelotDrawResults = [];
  state._historyPage = 0;
  state._assassinTimerRemaining = 0;
  state._assassinTimerEnd = 0;
  state._assassinTimerInterval = null;
  state._huntFollowTarget = undefined;
  state.ladyOfLakeEnabled = defaultLadyFor(n);          // v198：7 人默认无湖女
  state.excaliburEnabled = defaultExcaliburFor(n);      // v198：8/10 人默认有圣剑
  state.excaliburHistory = [];
  state.playerRoles = [];
  state.ladyLakeHolder = -1;
  state.ladyLakeChecks = [];
  state.ladyCheckHistory = [];
  state.knownIdentities = {};
  state.timerMode = 'all';
  state.timerSeconds = 300;
  // v211：新开局重置本局计时快照与暂停状态
  state._roundTimerSeconds = null;
  state._timerUserPaused = false;
  state._modalPausedTimer = false;
  state.timerInterval = null;
  state.timerRemaining = 0;
  state.roundTendencies = [];
  state.identityMarks = [];
  state.playerPredictions = {};
  state.speakerOrder = [];
  state.currentSpeakerIdx = -1;
  state.speakTimes = {};
  state._teamConfirmedPending = false;
  /* v289：顺序轮流发言状态复位 */
  state.speechDir = null;
  state._leaderAdjust = false;
  state._speechFinishedOrder = null;
  for (var i = 0; i < n; i++) {
    state.tendencies[i] = 50;
    state.consecutiveRejects[i] = 0;
  }
}

/* ==================== PLAYER LABEL ==================== */
function playerLabel(idx) {
  return (idx + 1) + '号 ' + state.playerNames[idx];
}

// 从 "N号 Name" 或数字格式解析出索引（0-based），兜底返回 0
function parseLeaderIndex(leader) {
  if (typeof leader === 'number') return leader;
  if (typeof leader === 'string' && leader) {
    var m = leader.match(/^(\d+)/);
    if (m) { var idx = parseInt(m[1]) - 1; if (idx >= 0) return idx; }
  }
  return 0;
}

// 通用玩家标识解析：数字/数字字符串按 0-based 下标（带边界校验）；
// "N号 名字" 优先按名字匹配 identities，否则取 N-1 作下标；
// 纯名字按名字匹配；解析不到返回 -1。
function resolvePlayerIdx(tag, identities) {
  identities = identities || [];   /* v213：identities 缺失时不再抛错（游戏内截图曾因此整条失败）*/
  if (typeof tag === 'number') return (tag >= 0 && tag < identities.length) ? tag : -1;
  if (typeof tag !== 'string' || !identities) return -1;
  var s = tag.trim();
  var m = s.match(/^(\d+)号(?:\s+(.*))?$/);
  if (m) {
    var n = parseInt(m[1], 10);
    var name = (m[2] || '').trim();
    if (name) {
      for (var i = 0; i < identities.length; i++) {
        if (identities[i].name === name) return i;
      }
    }
    return (n - 1 >= 0 && n - 1 < identities.length) ? n - 1 : -1;
  }
  if (/^\d+$/.test(s)) {
    var idx = parseInt(s, 10);
    return (idx >= 0 && idx < identities.length) ? idx : -1;
  }
  for (var j = 0; j < identities.length; j++) {
    if (identities[j].name === s) return j;
  }
  return -1;
}

/* ==================== STORAGE ==================== */
function loadNamePool() {
  try { var d = localStorage.getItem('avalon_name_pool'); if (d) namePool = JSON.parse(d); } catch(e) {}
}
function saveNamePool() {
  localStorage.setItem('avalon_name_pool', JSON.stringify(namePool));
}
function invalidateHistoryCache() {
  _historyRawCache = null;
  _historyCache = null;
  _normalizedHistoryRawCache = null;
  _normalizedHistoryCache = null;
  _cloudHistCache = null;
  _cloudHistCacheRaw = null;
  _cloudHistCacheAt = 0;
}
// 将旧格式 roundTendencies（纯数值对象数组）迁移为新格式（带 r/a 元数据）
function migrateRoundTendenciesV2(v2) {
  var rt = v2.rt;
  if (!rt || !rt.length) return false;
  // 已经是新格式：{ v: snap, r: round, a: attempt }
  if (rt[0] && typeof rt[0].v === 'object') return false;

  var missions = v2.ms || [];
  var newRT = [];
  var entryIdx = 0;

  for (var ri = 0; ri < missions.length; ri++) {
    var m = missions[ri];
    var failedCount = 0;
    if (m.la && m.la.length > 0) {
      // 有 launchAttempts：最后一组投票通过则为 failedCount = attempts-1
      if (m.res) {
        failedCount = m.la.length - 1;
      } else {
        failedCount = m.la.length;
      }
    } else {
      // 传统格式：直接取 launchFailures 计数
      failedCount = m.lf2 || 0;
    }

    // 失败的组队投票快照（a 从 1 开始）
    for (var a = 1; a <= failedCount; a++) {
      if (entryIdx < rt.length) {
        newRT.push({ v: rt[entryIdx], r: ri, a: a });
        entryIdx++;
      }
    }

    // 任务执行完成快照（a=0）
    if (m.res) {
      if (entryIdx < rt.length) {
        newRT.push({ v: rt[entryIdx], r: ri, a: 0 });
        entryIdx++;
      }
    }
  }

  // 兜底：剩余未匹配的条目按最后一轮处理
  while (entryIdx < rt.length) {
    newRT.push({ v: rt[entryIdx], r: missions.length, a: 0 });
    entryIdx++;
  }

  v2.rt = newRT;
  return true;
}

function loadHistory() {
  // v186：本次会话已同步且本地存储未变时直接用缓存，不再发起同步 XHR
  var rawNow = null;
  try { rawNow = localStorage.getItem('avalon_history_v2') || '[]'; } catch(e0) { rawNow = '[]'; }
  if (_cloudHistCache && _cloudHistCacheRaw === rawNow && (Date.now() - _cloudHistCacheAt) < CLOUD_HIST_TTL) {
    return _cloudHistCache.slice();
  }
  // v186：本地优先 + 后台异步预取 —— 有预取结果时在本地合并，否则先返回本地并异步拉云端
  var sb = getSupabase();
  if (sb && _cloudRowsPrefetched && _cloudRowsPrefetched.length > 0) {
    try {
      var result = _cloudRowsPrefetched;
      if (result && result.length > 0) {
        var cloudHistory = [];
        var deletedKeys = loadDeletedKeys();
        for (var i = 0; i < result.length; i++) {
          var row = result[i];
          var recordV2 = row.game_data_v2 ? row.game_data_v2 : (row.game_data ? toRecordV2(row.game_data) : null);
          if (!recordV2) continue;
          recordV2._sid = row.id;
          // 从 game_data_v2 内读取 _uuid（已由 saveGameRecord 存入 JSONB）
          // 向后兼容：旧记录没有 _uuid 的，赋予一个（必须先补 uuid 再做删除判定）
          if (!recordV2._uuid) {
            recordV2._uuid = generateUUID();
          }
          // v281：删除判定改用唯一标识（_sid / _uuid），不再用内容指纹
          if (isRecordDeleted(recordV2, deletedKeys)) continue;
          cloudHistory.push(recordV2);
        }
        // 合并本地未同步的记录（按 _sid 去重，避免 refresh 时 UUID 漂移导致无限增长）
        var localRaw = [];
        try { localRaw = JSON.parse(localStorage.getItem('avalon_history_v2') || '[]'); } catch(e) {}
        var cloudBySid = {};
        for (var i = 0; i < cloudHistory.length; i++) {
          cloudBySid[cloudHistory[i]._sid] = true;
        }
        var merged = cloudHistory.slice();
        for (var i = 0; i < localRaw.length; i++) {
          var lr = localRaw[i];
          // v2 格式标准化
          if (!isRecordV2(lr)) { lr = toRecordV2(lr); }
          // 有 _sid 的记录跟随云端状态：云端存在则已含在 cloudHistory 中，
          // 云端不存在该 _sid 说明被其他设备删了，同步从本地移除
          if (lr._sid) continue;
          // 云端不存在该 _sid 说明被其他设备删了，同步从本地移除
          merged.push(lr);
        }
  // 兜底：剩余未匹配的条目按最后一轮处理
        merged = deduplicateHistory(merged);
        // 从本地记录复制「时间已迁移/已是北京时间」标记到云端记录，避免每次加载都重复触发时区迁移
        // v288：v2 短字段的标记名为 _tm，_tzMigrated 只存在于长字段读层，两者都要看
        var localTzMigratedSids = {};
        for (var li = 0; li < localRaw.length; li++) {
          var lr2 = localRaw[li];
          if (!isRecordV2(lr2)) lr2 = toRecordV2(lr2);
          if (lr2._sid && (lr2._tm || lr2._tzMigrated)) localTzMigratedSids[lr2._sid] = true;
        }
        for (var mi = 0; mi < merged.length; mi++) {
          if (merged[mi]._sid && localTzMigratedSids[merged[mi]._sid]) {
            merged[mi]._tm = true;
            merged[mi]._tzMigrated = true;
          }
        }
        // 迁移旧记录的 UTC 时间到北京时间
        if (merged.length > 0) console.log('[Time] cloud+local before migrate:', merged[0].st);
        var tzMigrated = false;
        for (var ti = 0; ti < merged.length; ti++) {
          if (migrateUtcToBeijingV2(merged[ti])) { tzMigrated = true; _migratedCount++; }
        }
        if (tzMigrated && merged.length > 0) console.log('[Time] cloud+local after migrate:', merged[0].st);
        // 写回 localStorage 作为缓存
        saveHistory(merged);
        // v186：缓存本次云端同步结果
        try {
          _cloudHistCache = merged.slice();
          _cloudHistCacheRaw = localStorage.getItem('avalon_history_v2') || '[]';
          _cloudHistCacheAt = Date.now();
        } catch(eC) {}
        // 时区迁移后，将 _tzMigrated 标记异步写回 Supabase 防止下次加载仍触发迁移
        if (tzMigrated) {
          (function() {
            var sb2 = getSupabase();
            if (!sb2) return;
            for (var tii = 0; tii < merged.length; tii++) {
              var mr = merged[tii];
              if (!mr._sid || !mr._tm) continue;
              try {
                var token2 = SUPABASE_KEY;
                var xhr2 = new XMLHttpRequest();
                xhr2.open('PATCH', SUPABASE_URL + '/rest/v1/game_records?id=eq.' + mr._sid, false);
                xhr2.setRequestHeader('apikey', token2);
                xhr2.setRequestHeader('Authorization', 'Bearer ' + token2);
                xhr2.setRequestHeader('Content-Type', 'application/json');
                xhr2.setRequestHeader('Prefer', 'return=minimal');
                xhr2.send(JSON.stringify({ game_data_v2: mr }));
              } catch(e2) { console.warn('[loadHistory] failed to write _tzMigrated to Supabase:', e2); }
            }
          })();
        }
        console.log('[loadHistory] loaded ' + merged.length + ' records from cloud + local');
        if (_migratedCount > 0) toast('\u5df2\u8f6c\u6362 ' + _migratedCount + ' \u6761 UTC\u65f6\u95f4\u4e3a\u5317\u4eac\u65f6\u95f4\uff0c\u8bf7\u5237\u65b0\u9875\u9762\u4ee5\u5e94\u7528\u4fee\u6539', 'info');
        _cloudRowsPrefetched = null;
        return merged.slice();
      }
    } catch(e) {
      console.warn('[loadHistory] merge prefetched rows failed, falling back to localStorage:', e);
    }
  }

        // 写回 localStorage 作为缓存
  prefetchCloudRows();
  return loadHistoryLocal();
}

  // v186：本次会话已同步且本地存储未变时直接用缓存，不再发起同步 XHR
function prefetchCloudRows(cb) {
  if (_cloudRowsPrefetching) return;
  if (_cloudRowsPrefetched && _cloudRowsPrefetched.length > 0) { if (cb) { try { cb(); } catch(e0) {} } return; }
  if (_cloudLastPrefetchAt && (Date.now() - _cloudLastPrefetchAt) < CLOUD_HIST_TTL) { if (cb) { try { cb(); } catch(e1) {} } return; }
  var _sbp = null;
  try { _sbp = getSupabase(); } catch(e2) { _sbp = null; }
  if (!_sbp) return;
  _cloudRowsPrefetching = true;
  _cloudLastPrefetchAt = Date.now();
  try {
    var xhrP = new XMLHttpRequest();
    xhrP.open('GET', SUPABASE_URL + '/rest/v1/game_records?select=id,game_data,game_data_v2,created_at&order=created_at.asc&limit=1000', true);
    xhrP.setRequestHeader('apikey', SUPABASE_KEY);
    xhrP.setRequestHeader('Authorization', 'Bearer ' + SUPABASE_KEY);
    xhrP.onload = function() {
      _cloudRowsPrefetching = false;
      if (xhrP.status >= 200 && xhrP.status < 300) {
        try { _cloudRowsPrefetched = JSON.parse(xhrP.responseText) || []; } catch(eP) { _cloudRowsPrefetched = []; }
        _cloudHistCache = null; _cloudHistCacheRaw = null; _cloudHistCacheAt = 0;
        if (cb) { try { cb(); } catch(eCb) {} }
        var ap = document.querySelector('.page.active');
        if (ap && ap.id === 'page-stats') { try { renderStats(); } catch(eR) {} }
      }
    };
    xhrP.onerror = function() { _cloudRowsPrefetching = false; };
    xhrP.send();
  } catch(ePF) { _cloudRowsPrefetching = false; }
}

function loadHistoryLocal() {
  try {
    var rawText = localStorage.getItem('avalon_history_v2') || '[]';
    if (_historyRawCache === rawText && _historyCache) return _historyCache.slice();
    var raw = JSON.parse(rawText);
    var migrated = false;
    var rtMigrated = false;
    for (var i = 0; i < raw.length; i++) {
      if (!isRecordV2(raw[i])) {
        raw[i] = toRecordV2(raw[i]);
        migrated = true;
      }
      if (!raw[i]._uuid) {
        raw[i]._uuid = generateUUID();
        migrated = true;
      }
      if (migrateRoundTendenciesV2(raw[i])) rtMigrated = true;
    }
    if (migrated || rtMigrated) {
      rawText = JSON.stringify(raw);
      localStorage.setItem('avalon_history_v2', rawText);
    }
        // 迁移旧记录的 UTC 时间到北京时间
    if (raw.length > 0) console.log('[Time] local-only before migrate:', raw[0].st);
    var tzMigratedLocal = false;
    for (var ti = 0; ti < raw.length; ti++) {
      if (migrateUtcToBeijingV2(raw[ti])) { tzMigratedLocal = true; _migratedCount++; }
    }
    if (tzMigratedLocal) migrated = true;
    if (tzMigratedLocal && raw.length > 0) console.log('[Time] local-only after migrate:', raw[0].st);
    if (migrated) {
      rawText = JSON.stringify(raw);
      localStorage.setItem('avalon_history_v2', rawText);
    }
    _historyRawCache = rawText;
    _historyCache = raw;
    _normalizedHistoryRawCache = null;
    _normalizedHistoryCache = null;
    if (_migratedCount > 0) toast('\u5df2\u8f6c\u6362 ' + _migratedCount + ' \u6761 UTC\u65f6\u95f4\u4e3a\u5317\u4eac\u65f6\u95f4\uff0c\u8bf7\u5237\u65b0\u9875\u9762\u4ee5\u5e94\u7528\u4fee\u6539', 'info');
    return raw.slice();
  } catch(e) { return []; }
}
function loadNormalizedHistory() {
  var rawText = localStorage.getItem('avalon_history_v2') || '[]';
  if (_normalizedHistoryRawCache === rawText && _normalizedHistoryCache) return _normalizedHistoryCache.slice();
  var raw = loadHistory();
  var history = raw.map(function(r) { return normalizeRecord(r); });
  _normalizedHistoryRawCache = localStorage.getItem('avalon_history_v2') || '[]';
  _normalizedHistoryCache = history;
  return history.slice();
}
// 迁移旧记录的 UTC 时间到北京时间（UTC+8），仅对 v2 格式生效
function migrateUtcToBeijingV2(rec) {
  if (!rec || !rec.st) {
    if (rec) console.log('[migrateUtcToBeijing] SKIP: no st field, keys=' + Object.keys(rec).join(','));
    return false;
  }

  // 检测 st 是否为 ISO UTC 格式（如 "2026-07-20T14:30:00.000Z"）
  var isUtc = typeof rec.st === 'string' && rec.st.indexOf('T') !== -1 && rec.st.indexOf('Z') !== -1;

  // 检测空间分隔格式（如 "2026-07-20 13:00:00"），可能来自旧版 UTC 时间存储
  var isSpaceFmt = !isUtc && typeof rec.st === 'string' && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(rec.st);

  console.log('[migrateUtcToBeijing] st=' + rec.st + ' isUtc=' + isUtc + ' isSpaceFmt=' + isSpaceFmt + ' d=' + rec.d + ' _tzMigrated=' + !!rec._tzMigrated);
  if (!isUtc && !isSpaceFmt) return false;

  // v288：带迁移标记（含新写入记录）一律视为「已是北京时间」，直接跳过，
  // 避免把正确的北京时间再 +8h（历史分支曾强制重转，是时间整体偏晚 8 小时的来源之一）
  // 注意：storage / 云端里存的是 v2 短字段，标记名为 _tm，必须一并判断
  if (rec._tzMigrated || rec._tm) return false;

  try {
    // 空间分隔格式构造为 ISO 再解析
    var dateStr = isUtc ? rec.st : rec.st.replace(' ', 'T') + '.000Z';
    var utcDate = new Date(dateStr);
    if (isNaN(utcDate.getTime())) return false;
    var bjMs = utcDate.getTime() + 8 * 3600000;
    var bjDate = new Date(bjMs);
    var y = bjDate.getUTCFullYear();
    var mo = String(bjDate.getUTCMonth() + 1).padStart(2, '0');
    var d = String(bjDate.getUTCDate()).padStart(2, '0');
    var h = String(bjDate.getUTCHours()).padStart(2, '0');
    var mi = String(bjDate.getUTCMinutes()).padStart(2, '0');
    var s = String(bjDate.getUTCSeconds()).padStart(2, '0');
    var newSt = y + '-' + mo + '-' + d + ' ' + h + ':' + mi + ':' + s;
    var newD = y + '-' + mo + '-' + d;

    // 如果转换后与原始一致，说明已是北京时间，仅标记跳过
    if (newSt === rec.st && newD === rec.d) {
      rec._tzMigrated = true;
      rec._tm = true;
      return false;
    }

  // 兜底：剩余未匹配的条目按最后一轮处理
    // 如果转换后日期与原始日期相同（说明是北京时间当天游戏，UTC时间未跨越日期边界）→ 是旧UTC记录，转换有效
    // 如果转换后日期不同（北京21:00→UTC+8h=次日05:00）→ 原始已是北京时间，需回滚
    if (isSpaceFmt && !isUtc) {
      if (newD !== rec.d) {
  // 兜底：剩余未匹配的条目按最后一轮处理
        rec._tzMigrated = true;
        rec._tm = true;
        return false;
      }
      // newD === rec.d 且时间不同 → 旧UTC记录，需要转换
    }

    rec.st = newSt;
    rec.d = newD;
    // 转换 endTime
    var parseTimeParam = function(t) {
      if (t && typeof t === 'string') {
        if (t.indexOf('T') !== -1 && t.indexOf('Z') !== -1) return t;
        if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(t)) return t.replace(' ', 'T') + '.000Z';
      }
      return null;
    };
    if (rec.et) {
      var etStr = parseTimeParam(rec.et);
      if (etStr) {
        var utcEt = new Date(etStr);
        if (!isNaN(utcEt.getTime())) {
          var bjEtMs = utcEt.getTime() + 8 * 3600000;
          var bjEt = new Date(bjEtMs);
          var ety = bjEt.getUTCFullYear();
          var etmo = String(bjEt.getUTCMonth() + 1).padStart(2, '0');
          var etd = String(bjEt.getUTCDate()).padStart(2, '0');
          var eth = String(bjEt.getUTCHours()).padStart(2, '0');
          var etmi = String(bjEt.getUTCMinutes()).padStart(2, '0');
          var ets = String(bjEt.getUTCSeconds()).padStart(2, '0');
          rec.et = ety + '-' + etmo + '-' + etd + ' ' + eth + ':' + etmi + ':' + ets;
        }
      }
    }
    rec._tzMigrated = true;
    rec._tm = true;
    console.log('[migrateUtcToBeijing] converted record, st=' + rec.st);
    return true;
  } catch(e) {
    console.warn('[migrateUtcToBeijing] error:', e);
    return false;
  }
}

function saveHistory(data) {
  var rawText = JSON.stringify(data);
  localStorage.setItem('avalon_history_v2', rawText);
  _historyRawCache = rawText;
  _historyCache = data.slice();
  _normalizedHistoryRawCache = null;
  _normalizedHistoryCache = null;
}

          // v2 格式标准化
function toRecordV2(record) {
  var v2 = {};
  if (record.date !== undefined) v2.d = record.date;
  if (record.startTime !== undefined) v2.st = record.startTime;
  /* v289：v2.gn / v2.gnt 不再写入（局次改由历史记录推算）；旧记录读取时仍兼容 */
  if (record.endTime !== undefined) v2.et = record.endTime;
  if (record.playerCount !== undefined) v2.pc = record.playerCount;
  if (record.winner !== undefined) v2.w = record.winner;
  if (record.identities) v2.ids = record.identities.map(function(id) { return { n: id.name, r: id.role, i: id.index }; });
  if (record.lancelotFlips) v2.lf = record.lancelotFlips;
  if (record.lancelotRoundFlips) v2.lrf = record.lancelotRoundFlips;   // v252
  if (record.lancelotFlipRounds && record.lancelotFlipRounds.length) v2.lfr = record.lancelotFlipRounds; // 逐回合挡刀事件
  if (record.lancelotDrawRounds && record.lancelotDrawRounds.length) v2.ldr = record.lancelotDrawRounds; // v253-本地：逐回合抽牌（含无变化）
  if (record.lancelotDrawResults && record.lancelotDrawResults.length) v2.ldrr = record.lancelotDrawResults; // v267：逐回合抽牌结果（反转/未反转）
  if (record.lancelotEnabled !== undefined) v2.len = record.lancelotEnabled;  // v253-本地：该局是否启用兰斯洛特
  if (record.lancelotFlipCount !== undefined) v2.lfc = record.lancelotFlipCount;   // v252
  if (record.activeRoles) v2.ar = record.activeRoles;
  if (record.roundTendencies) v2.rt = record.roundTendencies;
  if (record.v7Scores) v2.v7s = record.v7Scores;
  if (record.assassinTarget !== undefined) v2.at = record.assassinTarget;
  if (record.assassinSuccess !== undefined) v2.as = record.assassinSuccess;
  if (record.assassinAfterRound != null) v2.aar = record.assassinAfterRound;
  if (record.assassinFromMission) v2.afm = record.assassinFromMission;
  if (record.huntFollow != null) v2.hf = record.huntFollow;
  if (record.currentRound !== undefined) v2.cr = record.currentRound;
  if (record.identityMarks) v2.im = record.identityMarks.map(function(m) { return { t: m.target, tn: m.targetName, l: m.level, ts: m.timestamp }; });
  if (record.missions) v2.ms = record.missions.map(function(m) {
    var vm = { r: m.round, s: m.size, ld: m.leader, t: m.team, res: m.result, fc: m.failCount, sf: m.shieldedFails };
    // v192：失败票归属者（「N号 名字」数组，短键 fv）
    if (m.failVoters && m.failVoters.length) vm.fv = m.failVoters;
    // v269：王者之剑改票（被剑改成成功票的张数 + 对应座位）
    if (m.exCanceled) {
      vm.xcf = parseInt(m.exCanceled, 10) || 0;
      vm.xct = (m.exCanceledTarget !== null && m.exCanceledTarget !== undefined) ? m.exCanceledTarget : null;
    }
    if (m.launchFailures !== undefined) vm.lf2 = m.launchFailures;
    if (m.launchAttempts) vm.la = m.launchAttempts.map(function(att) {
      var va = { t: att.team, v: att.votes, ld: att.leader };
      if (att.approved) va.ap = 1;                       // 是否发车成功
      if (att.ex) {
        va.ex = { hn: att.ex.holderName, u: att.ex.used, tn: att.ex.targetName,
          ldn: att.ex.leaderName || ((att.leader != null) ? att.leader : '') };  // 该次组队持剑者快照（含队长）
        if (att.ex.holder != null && att.ex.holder >= 0) va.ex.h = att.ex.holder;   // v267：持剑者座位索引
        if (att.ex.target != null && att.ex.target >= 0) va.ex.t = att.ex.target;   // v267：用剑目标座位索引
      }
      return va;
    });
    if (m.votes) vm.v = m.votes;
    return vm;
  });
  if (record.ladyCheckHistory) v2.lch = record.ladyCheckHistory.map(function(h) {
    return { r: h.round, h: h.holder, hn: h.holderName, t: h.target, tn: h.targetName, res: h.result, n: h.note, rr: h.recordedAtRound, sp: h.recordedAtSpeaker };
  });
  if (record.excaliburEnabled !== undefined) v2.ee = record.excaliburEnabled;
  if (record.excaliburHistory) v2.ex = record.excaliburHistory.map(function(e) {
    var ve = { r: e.round, ld: e.leader, ldn: e.leaderName, tm: e.team, h: e.holder, hn: e.holderName, u: e.used, t: e.target, tn: e.targetName, fr: e.feedbackRecorded, fbr: e.feedbackRound, fs: e.feedbackSpeaker, cd: e.claimedDirection, n: e.note };
    if (e.flipAfterResult) ve.far = e.flipAfterResult;   // 翻转后任务结果
    return ve;
  });
  if (record.forceEnded) v2.fe = record.forceEnded;
  if (record.forceEndReason) v2.fer = record.forceEndReason;
  if (record.forceEndTime) v2.fet = record.forceEndTime;
  if (record._supabaseId) v2._sid = record._supabaseId;
  if (record._tzMigrated) v2._tm = true;
  return v2;
}

// 将旧格式记录转为 v2 短字段格式
function normalizeGameData(gd) {
  if (!gd) return null;
  // JSON 字符串则解析
  if (typeof gd === 'string') { try { gd = JSON.parse(gd); } catch(e) { return null; } }
// 将旧格式记录转为 v2 短字段格式
  if (gd.d !== undefined && gd.w !== undefined) return fromRecordV2(gd);
  // 已经是长格式
  if (gd.date !== undefined || gd.playerCount !== undefined) return gd;
  // 兜底：尝试正常化
  return normalizeRecord(gd);
}

// 将旧格式记录转为 v2 短字段格式
function fromRecordV2(v2) {
  var rec = {};
  rec.date = v2.d || '';
  rec.startTime = v2.st || '';
  rec.dailyGameNo = v2.gn || 0;      // v252
  rec.gameNoText = v2.gnt || '';     // v252
  rec.endTime = v2.et || '';
  rec.playerCount = v2.pc || 0;
  rec.winner = v2.w || '';
  // v234：兰斯洛特旧名（蓝兰斯洛特/红兰斯洛特）在读取层归一为「兰斯洛特(蓝)/兰斯洛特(红)」
  rec.identities = (v2.ids || []).map(function(id) { return { name: id.n, role: normRoleName(id.r), index: id.i }; });
  rec.lancelotFlips = v2.lf || {};
  rec.lancelotRoundFlips = v2.lrf || [];        // v252
  rec.lancelotFlipRounds = v2.lfr || [];        // 逐回合挡刀事件
  rec.lancelotDrawRounds = v2.ldr || [];        // v253-本地：逐回合抽牌（含无变化）
  rec.lancelotDrawResults = v2.ldrr || [];      // v267：逐回合抽牌结果（反转/未反转）
  rec.lancelotEnabled = (v2.len !== undefined) ? v2.len : null;  // v253-本地：该局是否启用兰斯洛特
  rec.lancelotFlipCount = v2.lfc || 0;          // v252
  rec.activeRoles = v2.ar || [];
  rec.roundTendencies = v2.rt || [];
  rec.v7Scores = v2.v7s || null;
  // v205 修复：刺杀目标为 1 号玩家（index 0）时被误判为未刺杀
  rec.assassinTarget = (v2.at != null) ? v2.at : null;
  rec.assassinSuccess = v2.as || false;
  rec.assassinAfterRound = v2.aar != null ? v2.aar : null;
  rec.assassinFromMission = v2.afm || false;
  rec.huntFollow = v2.hf != null ? v2.hf : null;
  rec.currentRound = v2.cr != null ? v2.cr : 0;
  rec.identityMarks = (v2.im || []).map(function(m) { return { target: m.t, targetName: m.tn, level: m.l, timestamp: m.ts }; });
  rec.missions = (v2.ms || []).map(function(m) {
    var rm = { round: m.r, size: m.s, leader: m.ld, team: m.t || [], result: m.res, failCount: m.fc || 0, shieldedFails: m.sf || 0 };
    // v192：失败票归属者；旧记录无该字段时为空数组，展示层统一兜底「—」
    rm.failVoters = (m.fv && m.fv.length) ? m.fv.slice() : [];
    // v269：王者之剑改票（张数 + 座位），旧记录为 0/null，展示层走兼容归因
    rm.exCanceled = parseInt(m.xcf, 10) || 0;
    rm.exCanceledTarget = (m.xct !== null && m.xct !== undefined) ? m.xct : null;
    if (m.lf2 !== undefined) rm.launchFailures = m.lf2;
    if (m.la) rm.launchAttempts = m.la.map(function(att) {
      var ra = { team: att.t || [], votes: att.v || {}, leader: att.ld, approved: att.ap === 1 };
      if (att.ex) ra.ex = { holder: (att.ex.h != null) ? att.ex.h : null, target: (att.ex.t != null) ? att.ex.t : null,
        holderName: att.ex.hn, used: (att.ex.u === true || att.ex.u === false) ? att.ex.u : null, targetName: att.ex.tn || '',
        leaderName: att.ex.ldn || ((att.ld != null) ? att.ld : '') };
      else ra.ex = null;
      return ra;
    });
    if (m.v) rm.votes = m.v;
    return rm;
  });
  rec.ladyCheckHistory = (v2.lch || []).map(function(h) { return { round: h.r, holder: h.h, holderName: h.hn, target: h.t, targetName: h.tn, result: h.res, note: h.n || '', recordedAtRound: h.rr, recordedAtSpeaker: h.sp }; });
  rec.excaliburEnabled = !!v2.ee;
  rec.excaliburHistory = (v2.ex || []).map(function(e) { return { round: e.r, leader: e.ld, leaderName: e.ldn, team: e.tm || [], holder: e.h, holderName: e.hn, used: e.u, target: e.t, targetName: e.tn, feedbackRecorded: e.fr, feedbackRound: e.fbr, feedbackSpeaker: e.fs, claimedDirection: e.cd || '', note: e.n || '', flipAfterResult: e.far || null }; });
  rec.forceEnded = v2.fe || false;
  rec.forceEndReason = v2.fer || '';
  rec.forceEndTime = v2.fet || '';
  rec._supabaseId = v2._sid || '';
  rec._uuid = v2._uuid || '';
  rec._tzMigrated = v2._tm || false;
  return normalizeSeatFields(rec);
}

/* ==================== v234：历史旧角色名归一 ==================== */
// 历史记录曾用「蓝兰斯洛特 / 红兰斯洛特」写兰斯洛特，展示层统一成「兰斯洛特(蓝) / 兰斯洛特(红)」，
// 避免同一角色两种写法造成列表/详情/统计标签分叉（getFinalFaction 早已兼容，但展示仍会露出旧名）
var LEGACY_ROLE_ALIAS = { '蓝兰斯洛特': '兰斯洛特(蓝)', '红兰斯洛特': '兰斯洛特(红)' };
function normRoleName(role) {
  if (!role) return role;
  var s = String(role);
  return LEGACY_ROLE_ALIAS[s] || s;
}
// 就地归一一条记录 identities[].role（作用于读取后的内存对象，不直接改写存储）
function fixRecordLegacyRoleNames(rec) {
  if (!rec || !rec.identities || !rec.identities.length) return rec;
  for (var i = 0; i < rec.identities.length; i++) {
    var it = rec.identities[i];
    if (it && it.role) it.role = normRoleName(it.role);
  }
  return rec;
}

// 将旧格式记录转为 v2 短字段格式
function isRecordV2(record) {
  return record && record.d !== undefined && record.w !== undefined;
}

// 将旧格式记录转为 v2 短字段格式
function normalizeRecord(record) {
  if (!record) return null;
  // v234：读取时统一归一旧角色名（v2 记录在 fromRecordV2 内已归一，这里补齐未迁移的长格式记录）
  if (isRecordV2(record)) return fromRecordV2(record);
  return fixRecordLegacyRoleNames(normalizeSeatFields(record)); // 兼容未迁移的旧格式
}
function getSortedNamePool() {
  // v186：名池排序只需出现频次，用本地历史即可，首屏不再发起同步 XHR
  var history = loadHistoryLocal().map(function(r) { return normalizeRecord(r); });
  var counts = {};
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    if (!rec.identities) continue;
    for (var j = 0; j < rec.identities.length; j++) {
      var name = rec.identities[j].name;
      if (name) counts[name] = (counts[name] || 0) + 1;
    }
  }
  var sorted = namePool.slice().sort(function(a, b) {
    var ca = counts[a] || 0;
    var cb = counts[b] || 0;
    if (cb !== ca) return cb - ca;
    return a.localeCompare(b);
  });
  return sorted;
}
function loadDeletedKeys() {
  try { return JSON.parse(localStorage.getItem('avalon_deleted_keys') || '[]'); } catch(e) { return []; }
}
function saveDeletedKeys(data) {
  localStorage.setItem('avalon_deleted_keys', JSON.stringify(data));
}
function saveLastGame() {
  var cfg = {
    date: _bjDate(),
    playerCount: state.playerCount,
    playerNames: state.playerNames.slice(),
    selfIndex: state.selfIndex
  };
  localStorage.setItem('avalon_last_game', JSON.stringify(cfg));
}
function loadLastGame() {
  try {
    var d = localStorage.getItem('avalon_last_game');
    if (!d) return null;
    var cfg = JSON.parse(d);
    var today = _bjDate();
    if (cfg.date !== today) return null;
    return cfg;
  } catch(e) { return null; }
}
loadNamePool();

/* ==================== ASSASSIN COUNTDOWN ==================== */
function startAssassinTimer() {
  stopAssassinTimer();
  ensureAudioContext();
  state._assassinTimerEnd = Date.now() + 3 * 60 * 1000; // wall-clock end time
  state._assassinTimerRemaining = 3 * 60;
  renderAssassinTimer();
  state._assassinTimerInterval = setInterval(function() {
    var remaining = Math.max(0, Math.ceil((state._assassinTimerEnd - Date.now()) / 1000));
    state._assassinTimerRemaining = remaining;
    renderAssassinTimer();
    if (remaining <= 0) {
      stopAssassinTimer();
      playBeepSound();
    }
  }, 250); // more frequent refresh for wall-clock accuracy
}

function stopAssassinTimer() {
  if (state._assassinTimerInterval) {
    clearInterval(state._assassinTimerInterval);
    state._assassinTimerInterval = null;
  }
  state._assassinTimerEnd = 0;
  var el = document.getElementById('assassin-countdown-display');
  if (el) el.innerHTML = '';
}

function renderAssassinTimer() {
  var el = document.getElementById('assassin-countdown-display');
  if (!el) return;
  var min = Math.floor(state._assassinTimerRemaining / 60);
  var sec = state._assassinTimerRemaining % 60;
  var timeStr = (min < 10 ? '0' : '') + min + ':' + (sec < 10 ? '0' : '') + sec;
  var warning = state._assassinTimerRemaining <= 30 && state._assassinTimerRemaining > 0;
  el.innerHTML = '<div class="assassin-countdown' + (warning ? ' warning' : '') + '">'
    + '<div class="ac-value">' + timeStr + '</div>'
    + '<div class="ac-label">刺杀倒计时</div></div>';
  if (state._assassinTimerRemaining <= 0) {
    el.innerHTML = '<div class="assassin-countdown warning">'
      + '<div class="ac-value">00:00</div>'
    + '<div class="ac-label">刺杀倒计时</div></div>';
  }
}

/* ==================== UTILS ==================== */
function $(id) { return document.getElementById(id); }
function toast(msg, type) {
  type = type || 'info';
  var t = $('toast'); t.textContent = msg; t.className = 'toast ' + type + ' show';
  setTimeout(function() { t.classList.remove('show'); }, 2200);
}
function setActiveNav(page) {
  document.querySelectorAll('.nav-btns button').forEach(function(b) { b.classList.remove('active'); });
  var btn = document.getElementById('nav-' + page);
  if (btn) btn.classList.add('active');
}
function showPage(page) {
  var prevPage = state._currentPage;
  var pg = document.getElementById('page-' + page);
    // 如果转换后与原始一致，说明已是北京时间，仅标记跳过
  if (!pg) { console.warn('[nav] unknown page: ' + page); return; }
  state._currentPage = page;
  document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
  pg.classList.add('active');
  setActiveNav(page);
  if (page === 'game') {
    renderGame();
  }
  if (page === 'setup') { renderSetup(); }    if (page === 'end') renderEnd();
  if (page === 'stats') {
    if (prevPage !== 'stats') state._historyPage = 0;
    renderStats();
    processOfflineQueues();
  }
        // 转换导致日期变化 → 原已是北京时间，不要转换
}

// 游戏导航入口
// v315：这台设备没开局时，先看同桌有没有正在进行的局——有就当场跟进（只读），
//       不用输房间码、不用点别人发的链接；没有再去设置页配一局。
// v319：iOS 上点得太早时 replay.js 可能还没到，这里先等它最多 2 秒再判断；
//       并把「连不上看板」和「确实没有局」分开说，不再一律报"没有进行中的局"。
// v321：整个「找同桌的局」流程加总超时，任何情况下都不会只弹一句「正在找同桌的局…」然后没下文。
function goToGame() {
  if (!state.missions || state.missions.length === 0) {
    var waited = 0, answered = false;
    function answer(r, extra) {
      if (answered) return;
      answered = true;
      if (r === 'ok') {
        if (extra === 'stale') toast('看板没连上，先按上次那桌进', 'warn');
        return;
      }
      if (r === 'err') { toast('没连上看板，网络不太顺，再点一次「游戏」试试', 'warn'); showPage('setup'); return; }
      if (r === 'off') { toast('请先在设置页面配置游戏参数', 'warn'); showPage('setup'); return; }
      if (r === 'timeout') { toast('网络太慢，没找到同桌的局，再点一次「游戏」试试', 'warn'); showPage('setup'); return; }
      if (r === 'noreplay') { toast('页面还没加载完，等一秒再点「游戏」', 'warn'); return; }
      toast('现在没有正在进行的局，先配一局吧', 'warn');
      showPage('setup');
    }
    setTimeout(function () { answer('timeout'); }, 14000);
    (function waitReplay() {
      var R = window.AvalonReplay;
      if (R && typeof R.tryFollow === 'function') {
        toast('正在找同桌的局…', 'info');
        try {
          R.tryFollow(function (r, extra) { answer(r, extra); });
        } catch (e) { answer('err'); }
        return;
      }
      if (waited < 2000) { waited += 200; setTimeout(waitReplay, 200); return; }
      answer('noreplay');
    })();
    return;
  }
  showPage('game');
}

/* ==================== SETUP RENDER ==================== */

function renderSetup() {
  var h = '';
  for (var i = 6; i <= 10; i++) {
    h += '<div class="count-btn' + (state.playerCount === i ? ' selected' : '') + '" onclick="setPlayerCount(' + i + ')">' + i + '</div>';
  }
  $('count-grid').innerHTML = h;

  h = '';
  for (var i = 0; i < state.playerCount; i++) {
    var curName = state.playerNames[i];

    // Collect names already taken by other players
    var takenNames = {};
    for (var k = 0; k < state.playerCount; k++) {
      if (k === i) continue;
      takenNames[state.playerNames[k]] = true;
    }

    h += '<div class="player-setup-row">';
    h += '<span class="idx">' + (i + 1) + '号</span>';
    h += '<select onchange="setPlayerName(' + i + ',this.value)">';
    var sortedPool = getSortedNamePool();
    var availNames = [];
    for (var j = 0; j < sortedPool.length; j++) {
      var nm = sortedPool[j];
      if (takenNames[nm]) continue;
      availNames.push(nm);
    }
    /* v213：默认显示名池第一个，不再把占位名「玩家N」追加到末尾导致下拉显示最后一个；
       占位名/空名一律回落到首个可用名，自定义名（不在名池中）仍置顶并选中。*/
    var isPlaceholder = !curName || /^玩家\d+$/.test(curName);
    var customName = (curName && !isPlaceholder && availNames.indexOf(curName) === -1) ? curName : '';
    var selName = customName || ((curName && availNames.indexOf(curName) !== -1) ? curName : (availNames[0] || curName || ('玩家' + (i + 1))));
    if (state.playerNames[i] !== selName) state.playerNames[i] = selName;
    if (customName) h += '<option value="' + customName + '" selected>' + customName + '</option>';
    for (var j2 = 0; j2 < availNames.length; j2++) {
      var nm2 = availNames[j2];
      if (nm2 === customName) continue;
      h += '<option value="' + nm2 + '"' + (nm2 === selName ? ' selected' : '') + '>' + nm2 + '</option>';
    }
    if (!customName && availNames.indexOf(selName) === -1) {
      h += '<option value="' + selName + '" selected>' + selName + '</option>';
    }
    h += '</select>';
    h += '<button class="btn small swap-seat-btn" id="swap-seat-' + i + '" onclick="toggleSwapSeat(' + i + ')" title="换座">⇄</button>';
    h += '</div>';
  }
  $('player-names').innerHTML = h;

  h = '<div class="role-horizontal">';
  h += '<div class="good-section">';
  h += '<span class="faction-label good">好人方</span>';
  h += '<div class="role-group">';
  for (var i = 0; i < GOOD_ROLES.length; i++) {
    var r = GOOD_ROLES[i];
    var checked = state.activeRoles.indexOf(r) !== -1;
    h += '<label class="' + (checked ? 'checked' : '') + '" onclick="toggleRole(\'' + r + '\')">' + r + '</label>';
  }
  h += '</div></div>';
  h += '<div class="evil-section">';
  h += '<span class="faction-label evil">反方</span>';
  h += '<div class="role-group">';
  for (var i = 0; i < EVIL_ROLES.length; i++) {
    var r = EVIL_ROLES[i];
    var checked = state.activeRoles.indexOf(r) !== -1;
    h += '<label class="' + (checked ? 'checked' : '') + '" onclick="toggleRole(\'' + r + '\')">' + r + '</label>';
  }
  h += '</div></div>';
  h += '<div class="neutral-section">';
  h += '<span class="faction-label neutral">中立方</span>';
  h += '<div class="role-group">';
  for (var i = 0; i < NEUTRAL_ROLES.length; i++) {
    var r = NEUTRAL_ROLES[i];
    var checked = state.activeRoles.indexOf(r) !== -1;
    h += '<label class="' + (checked ? 'checked' : '') + '" onclick="toggleRole(\'' + r + '\')">' + r + '</label>';
  }
  h += '</div></div></div>';
  $('role-checkbox-grid').innerHTML = h;

  var mc = MISSION_COUNTS[state.playerCount];
  $('mission-info').textContent = mc ? mc.join('-') : '请先选择人数';
  // Sync lady toggle button UI
  var ladyRow = document.getElementById('lady-check-row');
  if (ladyRow) {
    if (state.ladyOfLakeEnabled) { ladyRow.classList.add('checked'); }
    else { ladyRow.classList.remove('checked'); }
  }
  var excaliburRow = document.getElementById('excalibur-row');
  if (excaliburRow) {
    if (state.excaliburEnabled) { excaliburRow.classList.add('checked'); }
    else { excaliburRow.classList.remove('checked'); }
  }
  // 已经是长格式
  var vi = document.getElementById('version-info');
  if (vi) vi.textContent = '版本: ' + SW_VERSION;
}

function setPlayerCount(n) {
  var oldNames = state.playerNames;
  var oldSelf = state.selfIndex;
  state.playerCount = n;
  state.activeRoles = defaultRoleSetFor(n);          // v198：切人数即套用该人数的默认角色
  state.ladyOfLakeEnabled = defaultLadyFor(n);        // v198：7 人无湖女，其余开启
  state.excaliburEnabled = defaultExcaliburFor(n);    // v198：8/10 人有圣剑
  state.playerNames = [];
  for (var i = 0; i < n; i++) {
    state.playerNames[i] = (oldNames[i] && oldNames[i].indexOf('玩家') !== 0) ? oldNames[i] : ('玩家' + (i + 1));
  }
  state.selfIndex = oldSelf < n ? oldSelf : -1;
  _swapSeatFirst = null;
  state.tendencies = {};
  state.consecutiveRejects = {};
  state.roundTendencies = [];
  for (var i = 0; i < n; i++) {
    if (!(i in state.tendencies)) state.tendencies[i] = 50;
    state.consecutiveRejects[i] = 0;
  }
  state.missions = [];
  state.currentRound = 0;
  state.winner = null;
  renderSetup();
}

function setPlayerName(idx, name) {
  state.playerNames[idx] = name;
  renderSetup();
}

function toggleRole(role) {
  var pos = state.activeRoles.indexOf(role);
  if (pos !== -1) {
    state.activeRoles.splice(pos, 1);

  } else {
    state.activeRoles.push(role);
  }
  renderSetup();
}

function _addNameCore(name) {
  if (!name) { toast('请输入名字', 'warn'); return false; }
  if (namePool.indexOf(name) !== -1) { toast('名字已存在', 'warn'); return false; }
  namePool.push(name);
  saveNamePool();
  // Sync to Supabase
  var sb = getSupabase();
  if (sb) {
    sb.from('key_value').upsert({ key: 'name_pool', value: namePool, updated_at: new Date().toISOString() }).then(function(res) {
      if (res.error) console.warn('[Supabase] add name_pool failed:', res.error);
    });
  }
  renderSetup();
  renderNamePoolList();
  toast('已添加「' + name + '」');
  return true;
}

var _swapSeatFirst = null;
var _endSwapRoleFirst = null;

function toggleSwapSeat(idx) {
  if (_swapSeatFirst === null) {
    _swapSeatFirst = idx;
    var btn = document.getElementById('swap-seat-' + idx);
    if (btn) { btn.classList.add('swapping'); btn.textContent = '⇄'; }
    toast('已选中 ' + (idx + 1) + ' 号，再点另一位的换座按钮完成互换');
  } else if (_swapSeatFirst === idx) {
    _swapSeatFirst = null;
    var btn = document.getElementById('swap-seat-' + idx);
    if (btn) { btn.classList.remove('swapping'); btn.textContent = '⇄'; }
  toast('已取消换座选择');
  } else {
    var a = _swapSeatFirst;
    var b = idx;
    // Swap names
    var tmp = state.playerNames[a];
    state.playerNames[a] = state.playerNames[b];
    state.playerNames[b] = tmp;
    _swapSeatFirst = null;
    renderSetup();
    toast((a + 1) + ' 号与 ' + (b + 1) + ' 号已互换');
  }
}

function statsAddName() {
  var input = document.getElementById('stats-add-name-input');
  if (!input) return;
  var name = input.value.trim();
  if (_addNameCore(name)) input.value = '';
}

function deleteNameFromPool(name) {
  var idx = namePool.indexOf(name);
  if (idx === -1) return;
  namePool.splice(idx, 1);
  saveNamePool();
  // Sync to Supabase
  var sb = getSupabase();
  if (sb) {
    sb.from('key_value').upsert({ key: 'name_pool', value: namePool, updated_at: new Date().toISOString() }).then(function(res) {
      if (res.error) console.warn('[Supabase] delete name_pool failed:', res.error);
    });
  }
  // Update player names that reference the deleted name
  for (var i = 0; i < state.playerCount; i++) {
    if (state.playerNames[i] === name) {
      state.playerNames[i] = '玩家' + (i + 1);
    }
  }
  renderSetup();
  renderNamePoolList();
  toast('已添加「' + name + '」');
}

function editNameInPool(oldName) {
  var newName = prompt('修改玩家姓名「' + oldName + '」：', oldName);
  if (!newName || !newName.trim() || newName.trim() === oldName) return;
  newName = newName.trim();
  if (newName.length > 10) { toast('名字不能超过10个字符', 'warn'); return; }
  if (namePool.indexOf(newName) !== -1) { toast('名字已存在', 'warn'); return; }
  var idx = namePool.indexOf(oldName);
  if (idx !== -1) {
    namePool[idx] = newName;
  } else {
    namePool.push(newName);
  }
  saveNamePool();
  // Sync to Supabase
  var sb = getSupabase();
  if (sb) {
    sb.from('key_value').upsert({ key: 'name_pool', value: namePool, updated_at: new Date().toISOString() }).then(function(res) {
      if (res.error) console.warn('[Supabase] edit name_pool failed:', res.error);
    });
  }
  // Update player names that reference the old name
  for (var i = 0; i < state.playerCount; i++) {
    if (state.playerNames[i] === oldName) {
      state.playerNames[i] = newName;
    }
  }
  renderSetup();
  renderNamePoolList();
  toast('已修改「' + oldName + '」→「' + newName + '」');
}

function renderNamePoolList() {
  var el = $('name-pool-list');
  if (!el) return;
  if (namePool.length === 0) {
    el.innerHTML = '<p style="color:var(--text-dim);text-align:center;padding:10px;font-size:13px">暂无玩家姓名</p>';
    return;
  }
  var h = '';
  for (var i = 0; i < namePool.length; i++) {
    var nm = namePool[i];
    h += '<div class="name-pool-item">';
    h += '<span class="np-name">' + nm + '</span>';
    h += '<button class="btn small np-edit-btn" onclick="editNameInPool(\'' + nm.replace(/'/g, "\\'") + '\')" title="修改">&#9998; 编辑</button>';
    h += '<button class="btn small danger np-del-btn" onclick="deleteNameFromPool(\'' + nm.replace(/'/g, "\\'") + '\')" title="删除">&times; 删除</button>';
    h += '</div>';
  }
  el.innerHTML = h;
}

function showNamePoolModal() {
  renderNamePoolList();
  var overlay = document.getElementById('name-pool-modal-overlay');
  if (overlay) overlay.classList.add('active');
}
function closeNamePoolModal(event) {
  if (event && event.target !== document.getElementById('name-pool-modal-overlay')) return;
  var overlay = document.getElementById('name-pool-modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

function toggleLadyOfLake() {
  state.ladyOfLakeEnabled = !state.ladyOfLakeEnabled;
  var row = document.getElementById('lady-check-row');
  if (state.ladyOfLakeEnabled) { row.classList.add('checked'); }
  else { row.classList.remove('checked'); }
}

function toggleExcalibur() {
  state.excaliburEnabled = !state.excaliburEnabled;
  if (!state.excaliburHistory) state.excaliburHistory = [];
  renderSetup();
}

function setTimerMode(mode) {
  state.timerMode = mode;
  var allOptRow = document.getElementById('timer-all-options');
  var perOptRow = document.getElementById('timer-per-options');
  if (allOptRow) allOptRow.style.display = (mode === 'all') ? 'flex' : 'none';
  if (perOptRow) perOptRow.style.display = (mode === 'per') ? 'flex' : 'none';
  ['off','all','per'].forEach(function(m) {
    var btn = document.getElementById('timer-mode-' + m);
    if (btn) btn.className = 'timer-mode-btn' + (m === mode ? ' selected' : '');
  });
  if (mode === 'all') setAllTimerSeconds(300);
  if (mode === 'per') setTimerSeconds(60);
}

function setTimerSecondsInput() {
  var input = document.getElementById('timer-seconds-input');
  if (!input) return;
  var val = parseInt(input.value);
  if (isNaN(val) || val < 10) { val = 10; input.value = 10; }
  if (val > 300) { val = 300; input.value = 300; }
  state.timerSeconds = val;
  [45,60,75,90].forEach(function(s) {
    var btn = document.getElementById('timer-per-opt-' + s);
    if (btn) btn.className = 'timer-opt-btn';
  });
}

function setTimerSeconds(sec) {
  state.timerSeconds = sec;
  var input = document.getElementById('timer-seconds-input');
  if (input) input.value = sec;
  [45,60,75,90].forEach(function(s) {
    var btn = document.getElementById('timer-per-opt-' + s);
    if (btn) btn.className = 'timer-opt-btn' + (s === sec ? ' selected' : '');
  });
}

function setAllTimerSeconds(sec) {
  state.timerSeconds = sec;
  [180,240,300].forEach(function(s) {
    var btn = document.getElementById('timer-all-opt-' + s);
    if (btn) btn.className = 'timer-opt-btn' + (s === sec ? ' selected' : '');
  });
}
/* ==================== GAME START ==================== */
function startGame() {
  ensureAudioContext();
  // v175：在用户点击手势链内解锁语音合成（iOS 首次播报必须由手势触发）
  try { nvUnlockSpeech(); } catch (e) {}
  if (!MISSION_COUNTS[state.playerCount]) { toast('请选择玩家人数', 'warn'); return; }
  if (state.activeRoles.length === 0) { toast('请至少选择一个本局角色', 'warn'); return; }
  /* 以「阿弟」姓名启发式定位本机座位 */
  for (var i = 0; i < state.playerCount; i++) {
    if (state.playerNames[i] === '阿弟') { state.selfIndex = i; break; }
  }
  // 防御：保证玩家名数组长度=人数
  state.playerNames = (state.playerNames || []).slice(0, state.playerCount);
  for (var pn = 0; pn < state.playerCount; pn++) {
    if (!state.playerNames[pn]) state.playerNames[pn] = '玩家' + (pn + 1);
  }
  // v337：同桌已经有局在打 → 先问「新开一局 / 加入只读」，别闷头又开一桌
  if (window.AvalonReplay && typeof window.AvalonReplay.choose === 'function') {
    askNewOrJoin(doStartGame);
    return;
  }
  doStartGame();
}

/* v337：本机缓存里有正在进行的局就立刻问（0 延迟）；缓存没有就快速探一次看板，
   1.6 秒内没结果就直接开局，不让人干等。 */
function askNewOrJoin(onNew) {
  var R = window.AvalonReplay;
  var settled = false;
  function go() { if (settled) return; settled = true; try { onNew(); } catch (e) {} }
  var cached = [];
  try { cached = R.cached ? (R.cached() || []) : []; } catch (e) { cached = []; }
  if (cached.length) {
    settled = true;
    R.choose(cached, { onNew: function () { try { onNew(); } catch (e) {} }, newLabel: '新开一局（我自己当主持）' });
    return;
  }
  var tm = setTimeout(go, 1600);
  try {
    R._fresh(function (list) {
      if (settled) return;
      clearTimeout(tm);
      if (list && list.length) {
        settled = true;
        R.choose(list, { onNew: function () { try { onNew(); } catch (e) {} }, newLabel: '新开一局（我自己当主持）' });
        return;
      }
      go();
    });
  } catch (e) { go(); }
}

function doStartGame() {
  // 设置版本号
  state.playerNames = (state.playerNames || []).slice(0, state.playerCount);
  for (var pn = 0; pn < state.playerCount; pn++) {
    if (!state.playerNames[pn]) state.playerNames[pn] = '玩家' + (pn + 1);
  }
  state.missions = MISSION_COUNTS[state.playerCount].map(function(size, i) {
    return { round: i, size: size, leader: null, team: [], votes: {}, result: null, failCount: 0, shieldedFails: 0, exCanceled: 0, exCanceledTarget: null, failVoters: [], launchFailures: 0, launchAttempts: [] };
  });
  state.currentRound = 0;
  state.winner = null;
  state._firstLeaderPicked = false;
  state._lastLeaderIdx = -1;
  state.assassinTarget = null;
  state.assassinFromMission = false;
  state.assassinMode = false;
  state.gameStartTime = _bjTimestamp();          // v288：仅作兜底，真正起点在首轮组队页打点
  state._gameStartStamped = false;              // v288：排除发牌/认人播报/等人的时间
  state.dailyGameNo = 0;         // v289：字段保留为 0，仅兼容旧记录读取，不再参与任何计数或展示
  state._autoLeaderPick = false; // v252：渲染阶段自动接任队长（不建撤销快照）
  state._ladyPickSel = -1;       // v252：湖中女神当前选中项（仅用于高亮）
  state._ladyRoundSel = null;    // v252：湖中女神手选记入回合（0-based，null=按规则推断）
state._evSelScope = null;      // v252：手选回合所属面板作用域，换面板自动回默认
  state._ladyHolderTarget = null;// v252：持剑者弹窗内联湖女验人的已选目标（改选回合时回显）
  state._assassinPickTarget = null;
  state._assassinAfterRound = null;
  state.lancelotFlipped = false;
  state.lancelotFlipCount = 0;
  state.lancelotRoundFlips = [false, false, false, false, false];
  state.lancelotFlipRounds = [];   // 逐回合挡刀事件（多轮反转各自归位）
  state.lancelotDrawRounds = [];   // v253-本地：抽过阵营转换牌的回合（含抽到无变化），保证「抽过牌」必留痕
  state.lancelotDrawResults = [false]; // index 0 = round 0, no draw before game starts
  // v289：不再开局自增「今日第几局」，局次改由历史记录推算（见 liveTodayGameText）
  state._autoLeaderPick = false;
  state._ladyPickSel = -1;
  var hasLancelot = state.activeRoles.indexOf('兰斯洛特(蓝)') !== -1 || state.activeRoles.indexOf('兰斯洛特(红)') !== -1;
  state.lancelotDeck = hasLancelot ? shuffleLancelotDeck() : null;
  state.autoRoles = null;
  state.ladyLakeChecks = [];
  state.ladyCheckHistory = [];
  state.ladyLakeHolder = -1;
  state._undoStack = [];
  state._ladyCheckTriggeredThisRound = false;
  _swapSeatFirst = null;
  state.roundTendencies = [];
  state.identityMarks = [];
  state.playerPredictions = {};
  state.speakerOrder = [];
  state.currentSpeakerIdx = -1;
  state.speakTimes = {};
  state._teamConfirmedPending = false;
  /* v289：顺序轮流发言状态复位 */
  state.speechDir = null;
  state._leaderAdjust = false;
  state._speechFinishedOrder = null;
  state._excaliburPreConfirm = false;
  // v181：开局进入「选择队长」页，不自动掷色子；未确认前一概不写 leader
  NV_PROMPT = 'choose';
  NV_ASKED = false;
  NV_PENDING_ENTER = false;
  state._nvDecided = false;   // v183：是否已决定开局播报（播完 / 跳过 / 关闭面板后置 true）
  ldrResetPick();
  state.playerRoles = state.playerRoles || [];
  // v211：开局快照本局时长，游戏内调整仅在局内生效
  state._roundTimerSeconds = state.timerSeconds;
  state._timerUserPaused = false;
  state._modalPausedTimer = false;
  stopTimer();
  for (var i = 0; i < state.playerCount; i++) {
    state.tendencies[i] = 50;
    state.consecutiveRejects[i] = 0;
  }
  state.roundTendencies = [];
  saveLastGame();
  showPage('game');
  var msg = '游戏开始！共 ' + state.playerCount + ' 名玩家，5 轮任务';
  toast(msg);
  // v202：开局即按本局实际台词后台预下载当前音色缺的音频（并发 3、按播放顺序、首句最优先，全程不 await）
  try { nvPreloadGameAudio(); } catch (e) { console.warn('v202 preload failed', e); }
  // v178：开局流程 —— 先摇骰子随机选出第一轮队长，停在队长页由用户选择「开始语音播报」或「跳过播报」
  try { startNightOpeningSequence(); } catch (e) { console.warn('夜间播报启动失败', e); }
}

/* ==================== GAME RENDER ==================== */

function renderLancelotFlipTracker() {
  var el = $('lancelot-flip-tracker');
  if (!el) return;
  var hasLancelot = state.activeRoles.indexOf('兰斯洛特(蓝)') !== -1 || state.activeRoles.indexOf('兰斯洛特(红)') !== -1;
  if (!hasLancelot) { el.style.display = 'none'; return; }
  el.style.display = 'flex';
  var flipSVG = '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18A7 7 0 0 1 17 6"/><polyline points="16 2 18 6 14 6"/><path d="M17 6A7 7 0 0 1 7 18"/><polyline points="8 22 6 18 10 18"/></svg>';
  var flipImg = '<img src="images/兰斯洛特转移.png?v=3" style="width:100%;height:100%;object-fit:cover;border-radius:50%">';
  var remaining = state.lancelotDeck ? state.lancelotDeck.length : 0;

  var h = '<div class="lancelot-flip-row">';
  for (var i = 0; i < 5; i++) {
    var cls = 'lancelot-flip-dot';
    var inner = flipSVG;
    var drawInfo = '';

    // Draw result sub-label
    if (i === 0) {
      cls += ' blank';
      drawInfo = '<div class="lancelot-draw-label" style="color:var(--text-dim);font-size:10px">待抽</div>';
    } else if (i < state.lancelotDrawResults.length && state.lancelotDrawResults[i] !== null && state.lancelotDrawResults[i] !== undefined) {
      var drew = state.lancelotDrawResults[i];
      if (drew) {
        drawInfo = '<div class="lancelot-draw-label flip-label"><img src="images/兰斯洛特转移.png?v=3" style="width:16px;height:16px;border-radius:50%;vertical-align:middle"> 反转</div>';
      } else {
        drawInfo = '<div class="lancelot-draw-label blank-label">&#9711; 未反转</div>';
      }
    } else if (i > state.currentRound) {
      cls += ' future';
      drawInfo = '<div class="lancelot-draw-label" style="color:var(--text-dim);font-size:10px">待抽</div>';
    } else {
      // Round happened but draw result not recorded (unlikely)
      drawInfo = '<div class="lancelot-draw-label" style="color:var(--orange);font-size:10px">?</div>';
    }

    // Flip dot styling
    if (i > 0 && i <= state.currentRound && state.lancelotRoundFlips[i]) {
      cls += ' flipped'; inner = flipImg;
    } else if (i > 0 && i <= state.currentRound && !(state.lancelotDrawResults[i] !== undefined && state.lancelotDrawResults[i] !== null)) {
      cls += ' future';
    } else if (i > state.currentRound) {
      cls += ' future';
    } else if (i > 0 && i <= state.currentRound) {
      cls += ' no-flip';
    }

    h += '<div class="lancelot-flip-col"><div class="' + cls + '">' + inner + '</div>' + drawInfo + '</div>';
  }
  h += '</div>';

  // Remaining deck counter
  if (state.lancelotDeck && state.lancelotDeck.length > 0) {
    h += '<div class="lancelot-deck-counter" title="剩余牌堆"><span class="deck-icon">&#127136;</span><span class="deck-num">' + remaining + '</span></div>';
  } else if (state.lancelotDeck) {
    h += '<div class="lancelot-deck-counter empty" title="牌堆已耗尽"><span class="deck-icon">&#127136;</span><span class="deck-num">0</span></div>';
  }

  el.innerHTML = h;
}

function renderGame() {
  renderRoundTracker();
  renderDailyGameInfo();          // v292：对局界面「今日第N局」
  renderLancelotFlipTracker();
  renderStepPanel();
  renderLadyLakeResults();
  renderLadyLakeHolderInfo();
  renderExcaliburHolderInfo();    // v252：王者之剑持剑者
  renderExcaliburUseCard();      // v314：侧栏用剑记录（没有王者之剑就整块藏起来）
  renderLadyLakeEntry();
  renderTimerDisplay();
  renderAssassinButton();
  renderUndoButton();
  renderScreenshotButton();
  $('launch-fail-area').innerHTML = '';
  /* v247：游戏页常驻「复盘回放」「票型看板」已移除（改为点击顶部回合数字查看该回合详情），
     故此处不再调用 renderReviewEntry() / nvRenderVoteBoard()。 */
}

/* ==================== ASSASSIN MODE (in-game) ==================== */
function renderAssassinButton() {
  var existing = document.getElementById('assassin-float-btn');
  if (state.winner) {
    if (existing) existing.remove();
    return;
  }
  if (!existing) {
    var btn = document.createElement('button');
    btn.id = 'assassin-float-btn';
    btn.className = 'assassin-float-btn';
    btn.textContent = '拍刀';
    btn.title = '反方拍刀：选择一名玩家作为梅林';
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      enterAssassinMode();
    });
    var gamePage = document.getElementById('page-game');
    if (gamePage) gamePage.appendChild(btn);
  }
}

/* ==================== UNDO SYSTEM ==================== */

// Replacer for JSON serialization: exclude timer interval references (non-serializable)
function _undoReplacer(key, val) {
  if (key === '_assassinTimerInterval' || key === 'timerInterval' ||
      key === '_assassinTimerRemaining' || key === '_assassinTimerEnd' ||
      key === '_undoStack' || key === '_timerEnd') return undefined;
  // v252：渲染期临时标记不进快照，避免撤销后重复自动接任队长
  if (key === '_autoLeaderPick' || key === '_ladyPickSel') return undefined;
  // v252：事件回合手选与面板临时态不进撤销快照，避免撤销后残留旧选择
  if (key === '_ladyRoundSel' || key === '_ladyHolderTarget' || key === '_evSelScope') return undefined;
  return val;
}

function saveUndo() {
  var snap = JSON.parse(JSON.stringify(state, _undoReplacer));
  state._undoStack.push(snap);
  if (state._undoStack.length > 60) state._undoStack.shift();
  renderUndoButton();
}

function performUndo() {
  if (state._undoStack.length === 0) { toast('没有可撤销的操作', 'warn'); return; }
  if (state.winner) { toast('游戏已结束，无法撤销', 'warn'); return; }
  var snap = state._undoStack.pop();
  // Deep restore: copy each key from snapshot
  var keys = Object.keys(snap);
  for (var i = 0; i < keys.length; i++) {
    state[keys[i]] = snap[keys[i]];
  }
  // 必须在清除 state.timerInterval 之前停止正在运行的计时器，否则 stopTimer 看到 null 会跳过 clearInterval
  stopTimer();
  // Fix non-serializable fields
  state._assassinTimerInterval = null;
  state._assassinTimerEnd = 0;
  state._timerEnd = 0;
  state.timerInterval = null;
  state.timerRemaining = 0;
  state.assassinMode = false;
  state._assassinPickTarget = null;
  // Exit any assassin overlay
  var ao = document.getElementById('assassin-overlay');
  if (ao) ao.remove();
  // 取消 AudioContext 中已调度的所有音频（撤销计时时播放的提示音等）
  if (window._audioCtx) {
    try { window._audioCtx.close(); } catch(_) {}
    window._audioCtx = null;
  }
  // 清除计时结束后调度的 speakEnd / transitionToVotes 回调，防止撤销后重启计时
  clearTimeout(window._undoSpeakEndTimeout);
  clearTimeout(window._undoTransitionTimeout);
  // v185：组队阶段撤销 -> 回到「队长已确认 + 播报双按钮」停留界面（不自动重播）
  var backToLeaderStage = false;
  try { backToLeaderStage = restoreLeaderConfirmedStageAfterUndo(); } catch (_) {}
  // v252：撤销时关闭残留临时弹窗（如兰斯洛特抽卡结果），避免旧弹窗压住已回退的状态
  try {
    if (document.getElementById('dynamic-modal-overlay')) {
      closeModal();
      state._modalPausedTimer = false;
    }
  } catch (_) {}
  renderGame();
  renderUndoButton();
  renderTimerDisplay();
  toast(backToLeaderStage ? '已撤销，回到队长确认页（可重选队长或开始播报）' : '已撤销', 'info');
}

/* v185：撤销后若处于首轮、队长已确定且队伍为空，则还原为队长已确认的停留界面
   条件：第一轮 / leader 已写入 / team 为空 / 无投票 / 无结果 / 未进入发言确认
   还原后：队长保持已确认、可点「重选」、可点「开始语音播报」或「跳过播报」，但不自动播放语音 */
function restoreLeaderConfirmedStageAfterUndo() {
  if (!state.missions || !state.missions.length) return false;
  if (state.currentRound !== 0) return false;
  var m = state.missions[0];
  if (!m || m.leader === null || m.leader === undefined) return false;
  if (m.team && m.team.length > 0) return false;
  if (m.result) return false;
  if (m.votes && Object.keys(m.votes || {}).length > 0) return false;
  if (state._teamConfirmedPending) return false;
  NV_PROMPT = 'confirmed';     // 播报卡片可按「开始语音播报」
  NV_ASKED = true;             // 已询问过，不重复弹出
  NV_PENDING_ENTER = false;    // 明确不自动重播、不自动跳组队页
  state._nvDecided = false;    // 播报尚未决定 -> 命中停留界面分支
  return true;
}

function renderUndoButton() {
  var existing = document.getElementById('undo-float-btn');
  if (state.winner) {
    if (existing) existing.style.display = 'none';
    return;
  }
  if (!existing) {
    var btn = document.createElement('button');
    btn.id = 'undo-float-btn';
    btn.className = 'undo-float-btn';
    btn.textContent = '撤销';
    btn.title = '撤销上一步操作，回到上一个状态';
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      performUndo();
    });
    var gamePage = document.getElementById('page-game');
    if (gamePage) gamePage.appendChild(btn);
  }
  var btn2 = document.getElementById('undo-float-btn');
  if (btn2) btn2.style.display = state._undoStack.length > 0 ? '' : 'none';
}

/* ==================== SCREENSHOT BUTTON (LIVE) ==================== */
function renderScreenshotButton() {
  var existing = document.getElementById('screenshot-float-btn');
  if (state.winner) {
    if (existing) existing.remove();
    return;
  }
  if (!state.missions || !state.missions.length) return;
  if (!existing) {
    var btn = document.createElement('button');
    btn.id = 'screenshot-float-btn';
    btn.className = 'screenshot-float-btn';
    btn.textContent = '截图';
    btn.title = '生成当前进度截图，可直接分享到微信';
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      generateLiveScreenshot();
    });
    var undoBtn = document.getElementById('undo-float-btn');
    if (undoBtn && undoBtn.parentNode) {
      undoBtn.parentNode.insertBefore(btn, undoBtn.nextSibling);
    } else {
      var gamePage = document.getElementById('page-game');
      if (gamePage) gamePage.appendChild(btn);
    }
  }
}

// v211：游戏进行中截图渲染（可传入最大缩放，最终缩放按内容高度动态收敛到安全像素上限）
function _dataURLToBlob(dataURL) {
  try {
    var parts = dataURL.split(',');
    if (parts.length !== 2) return null;
    var mime = (parts[0].match(/:(.*?);/) || [])[1] || 'image/png';
    var bstr = atob(parts[1]);
    var len = bstr.length;
    var u8 = new Uint8Array(len);
    for (var i = 0; i < len; i++) u8[i] = bstr.charCodeAt(i);
    return new Blob([u8], { type: mime });
  } catch (e) { return null; }
}

// 按内容实际高度动态计算缩放比（逻辑宽度仍为 750，保证排版与清晰度一致）
function calcScreenshotScale(maxScale, logicalW, logicalH) {
  var scale = (maxScale && maxScale > 0) ? maxScale : 6;
  var lw = Math.max(1, logicalW || 1);
  var lh = Math.max(1, logicalH || 1);
  var areaLimit = Math.sqrt(SCREENSHOT_MAX_PIXELS / (lw * lh));
  if (scale > areaLimit) scale = areaLimit;
  var sideLimit = SCREENSHOT_MAX_SIDE / Math.max(lw, lh);
  if (scale > sideLimit) scale = sideLimit;
  scale = Math.floor(scale * 100) / 100;
  // 极端长内容下允许降到 0.1 倍，保证单边不超 4096 且面积不超上限
  if (scale < 0.1) scale = 0.1;
  return scale;
}

// v211：统一截图重试包装——首次失败（toBlob 返回 null 或抛错）自动降低缩放再试一次，仍失败才提示
function runScreenshotWithRetry(renderFn, onEnd) {
  var maxScale = 6;
  var attempt = 0;
  var MAX_ATTEMPT = 3;   /* v284：失败降缩放重试 3 次（3 → 2.4 → 1.92，每次降 20%，不再腰斩）*/
  function end() { if (typeof onEnd === 'function') { try { onEnd(); } catch (e) {} } }
  function next() {
    attempt++;
    renderFn(maxScale, function(blob, canvas, scale, err, fileName) {
      if (blob) {
        screenshotPreview(blob, fileName);
        end();
        return;
      }
      if (attempt < MAX_ATTEMPT) {
        var nextScale = Math.max(0.5, Math.round((scale || maxScale) * 0.8 * 100) / 100);
        console.warn('[Screenshot] 生成失败，降低缩放重试：' + maxScale + ' → ' + nextScale);
        maxScale = nextScale;
        setTimeout(next, 30);
        return;
      }
      console.error('[Screenshot] 截图最终失败 err=', err);
      toast('截图失败：' + ((err && err.message) ? err.message : '画布生成异常，请重试'), 'error');
      end();
    });
  }
  next();
}

// v213：游戏进行中截图入口（浮动「截图」按钮）——增加防重入与生成中反馈
var _shotBusy = false;
function generateLiveScreenshot() {
  if (_shotBusy) return;
  _shotBusy = true;
  var btn = document.getElementById('screenshot-float-btn');
  var oldTxt = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = '生成中…'; }
  toast('正在生成截图…');
  function finish() {
    _shotBusy = false;
    if (btn) { btn.disabled = false; btn.textContent = oldTxt || '截图'; }
  }
  runScreenshotWithRetry(_renderLiveScreenshot, finish);
}

function enterAssassinMode() {
  state.assassinMode = true;
  state._assassinPickTarget = null;
  var overlay = document.createElement('div');
  overlay.id = 'assassin-overlay';
  overlay.className = 'assassin-overlay active';
  var h = '<div class="assassin-modal">';
  h += '<h2 style="text-align:center;margin:0 0 4px">反方拍刀</h2>';
  h += '<div id="assassin-countdown-display"></div>';
  h += '<p style="text-align:center;color:var(--text-dim);font-size:13px;margin:0 0 16px">选择一名玩家作为梅林</p>';
  h += '<div class="assassin-player-grid">';
  for (var i = 0; i < state.playerCount; i++) {
    h += '<button class="assassin-player-btn" onclick="pickAssassinTarget(' + i + ')">' + playerLabel(i) + '</button>';
  }
  h += '</div>';
  h += '<div class="assassin-actions">';
  h += '<button class="btn primary" id="assassin-confirm-btn" disabled onclick="confirmAssassinAction()">确认拍刀</button>';
  h += '<button class="btn" onclick="exitAssassinMode()">取消</button>';
  h += '</div></div>';
  overlay.innerHTML = h;
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) exitAssassinMode();
  });
  document.body.appendChild(overlay);
  startAssassinTimer();
}

function exitAssassinMode() {
  stopAssassinTimer();
  state.assassinMode = false;
  state._assassinPickTarget = null;
  var overlay = document.getElementById('assassin-overlay');
  if (overlay) overlay.remove();
}

function pickAssassinTarget(idx) {
  state._assassinPickTarget = idx;
  var btns = document.querySelectorAll('#assassin-overlay .assassin-player-btn');
  btns.forEach(function(b, i) {
    b.className = 'assassin-player-btn' + (i === idx ? ' selected' : '');
  });
  var confirmBtn = document.getElementById('assassin-confirm-btn');
  if (confirmBtn) confirmBtn.disabled = false;
}

function confirmAssassinAction() {
  saveUndo();
  stopAssassinTimer();
  if (state._assassinPickTarget === null) return;
  var targetIdx = state._assassinPickTarget;
  var targetName = playerLabel(targetIdx);
  exitAssassinMode();

  var h = '<h2>拍刀结果</h2>';
  h += '<p style="text-align:center;font-size:15px;margin:12px 0">拍刀目标：<strong style="color:var(--red-bright)">' + targetName + '</strong></p>';
  h += '<p style="text-align:center;font-size:14px;margin-bottom:16px">目标是否为梅林？</p>';
  h += '<div class="modal-actions" style="justify-content:center;gap:16px">';
  h += '<button class="winner-btn evil" onclick="resolveInGameAssassin(true, ' + targetIdx + ')">是梅林 → 反方胜</button>';
  h += '<button class="winner-btn good" onclick="resolveInGameAssassin(false, ' + targetIdx + ')">不是梅林 → 好人方胜</button>';
  h += '</div>';
  showModal(h);
}

function resolveInGameAssassin(isMerlin, targetIdx) {
  closeModal();
  state._assassinAfterRound = state.currentRound;
  state.assassinTarget = targetIdx;
  state.assassinFromMission = true;
  state.winner = isMerlin ? 'evil' : 'good';
  if (isMerlin) {
    state.autoRoles = state.autoRoles || {};
    state.autoRoles[targetIdx] = '梅林';
  }
  stopTimer();
  var btn = document.getElementById('assassin-float-btn');
  if (btn) btn.remove();
  toast(isMerlin ? '拍刀成功！反方获胜' : '拍刀失败！好人方获胜');
  renderGame();
}

function renderRoundTracker() {
  var mc = MISSION_COUNTS[state.playerCount];
  var h = '';
  for (var i = 0; i < 5; i++) {
    var m = state.missions[i];
    var cls = '';
    var extra = '';
    if (i === state.currentRound && !m.result) cls = 'current';
    /* v271：轮次点按「用剑之后」的最终结果着色 */
    else if (m && m.result && missionFinalSuccess(m)) { cls = 'success'; extra = '<span class="badge win">&#10003;</span>'; }
    else if (m && m.result) { cls = 'fail'; extra = '<span class="badge lose">&#10007;</span>'; }
    /* v247：点击回合数字 ≫ 打开该回合详情弹窗（原复盘回放 / 票型看板已移除） */
    h += '<div class="round-dot ' + cls + '" role="button" tabindex="0" title="第 ' + (i + 1) + ' 回合详情" onclick="openRoundModal(' + i + ')">' + mc[i] + extra + '</div>';
  }
  $('round-tracker').innerHTML = h;
}

function switchRound(i) {
  state.currentRound = i;
  renderGame();
}

/* v181：开局「选择队长」阶段页面 —— 上方选择模块，下方原播报按钮组 */
function renderLeaderPickStage(c, m, reqSize, pc) {
  var h = '';
  h += '<div class="ldr-pick-module">';
  h += '<div class="step-label" style="margin-bottom:8px">选择队长</div>';
  h += '<div class="ldr-pick-desc">掷色子随机选，或手动指定 1~' + pc + ' 号玩家。号码停住后需点「确认」才生效，确认前可重掷。</div>';
  h += '<div class="ldr-pick-btns">';
  h += '<button class="btn primary" id="ldr-dice-btn" onclick="ldrPickDice()">&#127922; 掷色子选队长</button>';
  h += '<button class="btn" id="ldr-manual-btn" onclick="ldrPickManual()">&#9995; 手动选择队长</button>';
  h += '</div>';
  h += '<div class="ldr-pick-tip">确认队长的页面上会再做开局播报（首轮需 ' + reqSize + ' 人出任务）</div>';
  h += '</div>';
  if (!NV_ASKED) h += nvPromptCardHTML();
  c.innerHTML = h;
}

/* v183：开局播报卡片（结构与样式沿用 v182，供队长选择页 / 已确认队长页 / 步骤A 复用） */
function nvPromptCardHTML() {
  var h = '';
  h += '<div style="text-align:center;padding:18px 12px;border:2px solid var(--gold);border-radius:var(--radius);background:var(--bg-card);margin:12px 0">';
  h += '<div style="font-size:17px;color:var(--gold-light);margin-bottom:6px">开局夜间身份播报</div>';
  h += '<div style="font-size:13px;color:var(--text-dim);margin-bottom:14px">请所有玩家闭上眼睛就位，点「开始语音播报」按顺序念本场身份；也可跳过播报。</div>';
  h += '<div class="ldr-pick-btns">';
  h += '<button class="btn primary" id="nv-prompt-start" onclick="nvPromptStart()">开始语音播报</button>';
  h += '<button class="btn" id="nv-prompt-skip" onclick="nvPromptSkip()">跳过播报</button>';
  h += '</div></div>';
  return h;
}

/* v183：队长已确认、还没决定播报 —— 停在队长页，播报卡片保留原位、可点击 */
function renderLeaderConfirmedStage(c, m, reqSize) {
  var h = '';
  h += '<div class="ldr-pick-module">';
  h += '<div class="step-label" style="margin-bottom:8px">选择队长</div>';
  h += '<div style="margin-bottom:8px"><span class="leader-badge">&#9812; 已选队长：' + playerLabel(m.leader) + '</span>';
  h += ' <button class="btn small warn" onclick="reSelectLeader()">重选</button></div>';
  h += '<div class="ldr-pick-tip">确认队长的页面上会再做开局播报（首轮需 ' + reqSize + ' 人出任务）</div>';
  h += '</div>';
  // v183：播报卡片始终保留为进入组队页的唯一出口，避免“已播报过又确认队长”后无路可走
  h += nvPromptCardHTML();
  c.innerHTML = h;
}

function _renderStepPanelCore() {
  var m = state.missions[state.currentRound];
  console.log('[debug-renderStep] round=' + state.currentRound + ' leader=' + (m ? m.leader : 'MISSING') + ' teamLen=' + (m && m.team ? m.team.length : '?') + ' teamPending=' + state._teamConfirmedPending + ' hasResult=' + (m && m.result ? 'yes' : 'no'));
  if (!m) return;
  // v288：对局开始时间打点 —— 首轮准备阶段（发牌 / 夜间身份播报认人 / 等人选队长）全部结束、
  //      真正进入组队的那一刻才记开始时间（state._nvDecided 为 true 表示播报已决定或已播完）。
  if (state.currentRound === 0 && !state._gameStartStamped && state._nvDecided) {
    state._gameStartStamped = true;
    state.gameStartTime = _bjTimestamp();
  }
  // 防御：若 _teamConfirmedPending 为 true 但队伍为空且非投票确认态，说明 flag 是脏数据，强制重置
  // v294：发言/调整阶段（_leaderAdjust / 已选起点 / 已生成发言顺序）不清洗，否则面板会整块消失退回组队页
  var _v294PhaseActive = !!(state._leaderAdjust || state.speechDir ||
    (state.speakerOrder && state.speakerOrder.length) || (state._speechFinishedOrder && state._speechFinishedOrder.length));
  if (state._teamConfirmedPending && m.team && m.team.length === 0 &&
      Object.keys(m.votes || {}).length === 0 && !_v294PhaseActive) {
    console.warn('[fix] _teamConfirmedPending stale, resetting');
    state._teamConfirmedPending = false;
  }
  var c = $('step-container');
  var reqSize = m.size;
  var pc = state.playerCount;
  var h = '';

  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">';
  h += '<span class="step-label">第' + (state.currentRound + 1) + '轮 · 需要 ' + reqSize + ' 人出任务</span>';
  h += '<span style="font-size:13px;color:var(--text-dim)">' + (m.result ? (missionFinalSuccess(m) ? '已完成 ✓' : '已失败 ✕') : '进行中');
  if (m.launchFailures > 0) h += ' · 组队未通过 ' + m.launchFailures + ' 次';
  h += '</span></div>';

  if (m.result) {
    h += '<div style="text-align:center;padding:16px">';
    /* v271：结果块只按「王者之剑改完之后」的最终结果渲染，剑的过程只在下方剑行说明 */
    var _spFin = missionFinalSuccess(m);
    var _spNet = missionEffectiveFailCount(m);
    h += '<div style="font-size:52px;margin-bottom:6px">' + (_spFin ? '&#128737;' : '&#128481;') + '</div>';
    h += '<div style="font-size:17px;color:' + (_spFin ? '#99ff99' : '#ff9999') + '">';
    if (_spFin) {
      h += _spNet > 0 ? ('任务成功（含' + _spNet + '张失败票）') : '任务成功';
    } else {
      h += '任务' + missionFailLabel(m);
    }
    h += '</div>';
    if (state.winner) {
      h += '<div style="margin-top:10px;font-size:16px;font-weight:700;color:var(--gold-light)">';
      h += '游戏结束：' + (state.winner === 'good' ? '好人方获胜' : '反方获胜');
      if (state.winner === 'evil' && state.assassinTarget !== null) {
        h += '（刺杀' + playerLabel(state.assassinTarget) + '）';
      }
      h += '</div>';
      h += '<div style="margin-top:8px"><button class="btn primary" onclick="showPage(\'end\')">进入结束面板</button></div>';
    }
    h += '</div>';
    c.innerHTML = h;
    return;
  }

  var votesConfirmed = Object.keys(m.votes || {}).length > 0;

  // v181：开局选队长页 —— 上方「选择队长」模块，下方原「开始语音播报 / 跳过播报」
  if (m.leader === null && (NV_PROMPT === 'choose' || NV_PROMPT === 'confirmed') && state.currentRound === 0) {
    renderLeaderPickStage(c, m, reqSize, pc);
    return;
  }

  // v183：播报卡片始终保留为进入组队页的唯一出口，避免“已播报过又确认队长”后无路可走
  if (m.leader !== null && !state._nvDecided && state.currentRound === 0 &&
      m.team.length === 0 && !votesConfirmed && !state._teamConfirmedPending) {
    renderLeaderConfirmedStage(c, m, reqSize);
    return;
  }

  if (m.leader === null) {
    if (state._firstLeaderPicked) {
      var nextLeader = (state._lastLeaderIdx + 1) % pc;
      state._autoLeaderPick = true;   // v252：标记为渲染期自动接任
      selectLeader(nextLeader);
      return;
    }
    h += '<div style="margin-bottom:10px"><div class="step-label">步骤A：选择队长</div><div class="btn-row captain-row">';
    for (var i = 0; i < pc; i++) {
      h += '<button class="btn" onclick="selectLeader(' + i + ')">' + playerLabel(i) + '</button>';
    }
    h += '<button class="btn random-leader-btn" onclick="randomFirstLeader()" style="background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;border:none;font-weight:700">&#127922; 随机</button>';
    h += '</div></div>';
  // v183：播报卡片始终保留为进入组队页的唯一出口，避免“已播报过又确认队长”后无路可走
    if (state.currentRound === 0 && !NV_ASKED) h += nvPromptCardHTML();
    c.innerHTML = h;
    return;
  }

  var leaderName = playerLabel(m.leader);

  // v178：开局骰子选出首轮队长后停在此页，由用户选择「开始语音播报」或「跳过播报」
  if (NV_PROMPT === 'pending') {
    h += '<div style="margin-bottom:6px"><span class="leader-badge">♔ ' + leaderName + '</span>';
    h += '<span style="color:var(--text-dim);margin-left:10px">已选 ' + m.team.length + '/' + reqSize + ' 人</span></div>';
    h += '<div style="text-align:center;padding:18px 12px;border:2px solid var(--gold);border-radius:var(--radius);background:var(--bg-card);margin:12px 0">';
    h += '<div style="font-size:17px;color:var(--gold-light);margin-bottom:6px">开局夜间身份播报</div>';
  h += '<div style="font-size:13px;color:var(--text-dim);margin-bottom:14px">请所有玩家闭上眼睛就位，点「开始语音播报」按顺序念本场身份；也可跳过播报。</div>';
    h += '<div class="ldr-pick-btns">';
  h += '<button class="btn primary" id="nv-prompt-start" onclick="nvPromptStart()">开始语音播报</button>';
    h += '<button class="btn" id="nv-prompt-skip" onclick="nvPromptSkip()">跳过播报</button>';
    h += '</div></div>';
    c.innerHTML = h;
    return;
  }

  if (state._teamConfirmedPending) {
    h += '<div style="margin-bottom:6px"><span class="leader-badge">♔ ' + leaderName + '</span>';
    var pendingTeamHTML = m.team.map(function(i) {
      return '<span style="display:inline-block;padding:3px 10px;margin:2px 3px;border:2px solid var(--gold);border-radius:20px;background:rgba(201,168,76,0.1);color:var(--gold-light);font-size:13px;font-weight:600;box-shadow:0 0 6px rgba(201,168,76,0.2)">' + playerLabel(i) + '</span>';
    }).join('');
    h += '<div style="margin-top:6px">' + pendingTeamHTML + '</div></div>';
    /* v289：发言阶段 = 顺序轮流发言（起点由队长按号码选定、每人一次、队长最后），
       队长发言结束后在此处可调整上车名单，确认后直接进入投票 */
    if (state._leaderAdjust) {
      h += renderLeaderAdjustStage(m, reqSize);
    } else if (state.timerMode === 'all') {
      h += '<div style="text-align:center;padding:20px;border:2px solid var(--gold);border-radius:var(--radius);background:var(--bg-card);margin:12px 0">';
      h += '<div style="font-size:18px;color:var(--gold-light);margin-bottom:8px">发言进行中</div>';
      h += '<div style="font-size:13px;color:var(--text-dim)">队长已确认队伍，请按顺序发言。计时结束后将进入投票阶段。</div>';
      h += '</div>';
    } else {
      h += renderSpeechStagePanel(m, reqSize);
    }
    // v278：发言阶段信息记录框不再插在步骤面板里，改由 renderSpeechPhaseInfoPanel()
    //       渲染到 #speech-info-area（湖中女神下方、第N轮 进行中上方）
    // v268：取消弹窗路径，湖中女神查验信息、王者之剑反馈均在发言环节内联展示与录入

    c.innerHTML = h;
    return;
  }

  if (votesConfirmed) {
    h += '<div style="margin-bottom:6px"><span class="leader-badge">♔ ' + leaderName + '</span>';
    var teamMembersHTML = m.team.map(function(i) {
      return '<span style="display:inline-block;padding:3px 10px;margin:2px 3px;border:2px solid var(--gold);border-radius:20px;background:rgba(201,168,76,0.1);color:var(--gold-light);font-size:13px;font-weight:600;box-shadow:0 0 6px rgba(201,168,76,0.2)">' + playerLabel(i) + '</span>';
    }).join('');
    h += '<div style="margin-top:6px;display:flex;flex-wrap:wrap;align-items:center;gap:4px"><span style="color:var(--text-dim);font-size:13px">队伍：</span>' + teamMembersHTML + '</div></div>';
  } else {
    h += '<div style="margin-bottom:6px"><span class="leader-badge">♔ ' + leaderName + '</span>';
    h += ' <button class="btn small warn" onclick="reSelectLeader()">重选</button>';
    // v192：开局播报入口只在尚未决定播报的首轮组队前保留；进入第一轮后不再显示
    if (state.currentRound === 0 && m.team.length === 0 && !state._nvDecided) {
      h += ' <button class="btn small" onclick="openNightVoice(false)">&#127769; 开局播报</button>';
    }
    h += '<span style="color:var(--text-dim);margin-left:10px">已选 ' + m.team.length + '/' + reqSize + ' 人</span></div>';

    h += '<div style="margin-bottom:10px"><div class="step-label">步骤B：选择队伍成员</div>';
    h += '<div class="btn-row team-member-row" style="gap:8px;flex-wrap:wrap;justify-content:center">';
    for (var i = 0; i < pc; i++) {
      var inTeam = m.team.indexOf(i) !== -1;
      var cls = 'btn team-member-btn';
      if (inTeam) cls += ' selected team-member-highlight';
      h += '<button class="' + cls + '" onclick="toggleTeamMember(' + i + ')">';
      h += playerLabel(i) + (i === m.leader ? ' ♔' : '');
      h += '</button>';
    }
    h += '</div>';
    h += '</div>';

    /* v268：王者之剑持剑者改在组队页内直接选择（取消原合并弹窗路径），候选只列本轮队伍中除队长外的成员 */
    if (state.excaliburEnabled) {
      var _exCur = getExcaliburRecord(state.currentRound);
      var _exHolder = (_exCur && _exCur.holder != null) ? _exCur.holder : -1;
      var _holderCands = [];
      for (var hi2 = 0; hi2 < m.team.length; hi2++) {
        if (m.team[hi2] !== m.leader) _holderCands.push(m.team[hi2]);
      }
      h += '<div style="margin-bottom:10px"><div class="step-label">步骤B2：选择王者之剑持剑者 '
        + '<span style="font-size:11px;color:var(--text-dim);font-weight:400">（必须是本轮队伍中除队长外的成员）</span></div>';
      if (!_holderCands.length) {
        h += '<div style="font-size:13px;color:var(--text-dim);text-align:center;padding:6px 0">'
          + (m.team.length === 0 ? '请先选择队伍成员' : '队伍中暂无除队长外的成员，请调整队伍') + '</div>';
      } else {
        h += '<div class="btn-row" style="gap:8px;flex-wrap:wrap;justify-content:center">';
        for (var hj = 0; hj < _holderCands.length; hj++) {
          var _hp = _holderCands[hj];
          h += '<button class="btn team-holder-btn' + (_exHolder === _hp ? ' selected team-member-highlight' : '')
            + '" onclick="setTeamHolderInline(' + _hp + ')">剑 ' + playerLabel(_hp) + '</button>';
        }
        h += '</div>';
        h += '<div style="font-size:12px;color:' + (_exHolder >= 0 ? 'var(--gold-light)' : 'var(--orange)')
          + ';text-align:center;margin-top:6px">' + (_exHolder >= 0 ? '当前持剑者：' + playerLabel(_exHolder) : '尚未选择持剑者') + '</div>';
      }
      h += '</div>';
    }

    h += '<div style="text-align:center;margin-bottom:12px">';
    h += '<button class="btn primary" onclick="confirmTeam()"';
    if (m.team.length !== reqSize) h += ' disabled';
    h += '>确认队伍 (' + m.team.length + '/' + reqSize + ')</button>';
    h += '</div>';
  }

  if (votesConfirmed) {
    h += '<hr style="border-color:var(--border);margin-bottom:10px">';
    h += '<div class="step-label">步骤C：全员投票 <span style="font-size:11px;color:var(--text-dim);font-weight:400">（默认赞成；点「不同意」变红实心，再点一次取消）</span></div>';
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px">';
    for (var i = 0; i < pc; i++) {
      var v = m.votes[i];
      var onTeam = m.team.indexOf(i) !== -1;
      h += '<div class="vote-row" style="width:calc(50% - 4px)">';
      h += '<span class="voter-name">' + playerLabel(i) + '</span>';
      if (onTeam) h += '<span class="on-team">⚔队伍</span>';
      h += '<div class="vote-btns">';
      h += '<span class="vote-num">' + (i + 1) + '</span>';
      h += '<div class="vote-btn approve' + (v === 'approve' ? ' selected' : '') + '" onclick="castVote(' + i + ',\'approve\')">&#128077;</div>';
      h += '<div class="vote-btn reject' + (v === 'reject' ? ' selected' : '') + '" onclick="castVote(' + i + ',\'reject\')">&#128078;</div>';
      h += '</div></div>';
    }
    h += '</div>';
    h += '<div style="display:flex;justify-content:flex-end;padding-right:8px;margin-top:4px;gap:8px"><button class="btn small success" onclick="allApprove()">全员赞成</button><button class="btn small danger" onclick="allReject()">全员反对</button></div>';
    h += '<div style="text-align:center;margin-top:8px">';
    h += '<button class="btn primary" onclick="confirmVotes()">投票完成</button></div>';
  }

  c.innerHTML = h;
}

/* v278：步骤面板渲染后统一刷新侧栏「发言阶段信息记录」框（位置改到湖中女神下方、第N轮进行中上方） */
function renderStepPanel() {
  _renderStepPanelCore();
  renderSpeechPhaseInfoPanel();
  try { renderDailyGameInfo(); } catch (eDG) {}   // v292：局次随页内刷新同步（内部做去重，不重复写 DOM）
  try { renderExcaliburUseCard(); } catch (eEU) {} // v314：用剑记录跟着面板一起刷（指定持剑者/选目标后即时可见）
}

/* ==================== LADY OF THE LAKE ==================== */
function renderLadyLakeResults() {
  // 湖中验人记录已合并至女神系谱栏，此处仅保留容器清理
  var el = $('lady-lake-results');
  if (el) el.innerHTML = '';
}

function renderLadyLakeEntry() {
  // 湖中女神改为发言阶段记录，不再保留侧边栏手动入口
  var el = $('lady-lake-entry');
  if (!el) return;
  el.style.display = 'none';
}

function renderLadyLakeHolderInfo() {
  var el = $('lady-lake-holder-info');
  if (!el) return;
  if (!state.ladyOfLakeEnabled) { el.style.display = 'none'; return; }
  el.style.display = 'block';
  var h = '';
  // 显示验人历史
  var history = state.ladyCheckHistory || [];
  if (history.length > 0) {
    var genNum = 1;
    for (var hi = 0; hi < history.length; hi++) {
      var rec = history[hi];
      h += '<div style="font-size:14px;color:var(--text);margin-bottom:5px;line-height:1.5">';
      h += '<strong>第' + genNum + '任女神：</strong>' + (rec.holder + 1) + '号 ' + state.playerNames[rec.holder] + ' <span style="color:var(--gold-light)">→</span> 验 ' + (rec.target + 1) + '号 ' + state.playerNames[rec.target];
      h += ' <span style="font-weight:700;font-size:15px;color:' + (rec.result === 'good' ? '#99bbff' : rec.result === 'skip' ? '#999' : '#ff9999') + '">' + (rec.result === 'good' ? '好人' : rec.result === 'evil' ? '反方' : '不报') + '</span>';
      h += '</div>';
      genNum++;
    }
  }
  // 湖中验人记录已合并至女神系谱栏，此处仅保留容器清理
  if (state.ladyLakeHolder >= 0) {
    h += '<div style="font-size:13px;font-weight:700;color:var(--gold-light);margin-top:4px;border-top:1px solid var(--border);padding-top:4px">';
    h += '当前女神：' + (state.ladyLakeHolder + 1) + '号 ' + state.playerNames[state.ladyLakeHolder];
    h += '</div>';
  }
  el.innerHTML = h || '<span style="color:var(--text-dim)">湖中女神未分配</span>';
}

function showPerSpeakerModals() {
  if (state.timerMode !== 'per' || state.currentSpeakerIdx < 0) return;
  var speaker = state.speakerOrder[state.currentSpeakerIdx];
  var isLadyHolder = (speaker === state.ladyLakeHolder);
  var needLady = state.ladyOfLakeEnabled && state.currentRound >= 2 && state.ladyLakeHolder >= 0 && !hasLadyClaimThisRound() && isLadyHolder;
  if (needLady) {
    stopTimer();
    state._modalPausedTimer = true;
    showLadyCheck();
    return;
  }
}

function resumePerSpeakerTimer() {
  if (state._modalPausedTimer && state.timerMode === 'per') {
    state._modalPausedTimer = false;
    startTimer();
  }
}

function showExcaliburWithLady(round) {
  if (!state.excaliburEnabled || !state.ladyOfLakeEnabled) return;
  if (state.currentRound < 2) return;
  var m = state.missions[round];
  if (!m || !m.team || m.team.length === 0) return;
  var rec = ensureExcaliburRecord(round);
  var h = '';
  // 湖中验人记录已合并至女神系谱栏，此处仅保留容器清理
  h += '<h2>王者之剑</h2>';
  h += '<p style="font-size:13px;color:var(--text-dim);margin-bottom:10px">队长指定本轮队伍成员持剑。后续若使用，只能对队伍中除持剑者外的玩家使用。</p>';
  h += '<div style="display:flex;flex-direction:column;gap:8px">';
  for (var i = 0; i < m.team.length; i++) {
    var pi = m.team[i];
    if (pi === m.leader) continue;
    h += '<button class="' + pickBtnClass('excal', rec.holder === pi) + '" data-pick="' + pi + '" onclick="onExcaliburInCombinedModal(' + round + ',' + pi + ')">' + pickBtnLabel(playerLabel(pi), rec.holder === pi) + '</button>';
  }
  h += '</div>';
  if (rec.holder >= 0) h += '<p class="pick-chip-row" style="margin-top:10px">' + pickChip('当前持剑者：' + playerLabel(rec.holder), true) + '</p>';
  h += '<div style="text-align:center;margin-top:12px"><button class="btn" onclick="closeModal()">稍后指定</button></div>';
  // 湖中验人记录已合并至女神系谱栏，此处仅保留容器清理
  h += '<hr style="margin:16px 0;border-color:var(--border-dim)">';
  // 湖中女神（下半部分）
  h += '<h2>湖中女神验人</h2>';
  h += '<p class="sub" style="font-size:13px;color:var(--text-dim);margin-bottom:12px">选择一名其他玩家查验阵营（好人方/反方）</p>';
  h += '<div style="display:flex;flex-direction:column;gap:8px">';
  var pc = state.playerCount;
  for (var j = 0; j < pc; j++) {
    if (j === state.ladyLakeHolder && state.ladyLakeHolder >= 0) continue;
    h += '<button class="' + pickBtnClass('lady', state._ladyPickSel === j) + '" data-pick="' + j + '" onclick="doLadyCheck(' + j + ')">' + pickBtnLabel(playerLabel(j), state._ladyPickSel === j) + '</button>';
  }
  h += '</div>';
  h += '<div style="text-align:center;margin-top:12px"><button class="btn" onclick="closeModal()" style="color:var(--text-dim)">不报（放弃本次验人）</button></div>';
  showModal(h);
}

// Combined modal: after Excalibur pick, transition to Lady check
function onExcaliburInCombinedModal(round, pi) {
  if (state.currentRound < 2) { closeModal(); return; }
  saveUndo();                        // v252：指定持剑者（合并弹窗路径）前建快照，保证可撤销
  var rec = ensureExcaliburRecord(round);
  rec.holder = pi;
  rec.used = rec.used === undefined ? null : rec.used;
  rec.target = (rec.target === pi) ? null : rec.target;
  toast('王者之剑持剑者：' + playerLabel(pi));
  renderGame();
  // Replace modal content with Lady-only UI
  var modal = document.getElementById('temp-modal');
  if (!modal) return;
  var h = '<h2>湖中女神验人</h2>';
  h += '<p class="sub" style="font-size:13px;color:var(--text-dim);margin-bottom:12px">选择一名其他玩家查验阵营（好人方/反方）</p>';
  h += '<div style="display:flex;flex-direction:column;gap:8px">';
  var pc = state.playerCount;
  for (var j = 0; j < pc; j++) {
    if (j === state.ladyLakeHolder && state.ladyLakeHolder >= 0) continue;
    h += '<button class="' + pickBtnClass('lady', state._ladyPickSel === j) + '" data-pick="' + j + '" onclick="doLadyCheck(' + j + ')">' + pickBtnLabel(playerLabel(j), state._ladyPickSel === j) + '</button>';
  }
  h += '</div>';
  h += '<div style="text-align:center;margin-top:12px"><button class="btn" onclick="closeModal()" style="color:var(--text-dim)">不报（放弃本次验人）</button></div>';
  modal.innerHTML = h;
}

// Excalibur feedback modal: shows during sword holder's speech
function showExcaliburFeedbackModal(rec) {
  if (!rec || rec.round < 0) return;
  var h = '<h2>湖中女神验人</h2>';
  h += '<p style="font-size:14px;margin-bottom:6px">第' + (rec.round + 1) + '轮持剑者 <b>' + playerLabel(rec.holder) + '</b> 对 <b>' + playerLabel(rec.target) + '</b> 使用了王者之剑。</p>';
  var targetRole = (state.playerRoles && state.playerRoles[rec.target]) || null;
  if (targetRole === 'merlin' || targetRole === 'percival') {
    h += '<p style="color:var(--good);font-weight:700">该玩家是好人方</p>';
  } else if (targetRole === 'morgana' || targetRole === 'assassin' || targetRole === 'mordred' || targetRole === 'oberon' || targetRole === 'bad') {
    h += '<p style="color:var(--evil);font-weight:700">该玩家是反方</p>';
  }
  h += '<div style="text-align:center;margin-top:12px"><button class="btn primary" onclick="ackExcaliburFeedback(' + rec.round + ')">知道了</button></div>';
  showModal(h);
}

function ackExcaliburFeedback(round) {
  var rec = getExcaliburRecord(round);
  if (rec) rec.feedbackRecorded = true;
  closeModal();
  var btnRow = document.getElementById('timer-btns');
  if (btnRow) btnRow.hidden = false;
  resumePerSpeakerTimer();
}

// Combined modal: Excalibur feedback + Lady check
function showExcaliburFeedbackWithLady(rec) {
  if (!rec || rec.round < 0) return;
  if (state.currentRound < 2) return;
  var h = '<h2>湖中女神验人</h2>';
  h += '<p style="font-size:14px;margin-bottom:6px">第' + (rec.round + 1) + '轮持剑者 <b>' + playerLabel(rec.holder) + '</b> 对 <b>' + playerLabel(rec.target) + '</b> 使用了王者之剑。</p>';
  var targetRole = (state.playerRoles && state.playerRoles[rec.target]) || null;
  if (targetRole === 'merlin' || targetRole === 'percival') {
    h += '<p style="color:var(--good);font-weight:700">该玩家是好人方</p>';
  } else if (targetRole === 'morgana' || targetRole === 'assassin' || targetRole === 'mordred' || targetRole === 'oberon' || targetRole === 'bad') {
    h += '<p style="color:var(--evil);font-weight:700">该玩家是反方</p>';
  }
  h += '<hr style="margin:16px 0;border-color:var(--border-dim)">';
  h += '<h2>湖中女神验人</h2>';
  h += '<p class="sub" style="font-size:13px;color:var(--text-dim);margin-bottom:12px">选择一名其他玩家查验阵营（好人方/反方）</p>';
  h += '<div style="display:flex;flex-direction:column;gap:8px">';
  var pc = state.playerCount;
  for (var j = 0; j < pc; j++) {
    if (j === state.ladyLakeHolder && state.ladyLakeHolder >= 0) continue;
    h += '<button class="' + pickBtnClass('lady', state._ladyPickSel === j) + '" data-pick="' + j + '" onclick="onLadyCheckWithExcalFeedback(' + j + ',' + rec.round + ')">' + pickBtnLabel(playerLabel(j), state._ladyPickSel === j) + '</button>';
  }
  h += '</div>';
  h += '<div style="text-align:center;margin-top:12px"><button class="btn" onclick="skipLadyWithExcalFeedback(' + rec.round + ')" style="color:var(--text-dim)">不报（放弃本次验人）</button></div>';
  showModal(h);
}

function onLadyCheckWithExcalFeedback(idx, excalRound) {
  if (ladyRoundClaimedBlock()) { closeModal(); return; }   // v274：本轮已记录，不再走验人入口（也不标记剑反馈）
  var rec = getExcaliburRecord(excalRound);
  if (rec) rec.feedbackRecorded = true;
  doLadyCheck(idx);
  var btnRow = document.getElementById('timer-btns');
  if (btnRow) btnRow.hidden = false;
  resumePerSpeakerTimer();
}

function skipLadyWithExcalFeedback(excalRound) {
  var rec = getExcaliburRecord(excalRound);
  if (rec) rec.feedbackRecorded = true;
  closeModal();
  var btnRow = document.getElementById('timer-btns');
  if (btnRow) btnRow.hidden = false;
  resumePerSpeakerTimer();
}

// === 合并确认弹窗（持剑者 + 用剑反馈 + 女神验人）===

function showCombinedConfirmModal() {
  var round = state.currentRound;
  var m = state.missions[round];
  var showHolder = state.excaliburEnabled && m && m.team && m.team.length > 0;
  var prevRec = null;
  if (state.excaliburEnabled && round > 0 && state.excaliburHistory) {
    for (var _k = 0; _k < state.excaliburHistory.length; _k++) {
      var _pv = state.excaliburHistory[_k];
      if (_pv.used !== false && _pv.target !== null && !_pv.feedbackRecorded && _pv.round < round && _pv.holder >= 0) {
        prevRec = _pv;
        break;
      }
    }
  }
  var showPrevFeedback = prevRec !== null;
  var showLady = state.ladyOfLakeEnabled && round >= 2 && state.ladyLakeHolder >= 0 && !hasLadyClaimThisRound();
  if (!showHolder && !showPrevFeedback && !showLady) {
    startTimer();
    renderStepPanel();
    return;
  }
  stopTimer();
  if (state.timerMode === 'per') state._modalPausedTimer = true;
  var h = '';
  try {
  // 湖中验人记录已合并至女神系谱栏，此处仅保留容器清理
    if (showHolder) {
      var rec = ensureExcaliburRecord(round);
      h += '<h2>步骤：选择王者之剑持剑者</h2>';
  h += '<p style="font-size:13px;color:var(--text-dim);margin-bottom:10px">必须从本轮队伍中选一名<b>非队长</b>的队员持剑。后续若使用，只能对队伍中除持剑者外的玩家使用。</p>';
      h += '<div style="display:flex;flex-direction:column;gap:8px">';
      for (var i = 0; i < m.team.length; i++) {
        var pi = m.team[i];
        if (pi === m.leader) continue;
        h += '<button class="' + pickBtnClass('excal', rec.holder === pi) + '" data-pick="' + pi + '" onclick="onCombinedSetHolder(' + round + ',' + pi + ')">' + pickBtnLabel(playerLabel(pi), rec.holder === pi) + '</button>';
      }
      h += '</div>';
      h += '<p id="combined-holder-info" class="pick-chip-row" style="margin-top:10px">' + (rec.holder >= 0 ? pickChip('当前持剑者：' + playerLabel(rec.holder), true) : '') + '</p>';
    }
  // 湖中验人记录已合并至女神系谱栏，此处仅保留容器清理
    if (showPrevFeedback) {
      if (h) h += '<hr style="margin:16px 0;border-color:var(--border-dim)">';
  h += '<h2>王者之剑</h2>';
      h += '<p style="font-size:14px;margin-bottom:6px">第' + (prevRec.round + 1) + '轮持剑者 <b>' + playerLabel(prevRec.holder) + '</b> 对 <b>' + playerLabel(prevRec.target) + '</b> 使用了王者之剑。</p>';
      var targetRole = (state.playerRoles && state.playerRoles[prevRec.target]) || null;
      if (targetRole === 'merlin' || targetRole === 'percival') {
    h += '<p style="color:var(--good);font-weight:700">该玩家是好人方</p>';
      } else if (targetRole === 'morgana' || targetRole === 'assassin' || targetRole === 'mordred' || targetRole === 'oberon' || targetRole === 'bad') {
        h += '<p style="color:var(--evil);font-weight:700">该玩家是反方</p>';
      }
      h += '<label style="display:block;font-size:13px;color:var(--text-dim);margin-top:12px;margin-bottom:4px">持剑者口述改变方向</label>';
      h += '<select id="combined-excal-dir-' + prevRec.round + '" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border-dim);background:var(--bg-input);color:var(--text);margin-bottom:8px">';
      h += '<option value="fail_to_success">失败 → 成功</option><option value="success_to_fail">成功 → 失败</option><option value="unknown" selected>未说明</option><option value="refused">拒绝说明</option>';
      h += '</select>';
      h += '<input id="combined-excal-note-' + prevRec.round + '" style="width:100%;padding:8px;border-radius:6px;border:1px solid var(--border-dim);background:var(--bg-input);color:var(--text);margin-bottom:8px" placeholder="备注：记录原话或简述">';
    }
  // 湖中验人记录已合并至女神系谱栏，此处仅保留容器清理
    /* v268：湖中女神验人已移到发言环节内联录入，弹窗内不再提供该入口 */
    // 完成按钮
    h += '<div style="text-align:center;margin-top:16px"><button class="btn primary" onclick="onCombinedModalClose()">完成</button></div>';
    showModal(h, onCombinedModalCancel);
  } catch (e) {
    console.error('[showCombinedConfirmModal] crash:', e);
    toast('[错误] 合并弹窗生成失败：' + (e.message || e));
    if (state.timerMode === 'per') state._modalPausedTimer = false;
    startTimer();
    renderStepPanel();
  }
}

function onCombinedSetHolder(round, holderIdx) {
  // v267：持剑者只能是非队长的队伍成员
  var _cm = state.missions[round];
  if (!_cm || !_cm.team || _cm.team.indexOf(holderIdx) < 0) { toast('持剑者必须是本轮队伍成员', 'warn'); return; }
  if (_cm.leader !== null && holderIdx === _cm.leader) { toast('队长不能持剑，请选择其他队员', 'warn'); return; }
  saveUndo();                       // v252：指定持剑者可撤销
  var rec = ensureExcaliburRecord(round);
  rec.holder = holderIdx;
  rec.used = null;
  rec.target = null;
  toast('王者之剑持剑者：' + playerLabel(holderIdx));
  // v252：同步「谁被选中」的高亮与持剑者芯片
  var infoEl = document.getElementById('combined-holder-info');
  if (infoEl) infoEl.innerHTML = pickChip('当前持剑者：' + playerLabel(holderIdx), true);
  var btns = document.querySelectorAll('#temp-modal .excal-pick-btn');
  for (var i = 0; i < btns.length; i++) {
    var sel = (String(btns[i].getAttribute('data-pick')) === String(holderIdx));
    if (sel) btns[i].classList.add('selected'); else btns[i].classList.remove('selected');
    btns[i].innerHTML = pickBtnLabel(playerLabel(parseInt(btns[i].getAttribute('data-pick'), 10)), sel);
  }
}

function _saveCombinedFeedback() {
  if (!state.excaliburHistory) return;
  var round = state.currentRound;
  for (var _k = 0; _k < state.excaliburHistory.length; _k++) {
    var _pv = state.excaliburHistory[_k];
    if (_pv.used !== false && _pv.target !== null && !_pv.feedbackRecorded && _pv.round < round && _pv.holder >= 0) {
      var dirEl = document.getElementById('combined-excal-dir-' + _pv.round);
      var noteEl = document.getElementById('combined-excal-note-' + _pv.round);
      if (dirEl) { _pv.claimedDirection = dirEl.value; _pv.feedbackRecorded = true; _pv.feedbackRound = state.currentRound; _pv.feedbackAt = Date.now(); }
      if (noteEl) _pv.note = noteEl.value;
      break;
    }
  }
}

function onCombinedModalClose() {
  // v267：「选择持剑者」为必经步骤，未指定不允许直接跳过
  if (state.excaliburEnabled && !state.winner) {
    var _cm2 = state.missions[state.currentRound];
    if (_cm2 && _cm2.team && _cm2.team.length > 0) {
      var _cr2 = ensureExcaliburRecord(state.currentRound);
      if (!(_cr2.holder >= 0)) { toast('请先选择王者之剑持剑者（队伍中除队长外的成员）', 'warn'); return; }
    }
  }
  _saveCombinedFeedback();
  closeModal();
  if (state.timerMode === 'per') state._modalPausedTimer = false;
  startTimer();
  renderStepPanel();
}

function onCombinedModalCancel() {
  closeModal();
  if (state.timerMode === 'per') state._modalPausedTimer = false;
  startTimer();
  renderStepPanel();
}

// v234：统一判定「当前是否有待填写的反馈」（圣剑持有反馈 / 上次圣剑反馈补填 / 湖女验人结果）
// 供发言阶段决定是否显示「填写反馈」入口，避免在没有待填内容的局里露出点了没反应的按钮
function hasPendingFeedback() {
  var round = state.currentRound;
  var m = state.missions[round];
  var showHolder = state.excaliburEnabled && m && m.team && m.team.length > 0;
  var prevRec = null;
  if (state.excaliburEnabled && round > 0 && state.excaliburHistory) {
    for (var k = 0; k < state.excaliburHistory.length; k++) {
      var pv = state.excaliburHistory[k];
      if (pv.used !== false && pv.target !== null && !pv.feedbackRecorded && pv.round < round && pv.holder >= 0) {
        prevRec = pv;
        break;
      }
    }
  }
  var showPrevFeedback = prevRec !== null;
  var showLady = state.ladyOfLakeEnabled && round >= 2 && state.ladyLakeHolder >= 0 && !hasLadyClaimThisRound();
  return !!(showHolder || showPrevFeedback || showLady);
}

function reopenCombinedModal() {
  if (!hasPendingFeedback()) {
    toast('当前没有待填写的反馈', 'info');
    return;
  }
  showCombinedConfirmModal();
}

function onCombinedLadyCheck(targetIdx) {
  evSelScopeBegin('lady-c|' + targetIdx);
  state._ladyPickSel = targetIdx;   // v252：供选中高亮
  _saveCombinedFeedback();
  closeModal();
  var h = '<h2>湖中女神验人结果</h2>';
  h += '<p style="font-size:15px;margin-bottom:6px">查验目标：<strong style="color:var(--gold-light)">' + playerLabel(targetIdx) + '</strong></p>';
  // v253-本地：显式展示本次查验计入回合，可手动改选（默认＝录入时所在轮次 - 1，clamp 2~4）
  h += evRoundPickerHtml({ kind: 'lady', cur: ladyRoundIdxForUi(), label: '本次查验计入', fn: 'setLadyRoundSelCombined', args: [targetIdx] });
  h += '<p style="font-size:14px;margin-bottom:14px">该玩家的阵营是？</p>';
  h += '<div class="winner-toggle">';
  h += '<button class="winner-btn good" onclick="onCombinedRecordLady(' + targetIdx + ',\'good\')">好人方</button>';
  h += '<button class="winner-btn evil" onclick="onCombinedRecordLady(' + targetIdx + ',\'evil\')">反方</button>';
  h += '</div>';
  h += '<div style="text-align:center;margin-top:10px"><button class="btn" onclick="onCombinedRecordLady(' + targetIdx + ',\'skip\')" style="color:var(--text-dim);font-size:13px">不报</button></div>';
  showModal(h);
}

function onCombinedRecordLady(targetIdx, result) {
  if (ladyRoundClaimedBlock()) { closeModal(); return; }  // v274：本轮只记录第一次
  saveUndo();                        // v252：合并弹窗记录验人结果前建快照
  closeModal();
  var holderIdx = state.ladyLakeHolder;
  // 生效回合＝手选优先，否则按「录入时所在轮次 - 1」clamp 2~4（第3轮录入归第2轮结束，第4轮录入归第3轮结束）
  var _ladyEff = ladyRoundIdxForUi();
  state.ladyLakeChecks.push({
    round: _ladyEff,
    target: targetIdx,
    result: result,
    holder: holderIdx,
    recordedAtRound: state.currentRound
  });
  state.ladyCheckHistory.push({
    round: _ladyEff,
    holder: holderIdx,
    target: targetIdx,
    result: result,
    recordedAtRound: state.currentRound
  });
  state.ladyLakeHolder = targetIdx;
  if (!(targetIdx in state.tendencies)) state.tendencies[targetIdx] = 50;
  if (result === 'good') {
    state.tendencies[targetIdx] = Math.min(100, state.tendencies[targetIdx] + 15);
  } else if (result === 'evil') {
    state.tendencies[targetIdx] = Math.max(0, state.tendencies[targetIdx] - 15);
  }
  var resultLabel = result === 'good' ? '好人' : result === 'evil' ? '坏人' : '不报';
  toast(playerLabel(holderIdx) + '验' + playerLabel(targetIdx) + ' → ' + resultLabel + '，头衔已传递');
  if (state.timerMode === 'per') state._modalPausedTimer = false;
  startTimer();
  renderStepPanel();
  clearEventRoundSel();   // v252：写入完成清空手选临时态
}

function showLadyCheck() {
  if (!state.ladyOfLakeEnabled) return;
  if (state.currentRound < 2) return;   // 第2轮任务结束后开始查验
  if (ladyRoundClaimedBlock()) return;  // v274：本轮已记录，不再提供验人入口
  var pc = state.playerCount;
  var h = '<h2>湖中女神验人</h2>';
  h += '<p class="sub" style="font-size:13px;color:var(--text-dim);margin-bottom:12px">选择一名其他玩家查验阵营（好人方/反方）</p>';
  h += '<div style="display:flex;flex-direction:column;gap:8px">';
  for (var i = 0; i < pc; i++) {
    if (i === state.ladyLakeHolder && state.ladyLakeHolder >= 0) continue;
    h += '<button class="' + pickBtnClass('lady', state._ladyPickSel === i) + '" data-pick="' + i + '" onclick="doLadyCheck(' + i + ')">' + pickBtnLabel(playerLabel(i), state._ladyPickSel === i) + '</button>';
  }
  h += '</div>';
  h += '<div style="text-align:center;margin-top:12px"><button class="btn" onclick="skipLadyCheck()" style="color:var(--text-dim)">不报（放弃本次验人）</button></div>';
  showModal(h);
}

function skipLadyCheck() {
  closeModal();
  resumePerSpeakerTimer();
}

function doLadyCheck(targetIdx) {
  if (ladyRoundClaimedBlock()) { closeModal(); return; }  // v274：本轮只记录第一次
  evSelScopeBegin('lady-p|' + targetIdx);
  state._ladyPickSel = targetIdx;   // v252：供选中高亮
  closeModal();
  var pc = state.playerCount;
  // Determine faction: we need to simulate - in the assistant context we don't know real roles
  // Show a modal to let the user input the real result
  var h = '<h2>湖中女神验人结果</h2>';
  h += '<p style="font-size:15px;margin-bottom:6px">查验目标：<strong style="color:var(--gold-light)">' + playerLabel(targetIdx) + '</strong></p>';
  // v252-本地：显式展示本次查验计入回合，可手动改选
  h += evRoundPickerHtml({ kind: 'lady', cur: ladyRoundIdxForUi(), label: '本次查验计入', fn: 'setLadyRoundSelPlain', args: [targetIdx] });
  h += '<p style="font-size:14px;margin-bottom:14px">该玩家的阵营是？</p>';
  h += '<div class="winner-toggle">';
  h += '<button class="winner-btn good" onclick="recordLadyCheck(' + targetIdx + ',\'good\')">&#128737; 好人方</button>';
  h += '<button class="winner-btn evil" onclick="recordLadyCheck(' + targetIdx + ',\'evil\')">&#128481; 反方</button>';
  h += '</div>';
  h += '<div style="text-align:center;margin-top:10px"><button class="btn" onclick="recordLadyCheck(' + targetIdx + ',\'skip\')" style="color:var(--text-dim);font-size:13px">不报</button></div>';
  showModal(h);
}

function recordLadyCheck(targetIdx, result) {
  if (ladyRoundClaimedBlock()) { closeModal(); return; }  // v274：本轮只记录第一次
  saveUndo();
  closeModal();
  var holderIdx = state.ladyLakeHolder;
  var holderLabel = playerLabel(holderIdx);
  // 生效回合＝手选优先，否则按「录入时所在轮次 - 1」clamp 2~4
  var _ladyEff2 = ladyRoundIdxForUi();
  state.ladyLakeChecks.push({
    round: _ladyEff2,
    target: targetIdx,
    result: result,
    holder: holderIdx,
    recordedAtRound: state.currentRound
  });
    // ① 指定持剑者
  state.ladyCheckHistory.push({
    round: _ladyEff2,
    holder: holderIdx,
    target: targetIdx,
    result: result,
    recordedAtRound: state.currentRound
  });
  state.ladyLakeHolder = targetIdx;
  // Update tendencies based on lady check
  if (!(targetIdx in state.tendencies)) state.tendencies[targetIdx] = 50;
  if (result === 'good') {
    state.tendencies[targetIdx] = Math.min(100, state.tendencies[targetIdx] + 15);
  } else if (result === 'evil') {
    state.tendencies[targetIdx] = Math.max(0, state.tendencies[targetIdx] - 15);
  }
  // 'uncertain' 不改变倾向值
  var resultLabel = result === 'good' ? '好人' : result === 'evil' ? '坏人' : '不报';
  renderGame();
  toast(holderLabel + '验' + playerLabel(targetIdx) + ' → ' + resultLabel + '，头衔已传递');
  resumePerSpeakerTimer();
  clearEventRoundSel();   // v252：写入完成清空手选临时态
}

/* 湖中女神发言环节内联验人界面 */
var _ladySpeechSelected = null; // 发言环节中选中的查验目标

function selectLadySpeechTarget(idx) {
  _ladySpeechSelected = idx;
  renderStepPanel();
}

function doLadyCheckInline(result) {
  if (_ladySpeechSelected === null) return;
  var targetIdx = _ladySpeechSelected;
  _ladySpeechSelected = null;
  recordLadyCheck(targetIdx, result);
}

function undoLadyCheck(round) {
  // 撤销本轮湖中女神查验（生效回合被 clamp 后仍能按录入回合精确删除）
  for (var i = state.ladyLakeChecks.length - 1; i >= 0; i--) {
    if (state.ladyLakeChecks[i].round === round || state.ladyLakeChecks[i].recordedAtRound === state.currentRound) {
      var c = state.ladyLakeChecks[i];
    // ① 指定持剑者
      if (c.result === 'good' && (c.target in state.tendencies)) {
        state.tendencies[c.target] = Math.max(0, state.tendencies[c.target] - 15);
      } else if (c.result === 'evil' && (c.target in state.tendencies)) {
        state.tendencies[c.target] = Math.min(100, state.tendencies[c.target] + 15);
      }
    // ① 指定持剑者
      state.ladyLakeHolder = c.holder;
      state.ladyLakeChecks.splice(i, 1);
      break;
    }
  }
  // 也移除 ladyCheckHistory 中的对应记录
  for (var i = state.ladyCheckHistory.length - 1; i >= 0; i--) {
    if (state.ladyCheckHistory[i].round === round || state.ladyCheckHistory[i].recordedAtRound === state.currentRound) {
      state.ladyCheckHistory.splice(i, 1);
      break;
    }
  }
  _ladySpeechSelected = null;
  renderGame();
  toast('已撤销本轮湖中女神查验');
}

/* v268：按「第几次查验」精确撤销（发言环节查验列表用），同时回滚头衔与倾向值 */
function undoLadyCheckBySeq(seq) {
  var hist = state.ladyCheckHistory || [];
  var n = parseInt(seq, 10);
  if (isNaN(n) || n < 0 || n >= hist.length) { toast('该条查验记录已不存在', 'warn'); return; }
  var c = hist[n];
  if (!c) return;
  saveUndo();
  if (c.result === 'good' && (c.target in state.tendencies)) {
    state.tendencies[c.target] = Math.max(0, state.tendencies[c.target] - 15);
  } else if (c.result === 'evil' && (c.target in state.tendencies)) {
    state.tendencies[c.target] = Math.min(100, state.tendencies[c.target] + 15);
  }
  if (c.target != null && state.ladyLakeHolder === c.target) {
    state.ladyLakeHolder = (c.holder != null && c.holder >= 0) ? c.holder : state.ladyLakeHolder;
  }
  hist.splice(n, 1);
  var checks = state.ladyLakeChecks || [];
  for (var i = checks.length - 1; i >= 0; i--) {
    var x = checks[i];
    if (x && x.round === c.round && x.target === c.target && x.holder === c.holder && x.result === c.result) {
      checks.splice(i, 1);
      break;
    }
  }
  toast('已撤销第' + (n + 1) + '次湖中女神查验');
  renderGame();
}

/* ==================== IDENTITY PREDICTION ==================== */
var PREDICT_ROLES = ['正方','反方','梅林','派西维尔','莫甘娜','刺客','莫德雷德','奥伯伦','忠臣'];

function getTakenPredictions(excludeIdx) {
  var taken = {};
  var loyalCount = 0;
  for (var i = 0; i < state.playerCount; i++) {
    if (i === excludeIdx) continue;
    var pred = state.playerPredictions[i] || '';
    if (pred && pred !== '未标记' && pred !== '正方' && pred !== '反方') {
      taken[pred] = (taken[pred] || 0) + 1;
    }
    if (pred === '忠臣') loyalCount++;
  }
  taken._loyalCount = loyalCount;
  return taken;
}

function setPlayerPrediction(idx, role) {
  if (role === '未标记') {
    delete state.playerPredictions[idx];
  } else {
    state.playerPredictions[idx] = role;
  }
  renderPredictPlayerDropdowns();
}

function renderPredictPlayerDropdowns() {
  renderPredictDropdownsTo('predict-player-dropdowns');
  renderPredictDropdownsTo('predict-player-dropdowns-full');
}

function renderPredictDropdownsTo(elId) {
  var el = document.getElementById(elId);
  if (!el) return;
  var pc = state.playerCount;
  var h = '';
  for (var i = 0; i < pc; i++) {
    var taken = getTakenPredictions(i);
    var curPred = state.playerPredictions[i] || '未标记';
    h += '<div class="predict-player-row">';
    h += '<span class="predict-pname">' + playerLabel(i) + '</span>';
    h += '<select onchange="setPlayerPrediction(' + i + ',this.value)" style="flex:1;min-width:100px;padding:6px 8px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:13px;cursor:pointer;min-height:38px;-webkit-appearance:none;appearance:none;background-image:url(\'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%2710%27 viewBox=%270 0 12 12%27%3E%3Cpath d=%27M6 8L1 3h10z%27 fill=%27%23c9a84c%27/%3E%3C/svg%3E\');background-repeat:no-repeat;background-position:right 8px center;padding-right:24px">';
    h += '<option value="未标记"' + (curPred === '未标记' ? ' selected' : '') + '>未标记</option>';
    for (var j = 0; j < PREDICT_ROLES.length; j++) {
      var r = PREDICT_ROLES[j];
      var disabled = false;
      if (r !== '未标记' && r !== '正方' && r !== '反方' && r !== curPred) {
        if (r === '忠臣') {
          if (taken._loyalCount >= 3) disabled = true;
        } else {
          if ((taken[r] || 0) >= 1) disabled = true;
        }
      }
      h += '<option value="' + r + '"' + (curPred === r ? ' selected' : '') + (disabled ? ' disabled' : '') + '>' + r + (disabled ? ' (已选)' : '') + '</option>';
    }
    h += '</select>';
    h += '</div>';
  }
  el.innerHTML = h;
}

function computePredictProbability(idx) {
  var pred = state.playerPredictions[idx];
  if (!pred || pred === '未标记') {
    // No prediction, show tendency-based
    var t = state.tendencies[idx] != null ? state.tendencies[idx] : 50;
    return { good: t, evil: 100 - t };
  }

  var goodScore = 50;
  // Base on tendency
  var t = state.tendencies[idx] != null ? state.tendencies[idx] : 50;
  goodScore = t;

  // Adjust based on prediction
  if (pred === '正方') { goodScore = Math.min(100, goodScore + 20); }
  else if (pred === '反方') { goodScore = Math.max(0, goodScore - 20); }
  else if (pred === '梅林' || pred === '派西维尔') { goodScore = Math.min(100, goodScore + 25); }
  else if (pred === '莫甘娜' || pred === '刺客' || pred === '莫德雷德' || pred === '奥伯伦') { goodScore = Math.max(0, goodScore - 25); }

  // Adjust based on vote history
  var pc = state.playerCount;
  var goodVotes = 0, badVotes = 0;
  for (var r = 0; r < state.missions.length; r++) {
    var m = state.missions[r];
    if (!m || !m.result) continue;
    var attempts = m.launchAttempts || [];
    for (var a = 0; a < attempts.length; a++) {
      var att = attempts[a];
      var vote = att.votes[idx];
      if (!vote) continue;
      var attApproves = 0;
      for (var k = 0; k < pc; k++) { if (att.votes[k] === 'approve') attApproves++; }
      if (attApproves <= Math.floor(pc / 2)) continue;
      var _vFin = missionFinalSuccess(m);   // v271：任务结论按「用剑之后」的最终结果
      if (_vFin && vote === 'approve') goodVotes++;
      else if (!_vFin && vote === 'reject') goodVotes++;
      else badVotes++;
    }
  }
  var totalVotes = goodVotes + badVotes;
  if (totalVotes > 0) {
    var voteAlly = Math.round(goodVotes / totalVotes * 100);
    goodScore = Math.round(goodScore * 0.5 + voteAlly * 0.5);
  }

  // Constraint: if predicted as evil, cap goodScore lower
  if (pred === '莫甘娜' || pred === '刺客' || pred === '莫德雷德' || pred === '奥伯伦' || pred === '反方') {
    goodScore = Math.min(goodScore, 30);
  }
  if (pred === '梅林' || pred === '派西维尔' || pred === '正方') {
    goodScore = Math.max(goodScore, 70);
  }

  goodScore = Math.max(0, Math.min(100, goodScore));
  return { good: goodScore, evil: 100 - goodScore };
}

/* ==================== DEDUCTION PAGE ==================== */
function computePriorGoodProb(i, pc, si, myRole, activeRoles) {
  // Known self
  if (i === si) {
    if (myRole && EVIL_ROLES.indexOf(myRole) !== -1) return 5;
    if (myRole && GOOD_ROLES.indexOf(myRole) !== -1) return 95;
    return 50;
  }
  // Count good/evil from active roles
  var goodCount = 0, evilCount = 0;
  for (var r = 0; r < activeRoles.length; r++) {
    if (GOOD_ROLES.indexOf(activeRoles[r]) !== -1) goodCount++;
    else if (EVIL_ROLES.indexOf(activeRoles[r]) !== -1) evilCount++;
  }
  // Exclude self from pool to compute prior for others
  if (myRole && GOOD_ROLES.indexOf(myRole) !== -1) {
    var remainingGood = goodCount - 1;
    return Math.round(remainingGood / (pc - 1) * 100);
  } else if (myRole && EVIL_ROLES.indexOf(myRole) !== -1) {
    var remainingEvil = evilCount - 1;
    return Math.round((pc - 1 - remainingEvil) / (pc - 1) * 100);
  }
  // Unknown self role: flat prior
  return Math.round(goodCount / pc * 100);
}

/* ==================== 发言阶段信息：湖中女神 / 王者之剑 ==================== */
function excaliburDirectionLabel(dir) {
  if (dir === 'fail_to_success') return '失败 → 成功';
  if (dir === 'success_to_fail') return '成功 → 失败';
  if (dir === 'unknown') return '未说明';
  if (dir === 'refused') return '拒绝说明';
  return '待反馈';
}

function ladyClaimLabel(res) {
  if (res === 'good') return '好人';
  if (res === 'evil') return '反方';
  if (res === 'skip') return '不报';
  if (res === 'unknown') return '未说明';
  if (res === 'refused') return '拒绝说明';
  return '待反馈';
}

function getExcaliburRecord(round) {
  var arr = state.excaliburHistory || [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i].round === round) return arr[i];
  }
  return null;
}

function clearExcaliburRecord(round) {
  if (!state.excaliburHistory) return;
  state.excaliburHistory = state.excaliburHistory.filter(function(e) { return e.round !== round; });
}

function ensureExcaliburRecord(round) {
  if (!state.excaliburHistory) state.excaliburHistory = [];
  var rec = getExcaliburRecord(round);
  if (rec) return rec;
  var m = state.missions[round];
  rec = {
    round: round,
    leader: m ? m.leader : -1,
    team: m && m.team ? m.team.slice() : [],
    holder: -1,
    used: null,
    target: null,
    feedbackRecorded: false,
    feedbackRound: null,
    feedbackSpeaker: null,
    claimedDirection: '',
    note: '',
    createdAt: Date.now(),
    feedbackAt: null
  };
  state.excaliburHistory.push(rec);
  return rec;
}

function showExcaliburHolderModal(round, ladyTarget) {
  console.log('[holder] called round=' + round + ' excalEnabled=' + state.excaliburEnabled + ' timerMode=' + state.timerMode + ' ladyTarget=' + ladyTarget);
  if (!state.excaliburEnabled) return;
  var m = state.missions[round];
  if (!m || !m.team || m.team.length === 0) { console.log('[holder] no team'); return; }
  var rec = ensureExcaliburRecord(round);
  // v252：记住内联湖女验人的目标，改选回合时重开弹窗可回显
  if (ladyTarget !== undefined) state._ladyHolderTarget = ladyTarget;
  evSelScopeBegin('lady-h|' + round + '|' + (ladyTarget === undefined ? state._ladyHolderTarget : ladyTarget));
  var h = '<h2>王者之剑</h2>';
  // 湖中女神头衔传递给被验者
  console.log('[holder] checking prev excal feedback. round=' + round + ' hist=' + (state.excaliburHistory ? state.excaliburHistory.length : 0));
  if (round > 0 && state.excaliburHistory) {
    for (var _k = 0; _k < state.excaliburHistory.length; _k++) {
      var _pv = state.excaliburHistory[_k];
      var _match = _pv.used !== false && _pv.target !== null && !_pv.feedbackRecorded && _pv.round < round && _pv.holder >= 0;
      console.log('[holder]   rec r=' + _pv.round + ' used=' + _pv.used + ' target=' + _pv.target + ' fbRec=' + _pv.feedbackRecorded + ' holder=' + _pv.holder + ' MATCH=' + _match);
      if (_match) {
        var _pvRole = (state.playerRoles && state.playerRoles[_pv.target]) || null;
        var _pvVerdict = '';
        if (_pvRole === 'merlin' || _pvRole === 'percival') _pvVerdict = '<span style="color:var(--good);font-weight:700">好人方</span>';
        else if (_pvRole === 'morgana' || _pvRole === 'assassin' || _pvRole === 'mordred' || _pvRole === 'oberon' || _pvRole === 'bad') _pvVerdict = '<span style="color:var(--evil);font-weight:700">反方</span>';
        h += '<div style="background:rgba(201,168,76,0.08);border:1px solid var(--gold);border-radius:8px;padding:12px;margin-bottom:12px;text-align:center">';
        h += '<div style="font-size:14px;font-weight:700;color:var(--gold-light);margin-bottom:4px">上轮王者之剑反馈</div>';
        h += '<p style="font-size:13px;margin:0;color:var(--text-dim)">第' + (_pv.round + 1) + '轮持剑者 <b style="color:var(--gold-light)">' + playerLabel(_pv.holder) + '</b> 对 <b style="color:var(--gold-light)">' + playerLabel(_pv.target) + '</b> 使用了王者之剑</p>';
        if (_pvVerdict) h += '<p style="margin:4px 0 0;font-size:13px">结果：' + _pvVerdict + '</p>';
        h += '</div>';
        break; // 只展示最近一条
      }
    }
  }
  h += '<p style="font-size:13px;color:var(--text-dim);margin-bottom:10px">队长指定本轮队伍成员持剑。后续若使用，只能对队伍中除持剑者外的玩家使用。</p>';
  // 撤销本轮湖中女神查验
  var _ladyCond = state.timerMode === 'all' && state.ladyOfLakeEnabled && round >= 2 && state.ladyLakeHolder >= 0 && !hasLadyClaimThisRound();
  console.log('[holder] lady cond: timerAll=' + (state.timerMode==='all') + ' enabled=' + state.ladyOfLakeEnabled + ' round>=3=' + (round>=3) + ' holder=' + state.ladyLakeHolder + ' !claimed=' + (!hasLadyClaimThisRound()) + ' => ' + _ladyCond);
  if (_ladyCond) {
    h += '<hr style="margin:16px 0;border-color:var(--border-dim)">';
    if (ladyTarget !== undefined) {
      // 已选目标，显示验人结果选择（内联，不跳出弹窗）
      h += '<h2 style="color:var(--gold-light);margin-bottom:4px">湖中女神验人</h2>';
      h += '<p style="font-size:13px;color:var(--text-dim);margin-bottom:2px">查验目标：<b style="color:var(--gold-light)">' + playerLabel(ladyTarget) + '</b> — 该玩家的阵营是？</p>';
      // v252-本地：显式展示本次查验计入回合，可手动改选
      h += evRoundPickerHtml({ kind: 'lady', cur: ladyRoundIdxForUi(), label: '本次查验计入', fn: 'setLadyRoundSelHolder', args: [round] });
      h += '<div style="display:flex;gap:8px;margin-bottom:12px">';
      h += '<button class="winner-btn good" onclick="recordLadyCheckFromHolder(' + ladyTarget + ',\'good\',' + round + ')" style="flex:1">&#128737; 好人方</button>';
      h += '<button class="winner-btn evil" onclick="recordLadyCheckFromHolder(' + ladyTarget + ',\'evil\',' + round + ')" style="flex:1">&#128481; 反方</button>';
      h += '<button class="btn" onclick="recordLadyCheckFromHolder(' + ladyTarget + ',\'skip\',' + round + ')" style="flex:1;color:var(--text-dim)">不报</button>';
      h += '</div>';
    } else {
      // 未选目标，显示目标选择按钮
      h += '<h2 style="color:var(--gold-light);margin-bottom:4px">湖中女神验人</h2>';
      h += '<p style="font-size:12px;color:var(--text-dim);margin-bottom:8px">选择一名其他玩家查验阵营</p>';
      h += '<div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">';
      var _pc = state.playerCount;
      for (var _j = 0; _j < _pc; _j++) {
        if (_j === state.ladyLakeHolder && state.ladyLakeHolder >= 0) continue;
        h += '<button class="' + pickBtnClass('lady', state._ladyPickSel === _j) + '" data-pick="' + _j + '" onclick="onLadyCheckFromHolder(' + _j + ',' + round + ')" style="font-size:14px">' + pickBtnLabel(playerLabel(_j), state._ladyPickSel === _j) + '</button>';
      }
      h += '</div>';
    }
    h += '<hr style="margin:16px 0;border-color:var(--border-dim)">';
  }
  h += '<div style="display:flex;flex-direction:column;gap:8px">';
  for (var i = 0; i < m.team.length; i++) {
    var pi = m.team[i];
    if (pi === m.leader) continue;
    h += '<button class="' + pickBtnClass('excal', rec.holder === pi) + '" data-pick="' + pi + '" onclick="setExcaliburHolder(' + round + ',' + pi + ')">' + pickBtnLabel(playerLabel(pi), rec.holder === pi) + '</button>';
  }
  h += '</div>';
  if (rec.holder >= 0) h += '<p class="pick-chip-row" style="margin-top:10px">' + pickChip('当前持剑者：' + playerLabel(rec.holder), true) + '</p>';
  h += '<div style="text-align:center;margin-top:12px"><button class="btn" onclick="skipExcaliburHolder()">稍后指定</button></div>';
  showModal(h);
}

function recordLadyCheckFromHolder(targetIdx, result, round) {
  if (ladyRoundClaimedBlock()) {  // v274：本轮只记录第一次
    closeModal();
    renderGame();
    return;
  }
  saveUndo();                        // v252：持剑者弹窗记录验人结果前建快照
  var holderIdx = state.ladyLakeHolder;
  var holderLabel = playerLabel(holderIdx);
  // 记录验人：生效回合＝手选优先，否则按「录入时所在轮次 - 1」clamp 2~4（不采用组队轮次）
  var _ladyEff3 = ladyRoundIdxForUi();
  state.ladyLakeChecks.push({
    round: _ladyEff3,
    target: targetIdx,
    result: result,
    holder: holderIdx,
    recordedAtRound: state.currentRound
  });
  state.ladyCheckHistory.push({
    round: _ladyEff3,
    holder: holderIdx,
    target: targetIdx,
    result: result,
    recordedAtRound: state.currentRound
  });
  state.ladyLakeHolder = targetIdx;
  // 更新倾向值（skip 不更新）
  if (!(targetIdx in state.tendencies)) state.tendencies[targetIdx] = 50;
  if (result === 'good') {
    state.tendencies[targetIdx] = Math.min(100, state.tendencies[targetIdx] + 15);
  } else if (result === 'evil') {
    state.tendencies[targetIdx] = Math.max(0, state.tendencies[targetIdx] - 15);
  }
  var resultLabel = result === 'good' ? '好人' : result === 'evil' ? '坏人' : '不报';
  toast(holderLabel + '验' + playerLabel(targetIdx) + ' → ' + resultLabel + '，头衔已传递');
  // 重新渲染持剑者弹窗（女神条件已不满足，不会再显示女神段）
  state._ladyHolderTarget = null;
  clearEventRoundSel();   // v252：写入完成清空手选临时态
  showExcaliburHolderModal(round);
}

function onLadyCheckFromHolder(targetIdx, round) {
  // 在持剑者弹窗内联显示验人结果选择
  state._ladyPickSel = targetIdx;   // v252：供选中高亮
  showExcaliburHolderModal(round, targetIdx);
}

function skipLadyFromHolder(round) {
  // 记录跳过，头衔仍传递给被验者——但跳过时没有目标，
  // 所以只能先记录到历史再重渲染，实际跳过在 showLadyCheck 的"不报"按钮中处理
  showExcaliburHolderModal(round);
}

function skipExcaliburHolder() {
  closeModal();
  state._excaliburSkipped = true;
  if (state._excaliburPreConfirm) {
    state._excaliburPreConfirm = false;
    confirmTeam();
  }
}

function setExcaliburHolder(round, holderIdx) {
  saveUndo();
  var rec = ensureExcaliburRecord(round);
  rec.holder = holderIdx;
  rec.used = null;
  rec.target = null;
  closeModal();
  toast('王者之剑持剑者：' + playerLabel(holderIdx));
  if (state._excaliburPreConfirm) {
    // 持剑者指定后，弹出目标选择弹窗
    setTimeout(function() { showExcaliburTargetModal(round); }, 100);
  } else {
    renderGame();
  }
}

function showExcaliburTargetModal(round) {
  var rec = getExcaliburRecord(round);
  if (!rec || rec.holder < 0) { confirmTeam(); return; }
  var m = state.missions[round];
  if (!m || !m.team || m.team.length === 0) { confirmTeam(); return; }
  var h = '<h2>王者之剑 · 使用目标</h2>';
  h += '<p style="font-size:13px;color:var(--text-dim);margin-bottom:10px">持剑者 ' + playerLabel(rec.holder) + ' 选择本轮使用目标（限本队除自己外）</p>';
  h += '<div style="display:flex;flex-direction:column;gap:8px">';
  for (var i = 0; i < m.team.length; i++) {
    var pi = m.team[i];
    if (pi === rec.holder) continue;
    h += '<button class="assassin-target-btn" onclick="onExcaliburTargetPicked(' + round + ',' + pi + ')">' + playerLabel(pi) + '</button>';
  }
  h += '</div>';
  h += '<div style="text-align:center;margin-top:12px"><button class="btn" onclick="closeExcaliburTargetModal(' + round + ')" style="color:var(--text-dim)">不使用</button></div>';
  showModal(h);
}

function onExcaliburTargetPicked(round, targetIdx) {
  saveUndo();
  var rec = getExcaliburRecord(round);
  if (!rec) { closeModal(); confirmTeam(); return; }
  rec.target = targetIdx;
  rec.used = true;
  rec.feedbackRecorded = false;
  closeModal();
  toast('王者之剑目标：' + playerLabel(targetIdx));
  state._excaliburPreConfirm = false;
  confirmTeam();
}

function closeExcaliburTargetModal(round) {
  saveUndo();
  var rec = getExcaliburRecord(round);
  if (rec) { rec.used = false; rec.feedbackRecorded = true; rec.target = null; }
  closeModal();
  state._excaliburPreConfirm = false;
  confirmTeam();
}

function setExcaliburUsed(round, used) {
  saveUndo();
  var rec = ensureExcaliburRecord(round);
  if (rec.holder < 0) { toast('请先指定王者之剑持剑者', 'warn'); return; }
  rec.used = !!used;
  if (!used) {
    rec.target = null;
    rec.feedbackRecorded = true;
    rec.feedbackRound = null;
    rec.feedbackSpeaker = null;
    rec.claimedDirection = '';
    rec.note = '';
  } else {
    rec.feedbackRecorded = false;
  }
  renderStepPanelWithResult();
}

function setExcaliburTarget(round, targetIdx) {
  var rec = ensureExcaliburRecord(round);
  if (rec.holder === targetIdx) { toast('王者之剑不能对持剑者本人使用', 'warn'); return; }
  rec.target = targetIdx;
  renderStepPanelWithResult();
}

function buildExcaliburPreResultPanel(m) {
  if (!state.excaliburEnabled) return '';
  var round = state.currentRound;
  var rec = ensureExcaliburRecord(round);
  var h = '<div class="speech-info-card excalibur-card">';
  h += '<div class="speech-info-title">王者之剑 · 任务结果公布前确认</div>';
  if (rec.holder < 0) {
    h += '<div class="speech-info-sub">队长需要先从本轮队伍成员中指定持剑者。</div>';
    h += '<button class="btn small" onclick="showExcaliburHolderModal(' + round + ')">指定持剑者</button>';
    h += '</div>';
    return h;
  }
  h += '<div class="speech-info-sub">持剑者：<strong>' + playerLabel(rec.holder) + '</strong></div>';
  h += '<div class="btn-row" style="margin:6px 0">';
  h += '<button class="btn small' + (rec.used === false ? ' success' : '') + '" onclick="setExcaliburUsed(' + round + ',false)">不使用</button>';
  h += '<button class="btn small' + (rec.used === true ? ' warn' : '') + '" onclick="setExcaliburUsed(' + round + ',true)">使用</button>';
  h += '</div>';
  if (rec.used === true) {
    h += '<div class="speech-info-sub">使用目标（仅限本轮队伍中除持剑者外）：</div><div class="btn-row" style="gap:6px">';
    for (var i = 0; i < m.team.length; i++) {
      var pi = m.team[i];
      if (pi === rec.holder) continue;
      h += '<button class="btn small' + (rec.target === pi ? ' primary' : '') + '" onclick="setExcaliburTarget(' + round + ',' + pi + ')">' + playerLabel(pi) + '</button>';
    }
    h += '</div><div class="speech-info-sub">下一轮发言阶段只记录持剑者口述的改变方向。</div>';
  } else if (rec.used === false) {
    h += '<div class="speech-info-sub">队长需要先从本轮队伍成员中指定持剑者。</div>';
  } else {
    h += '<div class="speech-info-sub">队长需要先从本轮队伍成员中指定持剑者。</div>';
  }
  h += '</div>';
  return h;
}

function hasLadyClaimThisRound() {
  var arr = state.ladyCheckHistory || [];
  for (var i = 0; i < arr.length; i++) {
    // 生效回合可能被 clamp 到更早回合，因此同时比对录入回合，避免同一轮重复弹出
    if (arr[i].round === state.currentRound) return true;
    if (arr[i].recordedAtRound === state.currentRound) return true;
  }
  return false;
}

/* v274：湖中女神每轮只记录第一次；本轮一旦记录过，所有录入入口统一拦截 */
function ladyRoundClaimedBlock() {
  if (!hasLadyClaimThisRound()) return false;
  toast('本轮湖中女神已记录，本轮不再重复记录', 'info');
  return true;
}

function shouldShowLadySpeechCard() {
  if (!state.ladyOfLakeEnabled || state.currentRound < 2 || state.ladyLakeHolder < 0 || hasLadyClaimThisRound()) return false;
  if (state.timerMode === 'all') return state._teamConfirmedPending;
  if (state.timerMode === 'per' && state.currentSpeakerIdx >= 0) {
    return state.speakerOrder[state.currentSpeakerIdx] === state.ladyLakeHolder;
  }
  return false;
}

function getPendingExcaliburFeedbacks() {
  var arr = state.excaliburHistory || [];
  var list = [];
  for (var i = 0; i < arr.length; i++) {
    var e = arr[i];
    /* v278：按要求改为「每轮记录上一轮持剑者的用剑情况」——
       ① 不再限制「必须已使用且填了目标」，未使用也要记（卡内直接标「未使用」）；
       ② 不再按发言计时（per）只对持剑者本人展示，改为发言环节常驻；
       ③ 已记录（feedbackRecorded）的不再重复出现。 */
    if (!e.feedbackRecorded && e.round < state.currentRound) list.push(e);
  }
  return list;
}

function buildLadySpeechCard() {
  evSelScopeBegin('lady-s');
  var holder = state.ladyLakeHolder;
  var h = '<div class="speech-info-card lady-card">';
  h += '<div class="speech-info-title">湖中女神声明</div>';
  h += '<div class="speech-info-sub">持有人：<strong>' + playerLabel(holder) + '</strong>。请在其发言时记录口述验人结果。</div>';
  h += evRoundPickerHtml({ kind: 'lady', cur: ladyRoundIdxForUi(), label: '本次查验计入', fn: 'setLadyRoundSelSpeech', args: [] });
  h += '<label class="speech-info-label">口述验人对象</label><select id="lady-speech-target" class="speech-info-select">';
  for (var i = 0; i < state.playerCount; i++) {
    if (i === holder) continue;
    h += '<option value="' + i + '">' + playerLabel(i) + '</option>';
  }
  h += '</select>';
  h += '<label class="speech-info-label">口述结果</label><select id="lady-speech-result" class="speech-info-select">';
  h += '<option value="good">好人</option><option value="evil">反方</option><option value="unknown">未说明</option><option value="refused">拒绝说明</option>';
  h += '</select>';
  h += '<input id="lady-speech-note" class="speech-info-input" placeholder="备注：记录原话或简述">';
  h += '<button class="btn small primary" onclick="saveLadySpeechClaim()">保存湖中女神声明</button>';
  h += '</div>';
  return h;
}

function saveLadySpeechClaim() {
  var holder = state.ladyLakeHolder;
  if (holder < 0) return;
  if (ladyRoundClaimedBlock()) return;  // v274：本轮只记录第一次
  /* v269：优先取内联卡的点选状态；老下拉卡（若仍存在）走 DOM 兜底 */
  var target = _ladyCheckSel.target;
  var result = _ladyCheckSel.result;
  var note = _ladyCheckSel.note || '';
  if (target === null || target === undefined || !result) {
    var targetEl = document.getElementById('lady-speech-target');
    var resultEl = document.getElementById('lady-speech-result');
    var noteEl = document.getElementById('lady-speech-note');
    if (!targetEl || !resultEl) return;
    target = parseInt(targetEl.value);
    result = resultEl.value;
    note = noteEl ? noteEl.value : '';
  }
  if (target === null || target === undefined || isNaN(target) || !result) return;
  if (target === holder) { toast('查验对象不能是持有人本人', 'warn'); return; }
  var speaker = (state.timerMode === 'per' && state.currentSpeakerIdx >= 0) ? state.speakerOrder[state.currentSpeakerIdx] : null;
  saveUndo();                        // v252：记录声明前建快照，手选回合可随撤销回退
  // 生效回合＝手选优先，否则按「录入时所在轮次 - 1」clamp 2~4
  var rec = { round: ladyRoundIdxForUi(), holder: holder, target: target, result: result, note: note, recordedAtRound: state.currentRound, recordedAtSpeaker: speaker };
  state.ladyLakeChecks.push(rec);
  state.ladyCheckHistory.push(rec);
  state.ladyLakeHolder = target;
  _ladyCheckSel = { target: null, result: null, note: '' };   // v269：录入完成复位点选状态
  clearEventRoundSel();              // v252：写入完成清空手选临时态
  toast('已记录湖中女神声明：' + playerLabel(holder) + ' → ' + playerLabel(target) + '：' + ladyClaimLabel(result));
  renderGame();
}

/* v278：王者之剑「用剑记录」卡 —— 记录的是每轮持剑者的用剑情况（不是湖中女神声明），
   视觉与「对局回顾」同一套：lady-ck 纸质卡 + sv-row 座位行 + 方向按钮点选。 */
var _exFbSel = {};          // v278：按轮次暂存「口述方向 / 备注」，点选刷新不丢
var EXCAL_DIR_OPTS = [['fail_to_success', '失败 → 成功'], ['success_to_fail', '成功 → 失败'], ['unknown', '未说明'], ['refused', '拒绝说明']];

function excalFbPick(round, dir) {
  var st = _exFbSel[round] || (_exFbSel[round] = { dir: '', note: '' });
  st.dir = (st.dir === dir) ? '' : dir;
  renderStepPanel();
}

function excalFbNoteTyped(round, el) {
  var st = _exFbSel[round] || (_exFbSel[round] = { dir: '', note: '' });
  st.note = el ? el.value : '';
}

function buildExcaliburFeedbackCard(rec) {
  var r = rec.round;
  var st = _exFbSel[r] || { dir: '', note: '' };
  var hNum = (typeof seatNumOfHolder === 'function') ? seatNumOfHolder(rec) : 0;
  if (!hNum && rec.holder !== null && rec.holder !== undefined && rec.holder >= 0) hNum = rec.holder + 1;
  var tNum = (typeof seatNumOfTarget === 'function') ? seatNumOfTarget(rec) : 0;
  if (!tNum && rec.target !== null && rec.target !== undefined && rec.target >= 0) tNum = rec.target + 1;
  var hName = rec.holderName || (hNum ? playerLabel(hNum - 1) : '待指定');
  var tName = rec.targetName || (tNum ? playerLabel(tNum - 1) : '');
  var isUsed = (rec.used === true);

  var h = '<div class="speech-info-card excalibur-card lady-ck si-excal">';

  /* ① 卡头：这张卡记的是「持剑者用剑情况」，不再写「湖中女神声明」 */
  h += '<div class="lady-ck-head">'
    + '<span class="lady-ck-title">王者之剑 · 用剑记录</span>'
    + '<span class="lady-ck-holder">第<b>' + (r + 1) + '</b>轮 持剑者</span>'
    + '</div>';
  h += '<div class="lady-ck-tip">持剑者 <b>' + (hNum ? (hNum + '号') : '待指定') + '</b> 的用剑情况'
    + '<span>每轮记录上一轮持剑者</span></div>';

  /* ② 座位行（对局回顾同款）：持剑者 → 使用目标 → 剑 → 已用/未使用 */
  h += '<div class="sv-block si-sv"><div class="sv-row">'
    + '<span class="sv-turn">第' + (r + 1) + '轮</span>';
  if (hNum) h += svSeatHTML(hNum, 'sv-leader', '持剑者 ' + hName);
  else h += '<span class="sv-seat sv-v-none" title="持剑者待指定">?</span>';
  h += '<span class="sv-arrow">\u2192</span>';
  if (tNum) h += svSeatHTML(tNum, '', '使用目标 ' + tName);
  else h += '<span class="sv-seat sv-v-none" title="使用目标待指定">?</span>';
  h += svSwordHTML({ text: '剑' + (hNum || ''), tip: '王者之剑：' + hName });
  h += '<span class="sv-fate ' + (isUsed ? 'sv-fate-ok' : 'sv-fate-no') + '">' + (isUsed ? '已用' : '未使用') + '</span>';
  h += '</div></div>';

  /* ③ 口述改变方向：按钮点选（再点一次取消），与湖女查验结果同一套交互 */
  var cur = st.dir || rec.claimedDirection || '';
  h += '<div class="lady-ck-label">持剑者口述改变方向'
    + (cur ? '<i>' + excaliburDirectionLabel(cur) + '</i>' : '')
    + ((!isUsed && !cur) ? '<i>未使用，可不选</i>' : '') + '</div>';
  h += '<div class="lady-ck-results si-dirs">';
  for (var i = 0; i < EXCAL_DIR_OPTS.length; i++) {
    h += '<button type="button" class="lady-ck-res si-dir' + (cur === EXCAL_DIR_OPTS[i][0] ? ' selected' : '') + '"'
      + ' onclick="excalFbPick(' + r + ',\'' + EXCAL_DIR_OPTS[i][0] + '\')">' + EXCAL_DIR_OPTS[i][1] + '</button>';
  }
  h += '</div>';

  /* ④ 备注 + 记录 */
  var noteVal = (typeof st.note === 'string' && st.note) ? st.note : (rec.note || '');
  h += '<input id="excalibur-feedback-note-' + r + '" class="speech-info-input lady-ck-note" placeholder="备注（可选，记录原话或简述）"'
    + ' value="' + String(noteVal).replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"'
    + ' oninput="excalFbNoteTyped(' + r + ',this)">';
  /* v278：未使用（没挥剑）时无需口述方向，可直接记录「未使用」；已使用时必须先点选方向 */
  var canSave = !!cur || !isUsed;
  h += '<button class="btn small primary lady-ck-save' + (canSave ? '' : ' is-disabled') + '"'
    + (canSave ? '' : ' disabled') + ' onclick="saveExcaliburFeedback(' + r + ')">记录持剑者用剑情况</button>';
  h += '</div>';
  return h;
}

function saveExcaliburFeedback(round) {
  var rec = getExcaliburRecord(round);
  if (!rec) return;
  var st = _exFbSel[round] || null;
  var dirEl = document.getElementById('excalibur-feedback-dir-' + round);   // 兼容旧下拉卡
  var noteEl = document.getElementById('excalibur-feedback-note-' + round);
  /* v278：方向优先取按钮点选状态 */
  var _dir = (st && st.dir) ? st.dir : (dirEl ? dirEl.value : '');
  /* v278：未使用（没挥剑）的持剑者允许不选方向直接记录；已使用的必须先选方向 */
  if (!_dir && rec.used === true) { toast('请先点选持剑者口述改变方向'); return; }
  rec.claimedDirection = _dir;
  rec.note = noteEl ? noteEl.value : ((st && st.note) || '');
  rec.feedbackRecorded = true;
  rec.feedbackRound = state.currentRound;
  rec.feedbackSpeaker = (state.timerMode === 'per' && state.currentSpeakerIdx >= 0) ? state.speakerOrder[state.currentSpeakerIdx] : null;
  rec.feedbackAt = Date.now();
  toast('已记录第' + (round + 1) + '轮持剑者用剑情况：' + (_dir ? excaliburDirectionLabel(_dir) : '未使用'));
  renderGame();
}

/* v269：湖中女神查验信息卡 —— 常驻在发言环节下方；查验对象点号码选、查验结果点按钮选 */
var _ladyCheckSel = { target: null, result: null, note: '' };
var LADY_RESULT_OPTS = [['good', '好人'], ['evil', '反方'], ['skip', '不报'], ['unknown', '未说明'], ['refused', '拒绝说明']];

function ladyCheckPickTarget(idx) {
  _ladyCheckSel.target = (_ladyCheckSel.target === idx) ? null : idx;
  renderStepPanel();
}

function ladyCheckPickResult(v) {
  _ladyCheckSel.result = (_ladyCheckSel.result === v) ? null : v;
  renderStepPanel();
}

function ladyCheckNoteTyped(el) {
  _ladyCheckSel.note = el ? el.value : '';
}

function buildLadyCheckInfoCard() {
  evSelScopeBegin('lady-s');
  var holder = state.ladyLakeHolder;
  var sel = _ladyCheckSel || { target: null, result: null, note: '' };
  var hist = state.ladyCheckHistory || [];
  var _claimed = hasLadyClaimThisRound();   // v274：本轮是否已记录（已记录则收起录入区）
  var i, k;
  var h = '<div class="speech-info-card lady-card lady-ck">';

  /* ① 卡头：标题 + 持有人徽标 + 归属回合提示 */
  h += '<div class="lady-ck-head">'
    + '<span class="lady-ck-title">湖中女神查验</span>'
    + '<span class="lady-ck-holder">持有 <b>' + (holder >= 0 ? playerLabel(holder) : '未指定') + '</b></span>'
    + '</div>';
  h += '<div class="lady-ck-tip">计入 <b>第' + (ladyRoundIdxForUi() + 1) + '轮结束前</b>'
    + '<span>查验后头衔传递给被查验者</span></div>';

  /* ② 查验对象：点号码选择（再点一次取消） */
  if (_claimed) {
    /* v274：本轮已记录第一次，收起录入区，仅保留已记录查验与撤销入口 */
    h += '<div class="lady-ck-tip" style="color:var(--gold-light)">本轮已记录，本轮不再重复记录（如需重填请在下方撤销）</div>';
  }
  if (!_claimed) {
  h += '<div class="lady-ck-label">查验对象'
    + ((sel.target !== null && sel.target !== undefined) ? '<i>已选 ' + playerLabel(sel.target) + '</i>' : '')
    + '</div>';
  h += '<div class="lady-ck-seats">';
  var seatCnt = 0;
  for (i = 0; i < state.playerCount; i++) {
    if (i === holder) continue;
    seatCnt++;
    var nm = (state.playerNames && state.playerNames[i]) ? String(state.playerNames[i]) : '';
    h += '<button type="button" class="lady-ck-seat' + (sel.target === i ? ' selected' : '') + '"'
      + ' onclick="ladyCheckPickTarget(' + i + ')">'
      + '<span class="lady-ck-seat-no">' + (i + 1) + '号</span>'
      + '<span class="lady-ck-seat-name">' + (nm || '—') + '</span>'
      + '</button>';
  }
  if (!seatCnt) h += '<div class="lady-ck-empty">暂无可查验号位</div>';
  h += '</div>';

  /* ③ 查验结果：五档按钮 */
  h += '<div class="lady-ck-label">查验结果</div>';
  h += '<div class="lady-ck-results">';
  for (i = 0; i < LADY_RESULT_OPTS.length; i++) {
    h += '<button type="button" class="lady-ck-res r-' + LADY_RESULT_OPTS[i][0]
      + (sel.result === LADY_RESULT_OPTS[i][0] ? ' selected' : '') + '"'
      + ' onclick="ladyCheckPickResult(\'' + LADY_RESULT_OPTS[i][0] + '\')">' + LADY_RESULT_OPTS[i][1] + '</button>';
  }
  h += '</div>';

  /* ④ 备注 + 记录 */
  h += '<input id="lady-ck-note" class="speech-info-input lady-ck-note" placeholder="备注（可选，记录原话或简述）"'
    + ' value="' + String(sel.note || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '" oninput="ladyCheckNoteTyped(this)">';
  var canSave = (sel.target !== null && sel.target !== undefined && !!sel.result && holder >= 0);
  h += '<button class="btn small primary lady-ck-save' + (canSave ? '' : ' is-disabled') + '"'
    + (canSave ? '' : ' disabled') + ' onclick="saveLadySpeechClaim()">记录本次查验</button>';
  }  /* v274：录入区结束 */

  /* ⑤ 已记录查验：按查验序号归属回合，可逐条撤销 */
  if (hist.length) {
    h += '<div class="lady-ck-hist">';
    h += '<div class="lady-ck-hist-title">已记录查验 <b>' + hist.length + '</b> 次</div>';
    for (k = 0; k < hist.length; k++) {
      var hc = hist[k] || {};
      var _hn = (hc.holder != null && hc.holder >= 0) ? playerLabel(hc.holder) : '?号';
      var _tn = (hc.target != null && hc.target >= 0) ? playerLabel(hc.target) : '?号';
      h += '<div class="lady-ck-hist-row">'
        + '<span class="lady-ck-badge">第' + (ladyRoundIdxBySeq(k) + 1) + '轮</span>'
        + '<span class="lady-ck-flow">' + _hn + '<i>→</i>' + _tn + '</span>'
        + '<span class="lady-ck-res-chip c-' + (hc.result || 'unknown') + '">' + ladyClaimLabel(hc.result) + '</span>'
        + '<button type="button" class="lady-ck-undo" onclick="undoLadyCheckBySeq(' + k + ')">撤销</button>'
        + '</div>';
    }
    h += '</div>';
  }

  h += '</div>';
  return h;
}

function buildSpeechPhaseInfoPanel() {
  if (!state._teamConfirmedPending) return '';
  /* v268：发言环节不再依赖计时模式，湖女查验信息与待填写的用剑反馈常驻展示 */
  var cards = [];
  var pendingCnt = 0;   // v274：本轮已记录的湖女卡只作展示，不计入「待处理」
  /* v286：湖中女神记录保存后不再展示该卡（上方「当前湖中女神」区块已有状态）；
     湖女与王者之剑两张卡都记录完 → 整块「发言阶段信息记录」自动隐藏 */
  if (state.ladyOfLakeEnabled && state.currentRound >= 2 && state.ladyLakeHolder >= 0 && !hasLadyClaimThisRound()) {
    cards.push(buildLadyCheckInfoCard());
    pendingCnt++;
  }
  var exs = getPendingExcaliburFeedbacks();
  for (var i = 0; i < exs.length; i++) cards.push(buildExcaliburFeedbackCard(exs[i]));
  pendingCnt += exs.length;
  if (!cards.length) return '';
  /* v278：外壳改成「对局回顾」同款 review-card（rc-header 标题栏 + rc-body 常开），
     不再用旧的 speech-info-panel 标题行；卡片本体仍是 lady-ck 纸质卡 */
  return '<div class="review-card si-panel">'
    + '<div class="rc-header si-head"><span class="rc-title">发言阶段信息记录'
    + (pendingCnt > 0 ? '（待处理 ' + pendingCnt + ' 项）' : '') + '</span></div>'
    + '<div class="rc-body open si-body">' + cards.join('') + '</div>'
    + '</div>';
}

/* v278：记录框渲染到 #speech-info-area ——「当前湖中女神」下方、「第N轮 进行中」上方 */
/* v285：容器兜底 —— 万一 index.html 还是旧缓存没有 #speech-info-area，运行时补建，
   避免 getId 取到 null 后直接 return，导致湖女查验 / 王者之剑反馈整块「不见了」。 */
function ensureSpeechInfoArea() {
  var el = document.getElementById('speech-info-area');
  if (el) return el;
  el = document.createElement('div');
  el.id = 'speech-info-area';
  var side = document.querySelector('#page-game .game-side');
  if (side && side.parentNode) {
    side.parentNode.insertBefore(el, side.nextSibling);
  } else {
    var pg = document.getElementById('page-game');
    if (pg) pg.appendChild(el);
    else return null;
  }
  return el;
}
function renderSpeechPhaseInfoPanel() {
  var el = ensureSpeechInfoArea();
  if (!el) return;
  var html = buildSpeechPhaseInfoPanel();
  el.innerHTML = html;
  el.style.display = html ? 'block' : 'none';
}

/* ==================== TIMER ==================== */
function renderTimerDisplay() {
  var el = $('timer-display');
  if (!el) return;
  // v211：暂停中即使 timerInterval 为 null 也要保持显示（暂停/继续按钮可操作）
  if (state.timerMode === 'off' || (state.timerInterval === null && !state._timerUserPaused)) {
    el.style.display = 'none';
    return;
  }
  el.style.display = 'block';
  var remain = Math.max(0, Math.round(state.timerRemaining || 0));
  var mins = Math.floor(remain / 60);
  var secs = remain % 60;
  var displayStr = (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
  $('timer-value').textContent = displayStr;

  var lbl = (state.timerMode === 'all') ? '全体发言计时' : '当前发言计时';
  if (state._timerUserPaused) lbl += '（已暂停）';
  $('timer-label').textContent = lbl;

  var spkEl = $('timer-speaker-name');
  if (spkEl) {
    if (state.timerMode === 'per' && state.currentSpeakerIdx >= 0 && state.currentSpeakerIdx < state.speakerOrder.length) {
      var spk = state.speakerOrder[state.currentSpeakerIdx];
      spkEl.textContent = '当前发言：' + playerLabel(spk);
      spkEl.style.display = 'block';
    } else {
      spkEl.style.display = 'none';
    }
  }

  // v211：暂停状态优先（暂停时不再警告闪动），其余保持 v202 的 running / warning 语义
  var cls = 'timer-display';
  if (state._timerUserPaused) {
    cls += ' paused';
  } else if (remain > 0 && remain <= 10) {
    cls += ' warning';
  } else if (remain > 0) {
    cls += ' running';
  }
  el.className = cls;
  _timerSyncControls();
}

/* ==================== v211：发言计时器运行时调整 / 暂停继续 ==================== */
var TIMER_MIN_ROUND_SEC = 5;
var TIMER_MAX_ROUND_SEC = 1800;

// 本局计时秒数：开局由 state.timerSeconds 快照到 _roundTimerSeconds，
// 游戏内调整只写这里，不回写设置页默认值（下局仍用设置页配置）
function timerRoundSeconds() {
  var s = state._roundTimerSeconds;
  if (!s || s < 1) {
    // 懒初始化：未经过 doStartGame 的路径沿用设置页时长并登记为本局时长
    s = state.timerSeconds;
    if (!s || s < 1) s = 300;
    state._roundTimerSeconds = s;
  }
  return s;
}

function _timerClampSeconds(sec) {
  var v = Math.round(Number(sec));
  if (!isFinite(v)) v = timerRoundSeconds();
  if (v < TIMER_MIN_ROUND_SEC) v = TIMER_MIN_ROUND_SEC;
  if (v > TIMER_MAX_ROUND_SEC) v = TIMER_MAX_ROUND_SEC;
  return v;
}

function _timerFmtSeconds(sec) {
  var s = Math.max(0, Math.round(sec));
  if (s < 60) return s + '秒';
  var m = Math.floor(s / 60), r = s % 60;
  return m + '分' + (r > 0 ? r + '秒' : '');
}

// 当前剩余秒数：运行中按墙钟计算，暂停中直接使用 timerRemaining
function _timerRemainingNow() {
  if (state._timerUserPaused) return Math.max(0, Math.round(state.timerRemaining || 0));
  if (state.timerInterval && state._timerEnd) return Math.max(0, Math.ceil((state._timerEnd - Date.now()) / 1000));
  return Math.max(0, Math.round(state.timerRemaining || 0));
}

function _timerSyncControls() {
  var pauseBtn = document.getElementById('timer-pause-btn');
  if (pauseBtn) {
    pauseBtn.textContent = state._timerUserPaused ? '继续' : '暂停';
    pauseBtn.className = 'btn small' + (state._timerUserPaused ? ' primary' : '');
  }
  var input = document.getElementById('timer-round-input');
  if (input && document.activeElement !== input) {
    input.value = timerRoundSeconds();
  }
}

function _timerShowControls() {
  var btnRow = document.getElementById('timer-btns');
  if (btnRow) btnRow.hidden = false;
  _timerSyncControls();
}

// 计时核心：按给定总秒数重建墙钟与 interval
// opts.keepCues=true 时不重置语音提示标记，避免暂停/继续后 30 秒与最后 10 秒提示重复播放
function _timerRun(seconds, opts) {
  // v236：本函数几乎都由点击回调同步触发，借此在手势栈内解锁倒计时音频元素
  try { if (typeof nvCountdownUnlock === 'function') nvCountdownUnlock(); } catch (eUnlock) {}
  // v242：计时一开始就预热「三十秒」，避免到点才去 fetch（弱网下首播要等）
  try { if (typeof nvCountdownPrefetchText === 'function') nvCountdownPrefetchText(NV_CD_WARN30_TEXT); } catch (ePf30) {}
  opts = opts || {};
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  var sec = Math.max(1, Math.round(Number(seconds) || 0));
  // Serial guard：递增后旧 interval 下一次 tick 立即退出
  state._timerSerial = (state._timerSerial || 0) + 1;
  var mySerial = state._timerSerial;
  state._timerEnd = Date.now() + sec * 1000; // wall-clock end time
  state.timerRemaining = sec;
  state._timerTotalSec = sec; // v291：本轮计时总长，用于判断要不要播「十秒」
  state._timerEndFired = false;
  if (!opts.keepCues) {
    // v202 P0：剩余 30 秒提示每轮只触发一次（本局时长本就不足 30 秒时不补提示）
    state._timerWarnFired = (sec <= 30);
    // v242：30 秒语音提示每轮重置；时长 ≥30 秒的计时都会在剩余 30 秒播一次「三十秒」（不足 30 秒不补播）
    state._timerSpeak30Fired = (sec < 30);
    // v202 P0：最后 10 秒提示同样每次计时开始重置
    state._timerWarnFinalFired = false;
    // v234：语音倒数进度重置（keepCues 时保留，暂停后继续不重复播报同一秒）
    state._timerCdSpoken = 0;
    // v289：剩余 10 秒的「十」提醒同样每轮只播一次
    state._timerCdTenFired = false;
  }
  _timerShowControls();
  state.timerInterval = setInterval(function() {
    // Bail out immediately if this interval has been superseded (e.g. by stopTimer
    // incrementing serial to kill orphan intervals from confirmTeam double-click)
    if (state._timerSerial !== mySerial) return;
    var remaining = Math.max(0, Math.ceil((state._timerEnd - Date.now()) / 1000));
    state.timerRemaining = remaining;
    renderTimerDisplay();
    // v241：发言阶段剩余 30 秒语音提示「三十秒」，每轮计时只播一次
    // 语音播报成功时不叠加下面的提示音；播报失败（无 TTS / 被拦截）才补一声提示音
    if (!state._timerSpeak30Fired && remaining > 0 && remaining <= 30) {
      state._timerSpeak30Fired = true;
      var spoke30 = false;
      try { spoke30 = nvCountdownSayText(NV_CD_WARN30_TEXT); } catch (eW30) { spoke30 = false; }
      if (!spoke30) { try { nvTimerCue('warn'); } catch (eW31) {} }
      state._timerWarnFired = true;
    }
    // v202 P0：逐人模式下每个发言人不预告 30 秒，只在最后 10 秒提示一次
    if (state.timerMode !== 'per' && !state._timerWarnFired && remaining > 0 && remaining <= 30) {
      state._timerWarnFired = true;
      try { nvTimerCue('warn'); } catch (eW) {}
    }
    if (state.timerMode === 'per' && !state._timerWarnFinalFired && remaining > 0 && remaining <= 10) {
      state._timerWarnFinalFired = true;
      // v234：最后 10 秒改由语音逐秒倒数接管，这里只保留震动，避免提示音与数字播报叠在一起
      try { nvTimerCueVibrate(); } catch (eW) {}
    }
    // v291：剩余 10 秒提醒「十秒」，每轮只播一次。
    // 旧写法写死 remaining === 10：interval 被阻塞（解码音频/切后台回来）时正好跳过 10 这一拍，这条播报就整轮丢失，
    // 因此改为「进入 10 秒区间的第一次命中」；同时用本轮总长兜底，短计时（<10 秒）不报「十秒」。
    if (!state._timerCdTenFired && remaining > NV_CD_FROM && remaining <= 10 && (state._timerTotalSec || 0) >= 10) {
      state._timerCdTenFired = true;
      try { nvCountdownSayText(NV_CD_TEN_TEXT); } catch (eT10) {}
    }
    // v289：倒数改为最后 3 秒「三、二、一」，语速放慢，每秒只播一次
    if (remaining > 0 && remaining <= NV_CD_FROM && state._timerCdSpoken !== remaining) {
      state._timerCdSpoken = remaining;
      try { nvCountdownSay(remaining, NV_CD_SLOW_RATE); } catch (eCd) {}
    }
    if (remaining <= 0 && !state._timerEndFired) {
      state._timerEndFired = true;
      // v234：到点前掐掉可能还在响的倒数尾音，避免与结束提示音重叠
      try { if (state._timerCdAudio) { state._timerCdAudio.pause(); state._timerCdAudio = null; } } catch (eP) {}
      try { nvCountdownStopBuffer(); state._cdTtsActive = false; } catch (ePB) {}
      stopTimer();
      // v291：到点不再出任何提示音（原来的三连「嘀嘀嘀」与结束「叮」都去掉），只保留震动。
      // 原因：三、二、一的尾音还没落，提示音紧跟着响，被听成一串没意义的嘀嘀声。
      try { nvTimerCueVibrate(); } catch (eC) {}
      toast('计时结束！', 'warn');
      if (state.timerMode === 'per' && state.currentSpeakerIdx >= 0) {
        /* v289：逐人模式下到点即结束当前发言人（含最后一位队长的发言） */
        window._undoSpeakEndTimeout = setTimeout(function() { speakEnd(); }, 800);
      } else if (state._teamConfirmedPending) {
        window._undoTransitionTimeout = setTimeout(function() { transitionToVotes(); }, 800);
      }
      return; // 防止 stopTimer 后代码继续执行
    }
  }, 250);
  renderTimerDisplay();
}

/* ---------- v254：后台恢复时重锚计时基准，避免跳秒漏播 10、9、8 ---------- */
// 根因：计时用墙钟（_timerEnd）算剩余秒数，页面切后台后 setInterval 被 iOS 节流/挂起，
// 回前台第一跳可能从 11 秒直接跳到 8 秒，那 10、9 就永远不会被播报，显示也跟着跳。
// 现在：隐藏时记下「隐藏前剩余」，回前台若发现跳掉超过 1 秒，就按隐藏前的剩余秒数重新锚定
// 结束时刻，并允许当前秒重播一次，保证倒数逐秒连续。
var NV_TIMER_HIDDEN_AT = 0;
var NV_TIMER_HIDDEN_REMAIN = -1;

function _timerOnHidden() {
  NV_TIMER_HIDDEN_AT = 0;
  NV_TIMER_HIDDEN_REMAIN = -1;
  if (!state.timerInterval || !state._timerEnd || state._timerUserPaused) return;
  NV_TIMER_HIDDEN_AT = Date.now();
  NV_TIMER_HIDDEN_REMAIN = Math.max(0, Math.ceil((state._timerEnd - NV_TIMER_HIDDEN_AT) / 1000));
}

function _timerOnVisible() {
  var hiddenAt = NV_TIMER_HIDDEN_AT;
  var remainBefore = NV_TIMER_HIDDEN_REMAIN;
  NV_TIMER_HIDDEN_AT = 0;
  NV_TIMER_HIDDEN_REMAIN = -1;
  if (!hiddenAt || remainBefore < 0) return;
  if (!state.timerInterval || !state._timerEnd || state._timerUserPaused) return;
  var remainNow = Math.max(0, Math.ceil((state._timerEnd - Date.now()) / 1000));
  // 允许 1 秒误差（前后台切换本身耗时），跳掉更多才修正
  if (remainNow >= remainBefore - 1) return;
  state._timerEnd = Date.now() + remainBefore * 1000;
  state.timerRemaining = remainBefore;
  state._timerCdSpoken = 0; // 允许把当前秒重新播一次，避免漏掉 3/2/1
  state._timerCdTenFired = false;
  try { renderTimerDisplay(); } catch (eR) {}
}

(function () {
  if (typeof document === 'undefined') return;
  try {
    document.addEventListener('visibilitychange', function () {
      try {
        if (document.hidden) _timerOnHidden();
        else _timerOnVisible();
      } catch (e0) {}
    }, true);
  } catch (e1) {}
})();

// v211：修改本轮计时——写入本局设置（后续轮次与后续发言人沿用），并立即按新时长重算
function applyRoundTimerSeconds(sec) {
  if (state.timerMode === 'off') return;
  var v = _timerClampSeconds(sec);
  state._roundTimerSeconds = v;
  if (state._timerUserPaused) {
    // 暂停中：只同步剩余秒数，继续后按新剩余时间计时
    state.timerRemaining = v;
    _timerShowControls();
    renderTimerDisplay();
    toast('本轮时长已改为 ' + _timerFmtSeconds(v) + '（暂停中，点「继续」后生效）');
    return;
  }
  _timerRun(v);
  toast('本轮时长已改为 ' + _timerFmtSeconds(v) + '，本局后续沿用');
}

// v211：快捷 ±30s（基于当前剩余时间，避免运行中反复跳动）
function adjustRoundTimer(delta) {
  if (state.timerMode === 'off') return;
  var cur = _timerRemainingNow();
  applyRoundTimerSeconds(cur + Number(delta || 0));
}

// v211：输入框修改本轮时长（秒）
function applyTimerRoundInput() {
  var input = document.getElementById('timer-round-input');
  if (!input) return;
  var val = parseInt(input.value, 10);
  if (isNaN(val)) { _timerSyncControls(); return; }
  applyRoundTimerSeconds(val);
  _timerSyncControls();
}

function pauseTimer() {
  if (state.timerMode === 'off') return;
  if (state._timerUserPaused) return;
  var rem = _timerRemainingNow();
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  // 递增 serial，作废可能存在的孤儿 interval
  state._timerSerial = (state._timerSerial || 0) + 1;
  state._timerEnd = 0;
  state._timerUserPaused = true;
  state.timerRemaining = rem;
  _timerShowControls();
  renderTimerDisplay();
}

function resumeTimer() {
  if (!state._timerUserPaused) return;
  var rem = Math.max(1, Math.round(state.timerRemaining || 0));
  state._timerUserPaused = false;
  // v211：沿用剩余秒数继续计时；保持语音提示标记，避免 30 秒 / 最后 10 秒提示重复播放
  _timerRun(rem, { keepCues: true });
}

function toggleTimerPause() {
  if (state._timerUserPaused) resumeTimer();
  else pauseTimer();
}

function startTimer() {
  // 弹窗显示期间不启动计时器，由 resumePerSpeakerTimer 接管
  if (state._modalPausedTimer) return;
  // v211：用户手动暂停中，任何自动启动（含弹窗关闭后的恢复）都不得把计时重新拉起来
  if (state._timerUserPaused) {
    _timerShowControls();
    renderTimerDisplay();
    return;
  }
  stopTimer();
  if (state.timerMode === 'off') return;
  _timerRun(timerRoundSeconds());
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  // Bump serial to invalidate any orphan intervals (created when timerInterval
  // was nulled without clearInterval, e.g. confirmTeam double-click).
  // The next tick of an orphan interval will see serial mismatch and bail out.
  state._timerSerial = (state._timerSerial || 0) + 1;
  state._timerEnd = 0;
  var el = $('timer-display');
  if (el) el.style.display = 'none';
  var btnRow = document.getElementById('timer-btns');
  if (btnRow) btnRow.hidden = true;
}

function speakEnd() {
  if (state.timerMode === 'all') {
    endAllSpeak();
    return;
  }
  if (state.currentSpeakerIdx < 0) return;
  var speaker = state.speakerOrder[state.currentSpeakerIdx];
  // v211：切换到下一位发言人视为新一轮，解除暂停
  state._timerUserPaused = false;
  var elapsed = (state.timerMode === 'all') ? 0 : Math.max(0, timerRoundSeconds() - state.timerRemaining);
  state.speakTimes[speaker] = (state.speakTimes[speaker] || 0) + elapsed;
  stopTimer();
  if (state.currentSpeakerIdx < state.speakerOrder.length - 1) {
    state.currentSpeakerIdx++;
    state.timerRemaining = timerRoundSeconds();
    /* v289：仅逐人计时模式展示倒计时控件；计时关闭时用面板按钮手动推进 */
    if (state.timerMode === 'per') {
      var el = $('timer-display');
      if (el) el.style.display = 'block';
      var btnRow = document.getElementById('timer-btns');
      if (btnRow) btnRow.hidden = false;
    }
    renderTimerDisplay();
    renderStepPanel();
    showPerSpeakerModals();
    if (state.timerMode === 'per') startTimer();
  } else {
    /* v289：最后一位（队长）发言结束 -> 队长可调整上车名单，确认后直接进入投票 */
    if (state._teamConfirmedPending) {
      enterLeaderTeamAdjust();
    } else {
      state.currentSpeakerIdx = -1;
      state.speakerOrder = [];
      toast('所有玩家发言结束');
    }
  }
}

function endAllSpeak() {
  // v211：结束全体发言，解除暂停状态
  state._timerUserPaused = false;
  stopTimer();
  state.speakerOrder = [];
  state.currentSpeakerIdx = -1;
  state.speakTimes = {};
  var el = $('timer-display');
  if (el) el.style.display = 'none';
  var btnRow = document.getElementById('timer-btns');
  if (btnRow) btnRow.hidden = true;
  toast('已结束所有玩家发言');
  if (state._teamConfirmedPending) {
    window._undoTransitionTimeout = setTimeout(function() { transitionToVotes(); }, 500);
  }
}

function resetTimer() {
  // v211：重置为本轮时长（含本局内已调整的时长），并解除暂停
  state._timerUserPaused = false;
  stopTimer();
  state.timerRemaining = timerRoundSeconds();
  startTimer();
}

function ensureAudioContext() {
  if (!window._audioCtx) {
    try {
      window._audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch(e) { return; }
  }
  if (window._audioCtx.state === 'suspended') {
    window._audioCtx.resume();
  }
}

function playBeepSound() {
  try {
    if (!window._audioCtx) return;
    var ctx = window._audioCtx;
    if (ctx.state === 'suspended') ctx.resume();
    // Play 3 repetitions of a louder, longer dual-tone beep
    for (var rep = 0; rep < 3; rep++) {
      var t0 = ctx.currentTime + rep * 0.6;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'square';
      osc.frequency.value = 440;
      gain.gain.setValueAtTime(0.8, t0);
      gain.gain.exponentialRampToValueAtTime(0.01, t0 + 0.35);
      osc.start(t0);
      osc.stop(t0 + 0.35);
      var osc2 = ctx.createOscillator();
      var gain2 = ctx.createGain();
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.type = 'square';
      osc2.frequency.value = 880;
      gain2.gain.setValueAtTime(0.8, t0 + 0.05);
      gain2.gain.exponentialRampToValueAtTime(0.01, t0 + 0.4);
      osc2.start(t0 + 0.05);
      osc2.stop(t0 + 0.4);
    }
  } catch(e) {}
}

/* ==================== v202 P0：计时震动与提示音 ==================== */
// 低音量程序化合成提示音：不引入任何外部音频文件/ base64，复用既有AudioContext 解锁机制
// v287：提示音改走 <audio> 媒体通道。iPhone 上 WebAudio 在静音开关打开、或被来电/Siri 打断后
// 会出现「state 显示 running 但实际不出声」的情况，媒体通道不受影响，优先用它。
var NV_CUE_WAV_DATA = {
  warn: 'data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YUAGAAAAAJgAEAKZAzQEIgM5ABL85vc39U/1wfgZ/9wG5A3xEV8RugsIAp/2luz05sbnbu9k/HoLphgTID0fwRWhBdryauIt2uDbEOfP+HAMzRyZJYQk1xlgCLb0A+Sq2iHbSOV09iEKJhsJJTElkxu2Cgr3t+VN24famuMj9MkHZBlUJLclMh0BDWb5h+cV3BPaCeLe8WkFiBd5IxgmtB5AD8r7b+kB3cbZluCn7wMDlRV7IlImGCBuETH+besR3p/ZQ9+B7ZoAixNaIWYmWiGLE5oAge1D35/ZEd5t6zH+bhEYIFImeyKVFQMDp++W4MbZAd1v6cr7QA+0HhgmeSOIF2kF3vEJ4hPaFdyH52b5AQ0yHbclVCRkGckHI/Sa44faTdu35Qr3tgqTGzElCSUmGyEKdPZI5SHbqtoD5Lb0YAjXGYQkmSXNHHAMz/gQ5+DbLdpq4m7yAQYCGLMjBCZXHrEOMPvy6MPc1tnw4DPwnQMUFr4iRybCH+QQl/3s6srdpdmV3wnuNAEQFKYhZCYNIQYTAAD67PPenNla3vDrzP73EWsgWyY2IhQVaQIc7z7gudlC3ezpY/zNDxAfKiY9Iw4X0ARP8anh/NlN3P7n//mSDZYd0yUgJPAYMQeQ8zPjZ9p82ynmoPdKC/0bViXfJLgajAnf9drk99rP2m3kSvX2CEkasyR5JWYc3Qs3+JzmrNtJ2s7i//KaBnkY6yPtJfcdIg6X+njoh9zo2UzhwPA2BJEW/yI6JmofWRD9/Gvqhd2u2ejfku7PAZMU7yFhJr0gfxJm/3Xspt6a2abedexm/38SvSBhJu8hkxTPAZLu6N+u2YXda+r9/FkQah86Jv8ikRY2BMDwTOHo2YfceOiX+iIO9x3tJesjeRiaBv/yzuJJ2qzbnOY3+N0LZhx5JbMkSRr2CEr1beTP2vfa2uTf9YwJuBrfJFYl/RtKC6D3KeZ822faM+OQ8zEH8BggJNMllh2SDf/5/udN3PzZqeFP8dAEDhc9IyomEB/ND2P87OlC3bnZPuAc72kCFBU2IlsmayD3Ecz+8Ota3pzZ89767AAABhMNIWQmpiEQFDQBCe6V36XZyt3s6pf95BDCH0cmviIUFp0DM/Dw4NbZw9zy6DD7sQ5XHgQmsyMCGAEGbvJq4i3a4NsQ58/4cAzNHJklhCTXGWAItvQD5KraIdtI5XT2IQomGwklMSWTG7YKCve35U3bh9qa4yP0yQdkGVQktyUyHQENZvmH5xXcE9oJ4t7xaQWIF3kjGCa0HkAPyvtv6QHdxtmW4KfvAwOVFXsiUiYYIG4RMf5t6xHen9lD34HtmgCLE1ohZiZaIYsTmgCB7UPfn9kR3m3rMf5uERggUiZ7IpUVAwOn75bgxtkB3W/pyvtAD7QeGCZ5I4gXaQXe8QniE9oV3IfnZvkBDTIdtyVUJGQZyQcj9Jrjh9pN27flCve2CpMbMSUJJSYbIQp09kjlIduq2gPktvRgCNcZhCSZJc0ccAzP+BDn4Nst2mribvIBBgIYsyMEJlcesQ4w+/Low9zW2fDgM/CdAxQWviJHJsIf5BCX/ezqyt2l2ZXfCe40ARAUpiFkJg0hBhMAAPrs896c2Vre8OvM/vcRayBbJjYiFBVpAhzvPuC52ULd7Olj/M0PEB8qJj0jDhfQBE/xqeH82U3c/uf/+ZINlh3TJSAk8BgxB5DzM+Nn2nzbKeag90oL/RtWJd8kuBqMCd/12uT32s/abeRK9fYISRqzJHklZhzdCzf4nOas20nazuL/8poGeRjrI+0l9x0iDpf6eOiH3OjZTOHA8DYEkRb/Ijomah9ZEP38a+qF3a7Z6N+S7s8BkxTvIWEmvSB/Emb/deym3prZpt517Gb/fxK9IGEm7yGTFM8Bku7o367Zhd1r6v38WRBqHzom/yKRFjYEwPBM4ejZh9x46Jf6Ig73He0l6yN5GJoG//LO4knaPtxn55X4HwsuGvUhryAAF7QH9/Yr6cjhfeLK6j/4KQefE4AaQBo+E5YHgfpy7y3pF+nm7tD4DASjDTETgRPLDpMGMP0g9WLw9++t80P6zgFJCB0Mhgy1CbAE/P4j+lH3CPcO+ZL8cwCfA1gFZAUNBPcB5P9v/ub9NP74/rT/',
  end: 'data:audio/wav;base64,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'
};
function nvCueEl() {
  if (state._cueEl) return state._cueEl;
  if (typeof window.Audio !== 'function') return null;
  try { state._cueEl = new window.Audio(); state._cueEl.preload = 'auto'; } catch (e) { state._cueEl = null; }
  return state._cueEl;
}
// 在真实手势栈内用静音段解锁该元素，否则非手势下的 play() 会被 iOS 拒绝
function nvCueUnlock() {
  var el = nvCueEl();
  if (!el) return;
  if (state._cueUnlocked || state._cueUnlocking) return;
  state._cueUnlocking = true;
  try {
    el.onended = null;
    el.onerror = null;
    el.src = (typeof NV_AU_SILENT === 'string') ? NV_AU_SILENT : '';
    if (!el.src) { state._cueUnlocking = false; return; }
    el.volume = 0.001;
    var p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(function () {
        state._cueUnlocked = true;
        state._cueUnlocking = false;
        el.volume = 1;
        try { el.pause(); } catch (e) {}
      }).catch(function (err) {
        state._cueUnlocking = false;
        if (err && err.name === 'NotAllowedError') state._cueUnlocked = false;
      });
    } else {
      state._cueUnlocked = true;
      state._cueUnlocking = false;
      el.volume = 1;
    }
  } catch (e0) { state._cueUnlocking = false; }
}
function nvTimerCueToneMedia(kind) {
  var el = nvCueEl();
  if (!el) return false;
  var src = NV_CUE_WAV_DATA[kind === 'end' ? 'end' : 'warn'];
  if (!src) return false;
  try {
    el.onended = null;
    el.onerror = null;
    el.src = src;
    el.volume = 1;
    var p = el.play();
    if (p && typeof p.then === 'function') {
      // 元素未解锁/被拒时再退回 WebAudio，避免这一次提示音彻底没声
      p.catch(function () { try { nvTimerCueToneWebAudio(kind); } catch (e) {} });
    }
    return true;
  } catch (e) { return false; }
}
function nvTimerCueTone(kind) {
  if (nvTimerCueToneMedia(kind)) return;
  nvTimerCueToneWebAudio(kind);
}
function nvTimerCueToneWebAudio(kind) {
  try {
    if (typeof ensureAudioContext === 'function') ensureAudioContext();
    var ctx = window._audioCtx;
    if (!ctx) return;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e0) {} }
    // warn：剩余30 秒单声短提示；end：到点两声短提示（音高下行）
    var seq = (kind === 'end')
      ? [{ f: 660, at: 0, dur: 0.12 }, { f: 440, at: 0.16, dur: 0.18 }]
      : [{ f: 660, at: 0, dur: 0.10 }];
    for (var i = 0; i < seq.length; i++) {
      var it = seq[i];
      var t0 = ctx.currentTime + it.at;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = it.f;
      // 低音量（峰值 0.08）：不压过背景乐与夜间播报
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.08, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + it.dur);
      osc.start(t0);
      osc.stop(t0 + it.dur + 0.02);
    }
  } catch (e) { /* 静默降级：无 AudioContext 时不影响计时 */ }
}


// 震动：不支持的浏览器（iOS Safari）静默跳过，不抛错
function nvTimerCueVibrate() {
  try {
    if (typeof navigator !== 'undefined' && navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate([200, 100, 200]);
    }
  } catch (e) {}
}

function nvTimerCue(kind) {
  nvTimerCueVibrate();
  nvTimerCueTone(kind);
}

/* ==================== v234：计时最后 10 秒语音倒数 ==================== */
// 文本必须是「十/九/…/一」——与 voice/ 预生成音频的文本 hash 一一对应，缺音频时回退浏览器 TTS
var NV_CD_CN = { 10: '十', 9: '九', 8: '八', 7: '七', 6: '六', 5: '五', 4: '四', 3: '三', 2: '二', 1: '一' };
// v241：发言阶段剩余 30 秒的语音提示文本（与数字倒数共用同一套播放链路）
var NV_CD_WARN30_TEXT = '三十秒';
// v289：倒数节奏改为「10 秒提醒一次 + 最后 3 秒慢速三、二、一」
// 数字文本仍复用 voice/ 预生成音频（三、二、一、十 均已有），慢速靠播放速率实现，不改音频文件
var NV_CD_FROM = 3;            // 从第几秒开始逐秒倒数
var NV_CD_TEN_TEXT = '十秒';    // 剩余 10 秒的一次性提醒（v290 报「十秒」；v291 补上真实音频条目，不再依赖 TTS 兜底）
var NV_CD_SLOW_RATE = 0.85;    // 三、二、一的播放速率（<1 即放慢，音高保持不变）

// v236：倒计时数字优先用共享的「已解锁」音频元素播放。
// 根因：v234/v235 每秒 new Audio(url).play()，而播放发生在 setInterval 回调里，已脱离用户手势栈，
// iOS Safari / 静音策略下的 Chrome 会直接拒绝自动播放（NotAllowedError 被静默吞掉），
// 表现为「倒计时没有语音」；同一时刻的提示音走 WebAudio 却能响，症状因此看起来像「只有数字不响」。
function nvCountdownEl() {
  if (state._cdEl) return state._cdEl;
  if (typeof window.Audio !== 'function') return null;
  try { state._cdEl = new window.Audio(); } catch (e) { state._cdEl = null; }
  if (state._cdEl) state._cdEl.preload = 'auto';
  return state._cdEl;
}

// v237：倒计时内核改为 WebAudio 播放已解码缓冲。
// 根因（v236 仍不稳定的原因）：
//  1) 共享单个 Audio 元素、每秒 pause()+换 src，上一次 play() 的 Promise 会以 AbortError 被拒；
//     v236 对任何 reject 都当作「手势失效」，于是把 _cdUnlocked 清掉并回退 TTS，
//     而 TTS 里又 speechSynthesis.cancel() —— 音频与 TTS 互相打断，表现为「有时有声有时没声」。
//  2) 每秒换 src 时上一个数字还没播完就被 load 顶掉，加上首播要现下 mp3，数字只播个开头 ——
//     表现为「数字发音不完全」。
// 现在：手势内建一次 AudioContext 并 resume，后台把「十…一」10 段 mp3 全部 decode 成 AudioBuffer，
// 每秒用独立的 BufferSource 播放：不受自动播放策略限制，也不会被下一秒打断。
var NV_CD_CTX = null, NV_CD_BUF = {}, NV_CD_BUF_PEND = {}, NV_CD_BUF_TRY = {}, NV_CD_SRC = null;
// v254：串行播报队列。同一时刻只允许一个语音项在播。
// 根因（iPad 上时有时无）：旧实现每秒在 setInterval 回调里直接 play()，
// Safari 对同一个播放目标的后一次 play() 会把前一次顶掉/丢弃，
// 表现为「有的数字只响开头，有的完全没声」，而且没有任何异常可捕获。
var NV_CD_QUEUE = [], NV_CD_PLAYING = null, NV_CD_ITEM_TIMER = null;
// 数字文本集合（十…一）：新数字到来时可以顶掉尚未播出的旧数字，避免队列越积越滞后
var NV_CD_NUM_SET = {};
(function () {
  for (var k in NV_CD_CN) {
    if (Object.prototype.hasOwnProperty.call(NV_CD_CN, k)) NV_CD_NUM_SET[NV_CD_CN[k]] = true;
  }
})();

function nvCountdownCtx() {
  if (NV_CD_CTX) return NV_CD_CTX;
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { NV_CD_CTX = new AC(); } catch (e) { NV_CD_CTX = null; }
  return NV_CD_CTX;
}

// 缓存键带音色：局中切换音色后自动补新音色的十段，不会沿用旧音色
// v287：倒计时音频链路诊断。iPhone 上再出现「倒数无声」时，在 Safari 里看控制台执行
// __nvCdDiag() 就能看到每一秒走的是哪条链路、AudioContext 与元素解锁状态。
var NV_CD_TRACE = [];
function nvCdTrace(txt, stage, res, rate) {
  try {
    NV_CD_TRACE.push({ t: Date.now(), txt: String(txt || ''), stage: stage, res: res, rate: (rate > 0 ? rate : 1) });
    if (NV_CD_TRACE.length > 60) NV_CD_TRACE.shift();
    window.__nvCdTrace = NV_CD_TRACE;
  } catch (e) {}
}
function nvCdDiag() {
  var ctx = null, st = '';
  try { ctx = nvCountdownCtx(); st = ctx ? (ctx.state || '') : ''; } catch (e) {}
  var winner = null;
  try { ctx = window._audioCtx; winner = ctx ? (ctx.state || '') : ''; } catch (e2) {}
  var out = {
    cdCtx: st,                      // 倒计时专属 AudioContext 状态
    mainCtx: winner,                // 共享 AudioContext 状态
    cdUnlocked: !!state._cdUnlocked, // 倒计时 <audio> 元素是否已在手势内解锁
    cueUnlocked: !!state._cueUnlocked,
    voiceUnlocked: !!(NV_AU && NV_AU.unlocked),
    bufCount: 0,
    trace: NV_CD_TRACE.slice(-20)
  };
  try { for (var k in NV_CD_BUF) { if (Object.prototype.hasOwnProperty.call(NV_CD_BUF, k)) out.bufCount++; } } catch (e3) {}
  try { console.log('[nvCdDiag]', JSON.stringify(out)); } catch (e4) {}
  return out;
}
window.__nvCdDiag = nvCdDiag;

function nvCountdownKey(txt) {
  var v = '';
  try { v = (typeof NV_AU !== 'undefined' && NV_AU && NV_AU.voice) ? NV_AU.voice : ''; } catch (e) {}
  return v + '|' + txt;
}

// v254：判断 AudioContext 是否真的能出声。
// iOS 在锁屏 / 来电 / Siri / 切后台之后会把 context 置成 suspended 或 interrupted，
// 此时 BufferSource.start() 不会抛异常、但完全没声音。旧实现只看「start 没抛错」就
// return true，于是 Audio 元素 → TTS → 提示音 整条降级链路全被跳过，
// 用户侧表现为「这一秒就是没声」，控制台却毫无报错 —— 这是 iPad 上时有时无的第一主因。
function nvCountdownCtxRunning() {
  var ctx = nvCountdownCtx();
  if (!ctx) return false;
  var st = '';
  try { st = ctx.state || ''; } catch (e) {}
  if (st === 'running') return true;
  // 只有用户手势内 resume 才可能真正生效；这里先尝试一次，失败就交给上层降级，绝不假装播放成功
  try {
    var pr = ctx.resume();
    // Safari 打断状态下 resume() 会 reject，吃掉避免 unhandledrejection
    if (pr && pr.catch) pr.catch(function () {});
  } catch (e1) {}
  return false;
}

// v242：单段预解码（最后 10 秒数字 + 「三十秒」提示共用同一份逻辑）
// v254：解码失败要重试。旧实现失败后只把 PEND 复位、没人重试，iPad 上并发解码偶发失败
// 那一段就永久退到 TTS 兜底（TTS 在后台恢复后经常被静默拦掉）。
function nvCountdownPrefetchText(txt) {
  if (!txt) return;
  var ctx = nvCountdownCtx();
  if (!ctx || typeof ctx.decodeAudioData !== 'function') return;
  if (typeof fetch !== 'function') return;
  var key0 = nvCountdownKey(txt);
  if (NV_CD_BUF[key0] || NV_CD_BUF_PEND[key0]) return;
  var url = null;
  try { url = (typeof nvAudioUrl === 'function') ? nvAudioUrl(txt) : null; } catch (e0) { url = null; }
  if (!url) return;
  NV_CD_BUF_PEND[key0] = true;
  var tries = (NV_CD_BUF_TRY[key0] || 0) + 1;
  NV_CD_BUF_TRY[key0] = tries;
  (function (key, u, n, text) {
    try {
      fetch(u).then(function (r) { return r.arrayBuffer(); }).then(function (ab) {
        return new Promise(function (ok, no) {
          var ret = ctx.decodeAudioData(ab, ok, no);
          if (ret && typeof ret.then === 'function') ret.then(ok, no);
        });
      }).then(function (buf) {
        if (buf) NV_CD_BUF[key] = buf;
        NV_CD_BUF_PEND[key] = false;
        if (!buf && n < 3) setTimeout(function () { nvCountdownPrefetchText(text); }, 600 * n);
      }).catch(function () {
        NV_CD_BUF_PEND[key] = false;
        if (n < 3) setTimeout(function () { nvCountdownPrefetchText(text); }, 600 * n);
      });
    } catch (e1) {
      NV_CD_BUF_PEND[key] = false;
      if (n < 3) setTimeout(function () { nvCountdownPrefetchText(text); }, 600 * n);
    }
  })(key0, url, tries, txt);
}

function nvCountdownPrefetch() {
  for (var n = 10; n >= 1; n--) {
    var txt = NV_CD_CN[n];
    if (!txt) continue;
    nvCountdownPrefetchText(txt);
  }
  // v242：把「三十秒」一并预解码——它必须走音频链路（真人音色），不能落到 TTS 兜底
  try { nvCountdownPrefetchText(NV_CD_WARN30_TEXT); } catch (e30) {}
  // v291：剩余 10 秒的「十秒」同样必须走音频链路，提前解码，别等播的时候才 fetch
  try { nvCountdownPrefetchText(NV_CD_TEN_TEXT); } catch (e10) {}
}

// v254：元素级预热。除了 decode 成 AudioBuffer，再让浏览器把 11 段（十…一 + 三十秒）
// 真正按 HTTP 缓存/媒体缓存抓一遍，且顺序下发，避免 Safari 并发拉音频被限流导致的「首播缺声」。
// 只用一个预热元素，且不 play()，不占用 iOS「同时播放」的媒体额度。
function nvCountdownWarmElements() {
  var voice = '';
  try { voice = (NV_AU && NV_AU.voice) ? NV_AU.voice : ''; } catch (eV) {}
  if (state._cdWarmVoice === voice) return;
  var texts = [], n;
  for (n = 10; n >= 1; n--) { if (NV_CD_CN[n]) texts.push(NV_CD_CN[n]); }
  texts.push(NV_CD_WARN30_TEXT);
  texts.push(NV_CD_TEN_TEXT); // v291：「十秒」也先按媒体缓存抓一遍
  var urls = [];
  for (n = 0; n < texts.length; n++) {
    var u = null;
    try { u = (typeof nvAudioUrl === 'function') ? nvAudioUrl(texts[n]) : null; } catch (e2) { u = null; }
    if (u) urls.push(u);
  }
  if (!urls.length) return;
  if (typeof window.Audio !== 'function') return;
  state._cdWarmVoice = voice;
  try {
    if (!state._cdWarmEl) {
      state._cdWarmEl = new window.Audio();
      state._cdWarmEl.preload = 'auto';
      state._cdWarmEl.volume = 0.001;
    }
    var el = state._cdWarmEl, i = 0;
    function step() {
      if (i >= urls.length) return;
      var cur = urls[i++];
      try { el.src = cur; el.load(); } catch (e3) {}
      setTimeout(step, 260);
    }
    step();
  } catch (e4) {}
}

function nvCountdownPlayBuffer(txt, rate, onEnd) {
  var buf = NV_CD_BUF[nvCountdownKey(txt)];
  if (!buf) return false;
  var ctx = nvCountdownCtx();
  if (!ctx) return false;
  // v254：context 不在 running 时 start() 不出声（见 nvCountdownCtxRunning 注释），必须先判状态
  if (!nvCountdownCtxRunning()) return false;
  try {
    var s = ctx.createBufferSource();
    s.buffer = buf;
    // v289：三、二、一用 <1 的速率放慢；BufferSource 变速不变调（bring-your-own-pitch 由浏览器保持语义）
    var _r = Number(rate);
    if (isFinite(_r) && _r > 0) s.playbackRate.value = _r;
    s.connect(ctx.destination);
    s.onended = function () {
      if (NV_CD_SRC === s) NV_CD_SRC = null;
      if (typeof onEnd === 'function') { try { onEnd(); } catch (eE) {} }
    };
    NV_CD_SRC = s;
    s.start(0);
    return true;
  } catch (e) { NV_CD_SRC = null; return false; }
}

function nvCountdownStopBuffer() {
  // v254：到点/停止时连队列一起清空，避免结束提示音后还冒出上一秒的数字
  NV_CD_QUEUE = [];
  NV_CD_PLAYING = null;
  if (NV_CD_ITEM_TIMER) { clearTimeout(NV_CD_ITEM_TIMER); NV_CD_ITEM_TIMER = null; }
  if (!NV_CD_SRC) return;
  var s = NV_CD_SRC;
  NV_CD_SRC = null;
  try { s.stop(0); } catch (e) {}
}

// 手势内预热：建 context、resume、拉齐 10 段缓冲，并顺序预热媒体元素
function nvCountdownWake() {
  var ctx = nvCountdownCtx();
  if (ctx) {
    try {
      if (ctx.state !== 'running') {
        var pr = ctx.resume();
        if (pr && pr.catch) pr.catch(function () {});
      }
    } catch (e) {}
  }
  nvCountdownPrefetch();
  try { nvCountdownWarmElements(); } catch (eWarm) {}
}

// 必须在用户手势内调用一次：用 0.06s 静音 wav 把这个元素解锁，后续切 src 才能自动播放。
// v254：① 增加 _cdUnlocking 重入保护（旧实现每次手势都会把 src 重置回静音源，反复打断真实数字）；
//       ② iOS 切后台/锁屏后会吊销元素的自动播放授权，所以回前台时把 _cdUnlocked 复位，交给下一次手势重新解锁。
function nvCountdownUnlock() {
  try { nvCountdownWake(); } catch (eWake) {}
  var el = nvCountdownEl();
  if (!el) return;
  if (state._cdUnlocked) return;
  if (state._cdUnlocking) return;
  state._cdUnlocking = true;
  try {
    el.onended = null;
    el.onerror = null;
    el.src = (typeof NV_AU_SILENT === 'string') ? NV_AU_SILENT : '';
    if (!el.src) { state._cdUnlocking = false; return; }
    el.volume = 0.001;
    var p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(function () {
        state._cdUnlocked = true;
        state._cdUnlocking = false;
        el.volume = 1;
        // 若期间没有真实数字抢着播，就停掉这段静音
        try { if (!state._timerCdAudio || state._timerCdAudio !== el) el.pause(); } catch (e) {}
      }).catch(function (err) {
        state._cdUnlocking = false;
        var nm = (err && err.name) ? err.name : '';
        // 手势栈外调用会 NotAllowedError：保持未解锁，等下一次真实手势再试
        if (nm === 'NotAllowedError') state._cdUnlocked = false;
      });
    } else {
      state._cdUnlocked = true;
      state._cdUnlocking = false;
      el.volume = 1;
    }
  } catch (e0) { state._cdUnlocking = false; }
}

// 任意点击/触摸都解锁并预热，保证「开始发言」之外的入口（自动接续下一位）也能出声。
(function () {
  if (typeof document === 'undefined') return;
  function onGesture() {
    try { nvCountdownUnlock(); } catch (e) {}
    // v287：提示音元素同样要在真实手势内解锁，否则非手势下的 play() 会被 iOS 拒绝
    try { nvCueUnlock(); } catch (eC) {}
  }
  try {
    document.addEventListener('pointerdown', onGesture, true);
    document.addEventListener('touchstart', onGesture, true);
    document.addEventListener('keydown', onGesture, true);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        // 后台期间音频会被挂起，未播完的倒数排队项已经过期
        NV_CD_QUEUE = [];
        return;
      }
      // v254：回前台时 context 多半是 suspended/interrupted，元素自动播放授权也已失效，
      // 复位 _cdUnlocked 让下一次手势重新解锁；这里先尽力 wake 一次。
      state._cdUnlocked = false;
      try { nvCountdownWake(); } catch (eV) {}
    }, true);
  } catch (e4) {}
})();

/* ---------- v254：串行播报内核（缓冲 → 已解锁元素 → 系统 TTS → 提示音） ---------- */

function nvCountdownTTSItem(txt, rate, done) {
  try {
    if (!(window.speechSynthesis && typeof SpeechSynthesisUtterance === 'function')) return false;
    var ss = window.speechSynthesis;
    if (ss.speaking && !state._cdTtsActive) { try { ss.cancel(); } catch (eS) {} }
    var u = new SpeechSynthesisUtterance(txt);
    u.lang = 'zh-CN';
    u.volume = 1;
    // v289：三、二、一按调用方给的速率放慢，其余保持原 1.2
    u.rate = (function () {
      var r = Number(rate);
      if (!isFinite(r) || r <= 0) return 1.2;
      var v = Math.round(1.2 * r * 100) / 100;
      return Math.max(0.5, Math.min(2, v));
    })();
    u.onend = function () { state._cdTtsActive = false; try { done(true); } catch (e1) {} };
    u.onerror = function () { state._cdTtsActive = false; try { done(false); } catch (e2) {} };
    state._cdTtsActive = true;
    ss.speak(u);
    return true;
  } catch (e) { state._cdTtsActive = false; }
  return false;
}

function nvCountdownElItem(txt, rate, done) {
  var url = null;
  try { url = (typeof nvAudioUrl === 'function') ? nvAudioUrl(txt) : null; } catch (e0) { url = null; }
  var el = nvCountdownEl();
  if (!url || !el) return false;
  try {
    try { el.pause(); } catch (ePause) {}
    el.onended = null;
    el.onerror = null;
    el.src = url;
    el.preload = 'auto';
    el.volume = 1;
    // v289：三、二、一放慢；preservesPitch 保证只是语速变慢、音高不变
    var _er = Number(rate);
    el.playbackRate = (isFinite(_er) && _er > 0) ? _er : 1;
    try { el.preservesPitch = true; } catch (ePP) {}
    try { el.mozPreservesPitch = true; } catch (ePP2) {}
    try { el.webkitPreservesPitch = true; } catch (ePP3) {}
    state._timerCdAudio = el;
    el.onended = function () { state._timerCdAudio = null; try { done(true); } catch (e1) {} };
    el.onerror = function () { state._timerCdAudio = null; try { done(false); } catch (e2) {} };
    var pr = el.play();
    if (pr && typeof pr.then === 'function') {
      pr.catch(function (err) {
        var nm = (err && err.name) ? err.name : '';
        state._timerCdAudio = null;
        // AbortError = 被下一次 load/play 顶掉，正常现象，不能据此回退（v236 的误判根因）
        if (nm === 'AbortError') return;
        if (nm === 'NotAllowedError') state._cdUnlocked = false;
        try { done(false); } catch (e3) {}
      });
    }
    return true;
  } catch (e4) { state._timerCdAudio = null; }
  return false;
}

// 单项播放尝试：返回 true 表示已经交给某个播放器（真正的完成由 done 回调通知）
function nvCountdownAttempt(item, done) {
  var txt = item.txt;
  try { nvCountdownWake(); } catch (eW) {}
  if (item.tries > 0) {
    // 重试时再拉一次 context：上一次失败的可能就是 suspended/interrupted
    try {
      var ctx = nvCountdownCtx();
      if (ctx && ctx.state !== 'running') {
        // Safari 被打断时 resume() 可能 reject，必须吃掉，否则控制台留 unhandledrejection
        var pr = ctx.resume();
        if (pr && pr.catch) pr.catch(function () {});
      }
    } catch (eR) {}
  }
  // v287：链路顺序改为「已解锁的 <audio> 元素 → WebAudio 缓冲 → 系统 TTS」。
  // 原因：iPhone 上 WebAudio 会出现「state=running 但不出声」（静音开关、来电/Siri 打断、
  // 音频会话被抢），调用不报错，旧顺序就把它误判为播放成功，元素与 TTS 两条真正能出声的链路
  // 全被跳过，表现正是「界面在倒数、却一点声音都没有」，而语音播报（走媒体元素）正常。
  // 例外：云语音正在播报时仍先用 WebAudio，避免两个媒体流互相打断。
  var rate = Number(item.rate) > 0 ? Number(item.rate) : 1;
  var order = (NV_AU && NV_AU.playing) ? ['buf', 'el', 'tts'] : ['el', 'buf', 'tts'];
  var idx = 0;
  function tryNext() {
    if (idx >= order.length) { done(false); return; }
    var step = order[idx++];
    if (step === 'el') {
      var started = false;
      try {
        started = nvCountdownElItem(txt, rate, function (ok) {
          if (ok) { nvCdTrace(txt, 'el', 'ok', rate); done(true); }
          else { nvCdTrace(txt, 'el', 'fail', rate); tryNext(); }
        });
      } catch (e1) { started = false; }
      if (!started) { nvCdTrace(txt, 'el', 'unavailable', rate); tryNext(); }
      return;
    }
    if (step === 'buf') {
      var bufOk = false;
      try {
        bufOk = nvCountdownPlayBuffer(txt, rate, function () { nvCdTrace(txt, 'buf', 'ok', rate); done(true); });
      } catch (e2) { bufOk = false; }
      if (!bufOk) { nvCdTrace(txt, 'buf', 'unavailable', rate); tryNext(); }
      return;
    }
    var ttsOk = false;
    try {
      ttsOk = nvCountdownTTSItem(txt, rate, function (ok) {
        if (ok) { nvCdTrace(txt, 'tts', 'ok', rate); done(true); }
        else { nvCdTrace(txt, 'tts', 'fail', rate); tryNext(); }
      });
    } catch (e3) { ttsOk = false; }
    if (!ttsOk) { nvCdTrace(txt, 'tts', 'unavailable', rate); tryNext(); }
  }
  tryNext();
  return true;
}



// 失败重试：最多 3 次（第 2 次起再等 120ms 让刚解码好的缓冲就位），仍失败才退到提示音，
// 保证「至少有一声」，绝不让整段倒数静默。
function nvCountdownItemFail(item) {
  item.tries = (item.tries || 0) + 1;
  if (item.tries <= 3) {
    setTimeout(function () {
      NV_CD_QUEUE.unshift(item);
      nvCountdownPump();
    }, 120);
    return;
  }
  try { if (typeof nvTimerCueTone === 'function') nvTimerCueTone('warn'); } catch (e) {}
  setTimeout(nvCountdownPump, 0);
}

function nvCountdownStartItem(item) {
  NV_CD_PLAYING = item;
  var finished = false;
  function done(ok) {
    if (finished) return;
    finished = true;
    if (NV_CD_ITEM_TIMER) { clearTimeout(NV_CD_ITEM_TIMER); NV_CD_ITEM_TIMER = null; }
    NV_CD_PLAYING = null;
    if (ok) setTimeout(nvCountdownPump, 0);
    else nvCountdownItemFail(item);
  }
  // 看门狗：按音频时长 + 600ms 兜底推进，防止 Safari 不触发 onended 把队列卡死
  var dur = 0;
  try { dur = nvAudioDur(item.txt) || 0; } catch (eDur) {}
  // v289：放慢播放后实际时长变长（dur/rate），看门狗按同一比例放宽，否则慢速数字会被提前掐断
  var _rate = Number(item.rate) > 0 ? Number(item.rate) : 1;
  var limit = Math.min(4000, Math.max(900, Math.round((dur || 0.9) / _rate * 1000) + 600));
  NV_CD_ITEM_TIMER = setTimeout(function () { done(true); }, limit);
  if (!nvCountdownAttempt(item, done)) done(false);
}

function nvCountdownPump() {
  if (NV_CD_PLAYING) return;
  var item = NV_CD_QUEUE.shift();
  if (!item) return;
  nvCountdownStartItem(item);
}

function nvCountdownEnqueue(txt, rate) {
  if (!txt) return false;
  var _r = Number(rate);
  var useRate = (isFinite(_r) && _r > 0) ? _r : 1;
  var isNum = !!NV_CD_NUM_SET[txt];
  // 数字时限性：新数字到来时丢掉还没开播的旧数字，避免队列累积导致播报滞后
  if (isNum && NV_CD_QUEUE.length) {
    NV_CD_QUEUE = NV_CD_QUEUE.filter(function (it) { return !it.num; });
  }
  if (NV_CD_PLAYING && NV_CD_PLAYING.txt === txt) return true;
  for (var i = 0; i < NV_CD_QUEUE.length; i++) {
    if (NV_CD_QUEUE[i].txt === txt) return true;
  }
  NV_CD_QUEUE.push({ txt: txt, num: isNum, tries: 0, rate: useRate });
  nvCountdownPump();
  return true;
}

// v289：rate 缺省 1；三、二、一传 0.8 放慢
function nvCountdownSay(n, rate) {
  var txt = NV_CD_CN[n];
  if (!txt) return false;
  return nvCountdownSayText(txt, rate);
}

// v241：任意文本复用倒计时内核（缓冲 → 已解锁 Audio 元素 → 系统 TTS）
// v254：改为入队串行播放，返回「是否已受理」，不再假装「已播出」
function nvCountdownSayText(txt, rate) {
  if (!txt) return false;
  return nvCountdownEnqueue(txt, rate);
}

/* ==================== REVIEW / 复盘 ==================== */
/* v247：游戏页常驻复盘区已移除，回合详情改由「顶部回合数字 → 回合弹窗」提供。
   以下两个旧入口保留为安全空实现，避免旧调用链或历史书签脚本引用已删除 DOM 时抛错。 */
function renderReviewEntry() {
  /* no-op：常驻复盘区 #review-section 已在 v247 移除 */
}

function toggleReview() {
  /* no-op：常驻复盘面板 #review-panel 已在 v247 移除；
     如需查看某回合详情，请点击游戏页顶部的回合数字（openRoundModal）。 */
  var _r = (state && typeof state.currentRound === 'number') ? state.currentRound : 0;
  openRoundModal(_r);
}

function buildReviewSpecialInfo(round) {
  var parts = [];
  // v266：湖女按「第几次查验」固定归属（第1次=第2轮结束前…），不再读存储 round
  var ladyRecords = [];
  for (var _lsi = 0; _lsi < (state.ladyCheckHistory || []).length; _lsi++) {
    var _lsr = state.ladyCheckHistory[_lsi];
    if (_lsr && ladyRoundIdxBySeq(_lsi) === round) ladyRecords.push(_lsr);
  }
  if (ladyRecords.length > 0) {
    var ladyHtml = '<div style="margin-top:8px;padding:8px;border:1px solid rgba(90,140,255,0.28);border-radius:8px;background:rgba(90,140,255,0.08)">';
    ladyHtml += '<div style="font-weight:700;color:#99bbff;margin-bottom:4px">湖中女神</div>';
    for (var li = 0; li < ladyRecords.length; li++) {
      var lr = ladyRecords[li];
      ladyHtml += '<div style="font-size:13px;line-height:1.6;color:var(--text)">';
      ladyHtml += ((lr.holder >= 0 ? (lr.holder + 1) + '号' : '?号')) + ' 验 ' + ((lr.target >= 0 ? (lr.target + 1) + '号' : '?号')) + '：<strong>' + ladyClaimLabel(lr.result) + '</strong>';
      if (lr.recordedAtRound !== undefined && lr.recordedAtRound !== null && lr.recordedAtRound !== round) {
        ladyHtml += ' <span style="color:var(--text-dim)">（第' + (lr.recordedAtRound + 1) + '轮发言记录）</span>';
      }
      if (lr.recordedAtSpeaker !== undefined && lr.recordedAtSpeaker !== null) {
        ladyHtml += ' <span style="color:var(--text-dim)">发言人：' + playerLabel(lr.recordedAtSpeaker) + '</span>';
      }
      if (lr.note) ladyHtml += '<div style="font-size:12px;color:var(--text-dim)">备注：' + escapeHtml(lr.note) + '</div>';
      ladyHtml += '</div>';
    }
    ladyHtml += '</div>';
    parts.push(ladyHtml);
  }

  var ex = getExcaliburRecord(round);
  if (ex) {
    var exHtml = '<div style="margin-top:8px;padding:8px;border:1px solid rgba(201,168,76,0.32);border-radius:8px;background:rgba(201,168,76,0.08)">';
    exHtml += '<div style="font-weight:700;color:var(--gold-light);margin-bottom:4px">王者之剑</div>';
    exHtml += '<div style="font-size:13px;line-height:1.6;color:var(--text)">';
    exHtml += '持剑者：<strong>' + (ex.holder >= 0 ? (ex.holder + 1) + '号' : '未指定') + '</strong>';
    if (ex.used === false) {
      exHtml += '；本轮确认<strong>不使用</strong>';
    } else if (ex.used === true) {
      /* v269：持剑者/目标统一走「N号 名字」，并把「剑把目标那张失败票改成成功票」的结论写清楚 */
      var _exHolderLbl = (typeof ex.holder === 'number' && ex.holder >= 0) ? playerLabel(ex.holder) : (ex.holderName || '未指定');
      var _exTargetLbl = (typeof ex.target === 'number' && ex.target >= 0) ? playerLabel(ex.target) : (ex.targetName || '未选择目标');
      exHtml += '；对 <strong>' + _exTargetLbl + '</strong> 使用';
      var _exM = (state.missions && state.missions[round]) ? state.missions[round] : null;
      /* v272：一句话口径（与任务牌组后的括号一致） */
      var _exNote = excalNoteText(_exM, round);
      if (_exNote) exHtml += '；<strong style="color:var(--green-bright)">' + escAttr(_exNote) + '</strong>';
      if (ex.feedbackRecorded) {
        exHtml += '；口述改变：<strong>' + excaliburDirectionLabel(ex.claimedDirection) + '</strong>';
        if (ex.feedbackRound !== null && ex.feedbackRound !== undefined) {
          exHtml += ' <span style="color:var(--text-dim)">（第' + (ex.feedbackRound + 1) + '轮发言记录）</span>';
        }
        if (ex.feedbackSpeaker !== null && ex.feedbackSpeaker !== undefined) {
          exHtml += ' <span style="color:var(--text-dim)">发言人：' + playerLabel(ex.feedbackSpeaker) + '</span>';
        }
      } else if (_exM && _exM.result) {
        /* v269：本轮已结算，没记录口述改变就按牌面方向，不再挂「待反馈」告警 */
        exHtml += '；<span style="color:var(--text-dim)">本轮未记录口述改变方向</span>';
      } else {
        exHtml += '；<span style="color:var(--orange)">待持剑者反馈改变方向</span>';
      }
      if (ex.note) exHtml += '<div style="font-size:12px;color:var(--text-dim)">备注：' + escapeHtml(ex.note) + '</div>';
    } else {
        exHtml += '；<span style="color:var(--orange)">待持剑者反馈改变方向</span>';
    }
    exHtml += '</div></div>';
    parts.push(exHtml);
  }

  /* v268：兰斯洛特反转入结束页「对局复盘」——此前该区块只有湖中女神与王者之剑，
     抽过牌的轮次完全看不到「反转 / 未反转」，表现即为「反转记录不见了」 */
  var _drewHere = false;
  var _drawRoundsArr = state.lancelotDrawRounds || [];
  for (var _dri = 0; _dri < _drawRoundsArr.length; _dri++) {
    if (_drawRoundsArr[_dri] === round) { _drewHere = true; break; }
  }
  var _ldrArr = state.lancelotDrawResults || [];
  if (!_drewHere && round > 0 && round < _ldrArr.length && _ldrArr[round] !== null && _ldrArr[round] !== undefined) {
    _drewHere = true;
  }
  if (_drewHere) {
    var _isFlipRound = !!(state.lancelotRoundFlips && state.lancelotRoundFlips[round]);
    var _lnHtml = '<div style="margin-top:8px;padding:8px;border:1px solid rgba(190,120,255,0.30);border-radius:8px;background:rgba(190,120,255,0.08)">';
    _lnHtml += '<div style="font-weight:700;color:#c79bff;margin-bottom:4px">兰斯洛特</div>';
    _lnHtml += '<div style="font-size:13px;line-height:1.6;color:var(--text)">';
    _lnHtml += '第' + (round + 1) + '轮任务结束后抽牌：<strong>' + (_isFlipRound ? '反转（阵营互换）' : '未反转（无变化）') + '</strong>';
    _lnHtml += '</div></div>';
    parts.push(_lnHtml);
  }

  if (!parts.length) return '';
  return '<div style="margin-top:8px"><strong>特殊信息：</strong>' + parts.join('') + '</div>';
}

function buildReviewHTML() {
  var h = '';
  var pc = state.playerCount;

  for (var r = 0; r <= state.currentRound; r++) {
    var m = state.missions[r];
    if (!m) continue;

    h += '<div class="review-card">';
    h += '<div class="rc-header" onclick="toggleReviewCard(this)">';
    // v234：失败轮标题直接带上失败票归属，例「第3轮 · 任务失败 ×1（1号 名字）」
    h += '<span class="rc-title">第' + (r + 1) + '轮 · ' + (m.result ? (missionFinalSuccess(m) ? '任务成功' : '任务' + missionFailLabelWithVoters(m)) : '进行中') + '</span>';
    h += '<span class="rc-toggle">&#9654;</span>';
    h += '</div>';
    h += '<div class="rc-body">';

    // Show all launch attempts
    var attempts = m.launchAttempts || [];
    if (attempts.length > 0) {
      for (var a = 0; a < attempts.length; a++) {
        var att = attempts[a];
        var attApproves = 0;
        for (var k = 0; k < pc; k++) { if (att.votes[k] === 'approve') attApproves++; }
        var launched = attApproves > Math.floor(pc / 2);

        var firstClass = (a === 0) ? ' launch-first' : '';
        // v232：投票通过的那一次组队加突出底色，方便一眼定位
        h += '<div class="launch-item' + firstClass + (launched ? ' att-passed' : '') + '">';
        /* v256：座位化展示 —— 队长 → 队伍（座位号）/ 投票蓝红 / 剑 / 发车 */
        var _rvV = {}, _rvT = {}, _rvTeamN = [], _rvTeamT = {};
        for (var kr = 0; kr < pc; kr++) {
          _rvV[kr + 1] = att.votes ? att.votes[kr] : null;
          _rvT[kr + 1] = playerLabel(kr);
        }
        for (var kr2 = 0; kr2 < (att.team || []).length; kr2++) {
          _rvTeamN.push(att.team[kr2] + 1);
          _rvTeamT[att.team[kr2] + 1] = playerLabel(att.team[kr2]);
        }
        var _rvSw = null;
        /* v269：旧记录里发车快照可能停在「未确认目标」，已发车时用本轮剑记录兜底，避免剑用了却看不出对谁 */
        var _rvExUsed = att.ex ? att.ex.used : null;
        var _rvExTargetName = att.ex ? (att.ex.targetName || '') : '';
        if (launched && att.ex && _rvExUsed !== true && _rvExUsed !== false) {
          var _rvExRec = (typeof getExcaliburRecord === 'function') ? getExcaliburRecord(r) : null;
          if (_rvExRec && _rvExRec.used === true) {
            _rvExUsed = true;
            _rvExTargetName = (typeof _rvExRec.target === 'number' && _rvExRec.target >= 0) ? playerLabel(_rvExRec.target) : (_rvExRec.targetName || '');
          }
        }
        if (att.ex && att.ex.holderName) {
          /* v278：剑号优先用记录里的 holder（0-based 索引）+1，其次才从 holderName 里取「N号」，
             保证组队队员后面显示的是「剑2号」而不是只有「剑」 */
          var _rvNum = '';
          if (att.ex.holder !== null && att.ex.holder !== undefined) {
            var _rvHIdx = (typeof seatIdxOfAny === 'function') ? seatIdxOfAny(att.ex.holder, null) : null;
            if (_rvHIdx !== null && !isNaN(_rvHIdx) && _rvHIdx >= 0 && _rvHIdx < pc) _rvNum = String(_rvHIdx + 1);
          }
          if (!_rvNum) _rvNum = String(numLabelOf(att.ex.holderName) || '').replace(/[^0-9]/g, '');
          /* v278：使用情况（已对 N号 使用 / 未使用）不在组队队员后显示，仅留在 hover 提示里备查 */
          var _rvTail = launched
            ? (_rvExUsed === true ? (' · 已对 ' + (numLabelOf(_rvExTargetName) || '?号') + ' 使用')
              : (_rvExUsed === false ? ' · 未使用' : ''))
            : '';
          _rvSw = { text: '剑' + (_rvNum ? (_rvNum + '号') : ''), tip: '剑 ' + att.ex.holderName + _rvTail, soft: !launched };
        }
        h += '<div class="sv-block">';
        h += svTeamRowHTML({
          turn: '第' + (a + 1) + '次',
          leaderNum: (att.leader !== null && att.leader !== undefined && att.leader >= 0) ? (att.leader + 1) : null,
          leaderTip: '队长 ' + playerLabel(att.leader),
          teamNums: _rvTeamN,
          teamTips: _rvTeamT,
          sword: _rvSw,
          fate: att.pending ? null : (launched ? 'pass' : 'fail')
        });
        h += svVoteRowHTML({ pc: pc, votes: _rvV, tips: _rvT });
        h += '</div>';
        /* v257：最后一次组队行下方挂该轮任务牌组；去掉「赞成 X / 反对 Y」计数与名单 */
        if (att.ex && att.ex.holderName) {
          var _exTxt = '剑 ' + (_rvNum ? (_rvNum + '号') : (numLabelOf(att.ex.holderName) || att.ex.holderName));
          /* v278：组队队员后面只显示「剑N号」，使用情况不在这里显示
             （v277 已去掉「未用」，本轮把「→ M号 已用」也去掉；用剑情况由任务牌组后的括号说明
              与发言阶段「王者之剑 · 用剑记录」卡承担） */
          /* v261：未发车不再追加任何文字（软态由样式表达） */
          h += ' <span class="launch-sword" title="' + escAttr(_exTxt) + '">' + escAttr(_exTxt) + '</span>';
        }

        /* v257：投票名单已由整排座位蓝/红表达，不再重复渲染名单 */
        h += '</div>';
      }
    }

    if (m.result) {
      /* v272：剑说明统一放进任务牌组后的括号里 */
      var _rvHasSword = !!excalNoteText(m, r);
      h += svMissionTilesHTML(m, attempts.length ? (attempts[attempts.length - 1].team || m.team) : m.team, { idx: true, excalRound: r });
      h += '<div style="margin-top:6px;display:flex;align-items:center;gap:6px"><strong>任务结果：</strong>';
      /* v271：任务结果一律取「王者之剑改完之后」的最终结果；剑的改票过程只看下方剑行 */
      var _rvFin = missionFinalSuccess(m);
      var _rvNet = missionEffectiveFailCount(m);
      h += '<span style="color:' + (_rvFin ? 'var(--green-bright)' : 'var(--red-bright)') + '">';
      if (_rvFin) {
        h += _rvNet > 0 ? ('成功（含' + _rvNet + '张失败票）') : '成功';
      } else {
        // v234：结果行与标题行同格式，失败票归属一并放括号里
        h += missionFailLabelWithVoters(m);
      }
      h += '</span></div>';
      // v192/v234：失败轮归属已并入标题行括号（见 missionFailLabelWithVoters），此处只保留成功轮里的未致失败失败票
      if (_rvFin && (parseInt(m.shieldedFails, 10) || 0) > 0 && !_rvHasSword) {
        // v194：成功轮里未致失败的失败票单独区分，不与真正失败轮混淆
        h += '<div style="margin-top:4px">' + escAttr(shieldedFailPrefix(r, m)) + '：' + escAttr(failVotersText(m))
          + '<span style="color:var(--text-dim)">（未致失败）</span></div>';
      }
    }

    h += buildReviewSpecialInfo(r);

    if (m.launchFailures > 0) {
      h += '<div style="margin-top:4px;color:var(--orange)">组队未通过 ' + m.launchFailures + ' 次</div>';
    }

    h += '</div></div>';
  }

  /* v247：游戏页常驻复盘区已删除，此段 HTML 现只用于结束页「对局复盘」卡片，
     原「收起」按钮指向已删除的 #review-panel（点击会抛错），故不再输出该按钮。 */
  return h;
}

function toggleReviewCard(header) {
  var body = header.nextElementSibling;
  var toggle = header.querySelector('.rc-toggle');
  if (body.classList.contains('open')) {
    body.classList.remove('open');
    toggle.classList.remove('open');
  } else {
    body.classList.add('open');
    toggle.classList.add('open');
  }
}

/* ==================== GAME ACTIONS ==================== */
function selectLeader(idx) {
  if (!state._autoLeaderPick) saveUndo();   // v252：渲染期自动接任队长不建快照，避免撤销后被覆盖
  state._autoLeaderPick = false;
  var m = state.missions[state.currentRound];
  m.leader = idx;
  m.team = [];
  m.votes = {};
  m.result = null;
  m.failCount = 0;
  m.failVoters = [];   // v192：换队长重开本轮时清空上一轮录入的失败票归属
  // 仅在首次选队长（无发车尝试记录）时重置计数器，避免丢失已记录的发车失败历史
  if (m.launchAttempts.length === 0) {
    m.launchFailures = 0;
    m.launchAttempts = [];
  }
  state._firstLeaderPicked = true;
  state._lastLeaderIdx = idx;
  renderStepPanel();
}

function randomFirstLeader() {
  var pc = state.playerCount;
  var idx = Math.floor(Math.random() * pc);
  showModal(
    '<h2>随机队长</h2>' +
    '<p style="font-size:16px;text-align:center;margin:16px 0">随机选中：<strong>' + (idx + 1) + '号 ' + state.playerNames[idx] + '</strong></p>' +
    '<div class="modal-actions">' +
    '<button class="btn primary" onclick="closeModal();selectLeader(' + idx + ')">确认</button>' +
    '<button class="btn" onclick="closeModal()">手动选号</button>' +
    '</div>'
  );
}

function reSelectLeader() {
  saveUndo();
  var m = state.missions[state.currentRound];
  m.leader = null;
  m.team = [];
  m.votes = {};
  state._firstLeaderPicked = false;
  renderStepPanel();
}

function toggleTeamMember(idx) {
  var m = state.missions[state.currentRound];
  if (!m) return;
  var pos = m.team.indexOf(idx);
  /* v300：队长不强制在车上 —— 规则允许队长把车交给别人自己不上，取消队长的选中不再拦截 */
  if (pos !== -1) { saveUndo(); m.team.splice(pos, 1); }
  else if (m.team.length < m.size) { saveUndo(); m.team.push(idx); }
  else { toast('队伍已满（' + m.size + ' 人），请先取消一位成员再选', 'warn'); return; }
  /* v268：持剑者必须是非队长的在队成员，队伍变动导致不合法时清空，避免留下无效持剑者 */
  if (state.excaliburEnabled) {
    var _er = getExcaliburRecord(state.currentRound);
    if (_er && _er.holder != null && _er.holder >= 0) {
      if (m.team.indexOf(_er.holder) < 0 || _er.holder === m.leader) {
        _er.holder = -1;
        _er.used = null;
        _er.target = null;
      }
    }
  }
  renderStepPanel();
}

/* v268：组队页内直接指定王者之剑持剑者（取消原合并弹窗中的「步骤：选择持剑者」） */
function setTeamHolderInline(idx) {
  var m = state.missions[state.currentRound];
  if (!m) return;
  if (m.team.indexOf(idx) < 0) { toast('持剑者必须是本轮队伍成员', 'warn'); return; }
  if (m.leader !== null && idx === m.leader) { toast('队长不能持剑，请选择其他队员', 'warn'); return; }
  saveUndo();
  var rec = ensureExcaliburRecord(state.currentRound);
  rec.holder = idx;
  rec.used = null;
  rec.target = null;
  rec.leader = m.leader;
  rec.team = m.team.slice();
  toast('王者之剑持剑者：' + playerLabel(idx));
  renderStepPanel();
}

function confirmTeam() {
  saveUndo();
  var m = state.missions[state.currentRound];
  console.log('[debug-confirmTeam] round=' + state.currentRound + ' teamLen=' + m.team.length + ' size=' + m.size + ' excalEnabled=' + state.excaliburEnabled + ' teamPending=' + state._teamConfirmedPending + ' timerMode=' + state.timerMode);
  if (m.team.length !== m.size) { toast('队伍人数不正确', 'warn'); return; }
  /* v300：队长可以不在车上 —— 不再校验 m.team 是否包含 m.leader */
  /* v268：持剑者在组队页内已是一步，成队前必须选定（队伍中除队长外的成员） */
  if (state.excaliburEnabled && m.team && m.team.length > 0) {
    var _exChk = getExcaliburRecord(state.currentRound);
    var _hChk = (_exChk && _exChk.holder != null) ? _exChk.holder : -1;
    if (!(_hChk >= 0) || m.team.indexOf(_hChk) < 0 || _hChk === m.leader) {
      toast('请先选择王者之剑持剑者（队伍中除队长外的成员）', 'warn');
      return;
    }
  }

  // 仅在首次选队长（无发车尝试记录）时重置计数器，避免丢失已记录的发车失败历史
  if (state.currentRound === 0 && state.ladyOfLakeEnabled && state.ladyLakeHolder === -1) {
    var pc = state.playerCount;
    state.ladyLakeHolder = (m.leader - 1 + pc) % pc;
  }

  // Start speech phase before voting
  state._teamConfirmedPending = true;
  // v211：新一轮发言开始，解除上一轮遗留的暂停状态
  state._timerUserPaused = false;
  // v289：发言顺序改由队长先选起点号码再生成（队长固定最后发言）
  state._leaderAdjust = false;
  state._speechFinishedOrder = null;
  state.speechDir = null;
  state.speakerOrder = [];
  state.currentSpeakerIdx = -1;

  if (state.timerMode === 'per') {
    state.speakTimes = {};
    state.timerRemaining = timerRoundSeconds();
    stopTimer();
    state.timerInterval = null;
    renderTimerDisplay();
    renderStepPanel();
    renderSpeechPhaseInfoPanel();
    /* v268：王者之剑持剑者已前移到组队页，湖女查验与用剑反馈改在发言环节内联，不再弹合并弹窗 */
    /* v289：起点未选前不启动逐人计时，由 setSpeechStart() 选完起点后启动 */
    toast('队伍已确认，请选择从几号开始发言');
  } else if (state.timerMode === 'all') {
    state.timerRemaining = timerRoundSeconds();
    stopTimer();
    state.timerInterval = null;
    state.speakerOrder = [];
    state.currentSpeakerIdx = -1;
    renderTimerDisplay();
    renderStepPanel();
    startTimer();
  } else {
    /* v289：计时关闭时同样支持顺序轮流发言（无倒计时，手动推进） */
    state.speakTimes = {};
    state.timerRemaining = timerRoundSeconds();
    stopTimer();
    renderStepPanel();
    renderSpeechPhaseInfoPanel();
    toast('队伍已确认，请选择从几号开始发言');
  }
}

/* ==================== v289：顺序轮流发言（队长选起点号码，一圈每人一次，队长最后） ==================== */
/* 顺序规则：从队长的下一位开始，按方向绕一圈，pc 个位置每人恰好一次，队长固定在最后一位 */
function buildSpeechOrder(dir) {
  var m = state.missions[state.currentRound];
  if (!m || m.leader === null || m.leader === undefined) return [];
  var pc = state.playerCount;
  var L = m.leader;
  var back = (dir === 'ccw');
  var order = [];
  for (var k = 1; k <= pc; k++) {
    var idx = back ? ((((L - k) % pc) + pc) % pc) : ((L + k) % pc);
    order.push(idx);
  }
  return order;
}

/* v289：可选发言起点 = 队长两侧邻座（号码直接显示），选定后该玩家为第 1 位，队长固定最后 */
function speechStartOptions() {
  var m = state.missions[state.currentRound];
  if (!m || m.leader === null || m.leader === undefined) return null;
  var pc = state.playerCount, L = m.leader;
  return { leader: L, next: (L + 1) % pc, prev: (((L - 1) % pc) + pc) % pc };
}

/* 以号码选定起点：起点在队长号码递增方向 → 顺序绕行；递减方向 → 反向绕行 */
function setSpeechStart(which) {
  setSpeechDir(which === 'prev' ? 'ccw' : 'cw');
}

/* 队长选定发言起点（等价于绕行方向），选后立即从第一位开始逐人发言 */
function setSpeechDir(dir) {
  if (!state._teamConfirmedPending || state._leaderAdjust) return;
  var m = state.missions[state.currentRound];
  if (!m || m.leader === null || m.leader === undefined) return;
  var next = (dir === 'ccw') ? 'ccw' : 'cw';
  var changed = (state.speechDir && state.speechDir !== next);
  state.speechDir = next;
  state.speakerOrder = buildSpeechOrder(next);
  if (!state.speakerOrder.length) return;
  state.currentSpeakerIdx = 0;
  state.speakTimes = {};
  state._timerUserPaused = false;
  state.timerRemaining = timerRoundSeconds();
  stopTimer();
  state.timerInterval = null;
  renderStepPanel();
  renderSpeechPhaseInfoPanel();
  if (state.timerMode === 'per') startTimer();
  renderTimerDisplay();
  var sNum = (state.speakerOrder[0] + 1) + '号';
  toast(changed ? ('已改为从 ' + sNum + ' 开始，发言顺序已重排') : ('从 ' + sNum + ' 开始，每人发言一次，队长最后'));
}

/* 队长发言结束：进入「调整上车名单」阶段，确认后直接投票 */
function enterLeaderTeamAdjust() {
  var order = (state.speakerOrder || []).slice();
  state.currentSpeakerIdx = -1;
  state.speakerOrder = order;
  state._speechFinishedOrder = order;
  state._leaderAdjust = true;
  stopTimer();
  renderStepPanel();
  renderSpeechPhaseInfoPanel();
  toast('发言结束，队长可调整上车名单，确认后进入投票');
}

/* 调整完名单，直接进入投票 */
function confirmAdjustAndVote() {
  var m = state.missions[state.currentRound];
  if (!m) return;
  /* v300：队长可以不在车上，调整名单后不再拦这类队伍 */
  if (m.team.length !== m.size) { toast('队伍人数不正确：需 ' + m.size + ' 人，当前 ' + m.team.length + ' 人', 'warn'); return; }
  if (state.excaliburEnabled) {
    var er = getExcaliburRecord(state.currentRound);
    var hd = (er && er.holder != null) ? er.holder : -1;
    if (!(hd >= 0) || m.team.indexOf(hd) < 0 || hd === m.leader) {
      toast('请先选择王者之剑持剑者（队伍中除队长外的成员）', 'warn');
      return;
    }
  }
  saveUndo();
  state._leaderAdjust = false;
  transitionToVotes();
}

/* v289：发言顺序条（对局回顾纸片卡 chip 风；左侧圆牌为发言位次，当前高亮，已发言划平，队长带 ♔） */
function speechOrderChipsHTML() {
  var order = state.speakerOrder || [];
  if (!order.length) return '';
  var m = state.missions[state.currentRound];
  var cur = state.currentSpeakerIdx;
  var adjust = !!state._leaderAdjust;
  var n = order.length;
  var fs = n >= 10 ? 8 : (n >= 9 ? 8.8 : (n >= 8 ? 9.6 : 10.5));
  var html = '<div class="so-flow" style="--so-f:' + fs + 'px">';
  for (var i = 0; i < order.length; i++) {
    var pi = order[i];
    var isCur = (!adjust && cur === i);
    var isDone = adjust || (cur >= 0 && i < cur);
    var cls = 'so-chip' + (isCur ? ' is-cur' : (isDone ? ' is-done' : ''));
    html += '<span class="' + cls + '">';
    html += '<span class="so-no">' + (pi + 1) + '</span>';
    html += '<span class="so-nm">' + (state.playerNames[pi] || '') + '</span>';
    html += '</span>';
  }
  html += '</div>';
  return html;
}

/* v289：顺序发言面板（对局回顾纸片卡风）——先选起点号码，再按顺序逐人发言，队长固定最后 */
function renderSpeechStagePanel(m, reqSize) {
  var dir = state.speechDir;
  var nb = speechStartOptions();
  var h = '<div class="speech-info-card lady-ck so-card">';
  if (!dir) {
    var lno = (nb ? nb.leader : 0) + 1;
    h += '<div class="lady-ck-head"><span class="lady-ck-title">顺序轮流发言</span><span class="lady-ck-holder">待选起点</span></div>';
    h += '<div class="lady-ck-tip">队长 <b>' + lno + '号</b> 左右两侧邻座任选一位作为第一位；一圈每人发言一次，<b>队长最后</b>发言。</div>';
    h += '<div class="lady-ck-label">选择起点<i>队长 ' + lno + '号 的两侧邻座</i></div>';
    if (nb) {
      h += '<div class="lady-ck-seats so-pick">';
      h += '<button class="lady-ck-seat so-start" onclick="setSpeechStart(\'next\')"><span class="lady-ck-seat-no">' + (nb.next + 1) + '号</span><span class="so-start-hint">起点</span><span class="lady-ck-seat-name">' + (state.playerNames[nb.next] || '') + '</span></button>';
      h += '<button class="lady-ck-seat so-start" onclick="setSpeechStart(\'prev\')"><span class="lady-ck-seat-no">' + (nb.prev + 1) + '号</span><span class="so-start-hint">起点</span><span class="lady-ck-seat-name">' + (state.playerNames[nb.prev] || '') + '</span></button>';
      h += '</div>';
    }
    h += '</div>';
    return h;
  }
  var cur = state.currentSpeakerIdx;
  var total = state.speakerOrder.length;
  var curStart = state.speakerOrder[0];
  var spk = (cur >= 0 && cur < total) ? state.speakerOrder[cur] : null;
  var isLast = (spk !== null && cur === total - 1);
  h += '<div class="lady-ck-head"><span class="lady-ck-title">顺序轮流发言</span><span class="lady-ck-holder">第 <b>' + (cur + 1) + '</b> / <b>' + total + '</b> 位</span></div>';
  h += '<div class="lady-ck-tip">从 <b>' + (curStart + 1) + '号</b> 开始 · 每人发言一次 · 队长最后（第 ' + total + ' 位）</div>';
  if (spk !== null) {
    h += '<div class="so-now' + (isLast ? ' is-last' : '') + '">';
    h += '<span class="so-now-no">' + (spk + 1) + '</span>';
    h += '<div class="so-now-main"><span class="so-now-name">' + (spk + 1) + '号 ' + (state.playerNames[spk] || '') + (spk === m.leader ? ' ♔' : '') + '</span>';
    h += '<span class="so-now-meta">当前发言 · 第 ' + (cur + 1) + ' / ' + total + ' 位' + (spk === m.leader ? ' · 队长收尾' : '') + '</span></div>';
    h += '</div>';
  }
  h += '<div class="lady-ck-label">发言顺序<i>共 ' + total + ' 位</i></div>';
  h += speechOrderChipsHTML();
  /* v294：起点选定后不再提供「调整起点」按钮（起点只在开局选一次，避免误触重排顺序） */
  if (spk !== null) {
    h += '<div class="so-actions"><button class="lady-ck-save" onclick="speakEnd()">' + (isLast ? '队长发言结束' : '下一位发言') + '</button></div>';
  }
  h += '</div>';
  return h;
}

/* v289：队长发言结束后的「调整上车名单」阶段（对局回顾纸片卡风），确认后直接进入投票 */
function renderLeaderAdjustStage(m, reqSize) {
  var h = '<div class="speech-info-card lady-ck so-card">';
  h += '<div class="lady-ck-head"><span class="lady-ck-title">队长调整上车名单</span><span class="lady-ck-holder">发言已结束</span></div>';
  h += '<div class="lady-ck-tip">队长可调整本轮上车名单，调整完 <b>直接进入投票</b>。</div>';
  h += '<div class="lady-ck-label">上车名单<i>已选 ' + m.team.length + ' / ' + reqSize + ' 人</i></div>';
  h += '<div class="lady-ck-seats so-team">';
  for (var i = 0; i < state.playerCount; i++) {
    var inTeam = m.team.indexOf(i) !== -1;
    var cls = 'lady-ck-seat ' + (inTeam ? 'on-team' : 'off-team') + (i === m.leader ? ' is-leader' : '');
    h += '<button class="' + cls + '" onclick="toggleTeamMember(' + i + ')"><span class="lady-ck-seat-no">' + (i + 1) + '号</span><span class="lady-ck-seat-name">' + (state.playerNames[i] || '') + (i === m.leader ? ' ♔' : '') + '</span></button>';
  }
  h += '</div>';
  if (state.excaliburEnabled) {
    var exRec = getExcaliburRecord(state.currentRound);
    var curHolder = (exRec && exRec.holder != null) ? exRec.holder : -1;
    var cands = [];
    for (var k = 0; k < m.team.length; k++) { if (m.team[k] !== m.leader) cands.push(m.team[k]); }
    if (cands.length) {
      h += '<div class="lady-ck-label">王者之剑持剑者<i>' + (curHolder >= 0 ? ((curHolder + 1) + '号 ' + (state.playerNames[curHolder] || '')) : '（未选）') + '</i></div>';
      h += '<div class="so-pick-row">';
      for (var c = 0; c < cands.length; c++) {
        var ci = cands[c];
        h += '<button class="lady-ck-res' + (ci === curHolder ? ' selected' : '') + '" onclick="setTeamHolderInline(' + ci + ')">剑 ' + (ci + 1) + '号 ' + (state.playerNames[ci] || '') + '</button>';
      }
      h += '</div>';
    }
  }
  h += '<div class="so-actions so-actions-block"><button class="lady-ck-save" onclick="confirmAdjustAndVote()">进入投票（' + m.team.length + ' / ' + reqSize + '）</button></div>';
  h += '</div>';
  return h;
}


function showAllModeExcaliburFeedback(list, idx, showLadyAfter) {
  if (idx < list.length) {
    var rec = list[idx];
    showExcaliburFeedbackModal(rec);
    // 覆写 ack 行为：关闭后继续显示下一条
    var origAck = window.ackExcaliburFeedback;
    window.ackExcaliburFeedback = function(r) {
      if (origAck) origAck(r);
      window.ackExcaliburFeedback = origAck;
      setTimeout(function() { showAllModeExcaliburFeedback(list, idx + 1, showLadyAfter); }, 100);
    };
  } else if (showLadyAfter) {
    setTimeout(function() { showLadyCheck(); }, 50);
  }
}

  // 仅在首次选队长（无发车尝试记录）时重置计数器，避免丢失已记录的发车失败历史
function showPerExcalFeedbackSequence(idx) {
  var seq = state._perExcalSeq;
  if (!seq || idx >= seq.length) {
    delete state._perExcalSeq;
    state._modalPausedTimer = false;
    showPerSpeakerModals();
    if (!state._modalPausedTimer) startTimer();
    return;
  }
  var rec = seq[idx];
  stopTimer();
  state._modalPausedTimer = true;
  showExcaliburFeedbackModal(rec);
    // 覆写 ack 行为：关闭后继续显示下一条
  var origAck = window.ackExcaliburFeedback;
  window.ackExcaliburFeedback = function(r) {
    var _rec = getExcaliburRecord(r);
    if (_rec) _rec.feedbackRecorded = true;
    closeModal();
    window.ackExcaliburFeedback = origAck;
    setTimeout(function() { showPerExcalFeedbackSequence(idx + 1); }, 100);
  };
}

function transitionToVotes() {
  state._teamConfirmedPending = false;
  // v289：投票阶段清掉发言顺序相关状态（顺序只用于展示，不参与投票）
  state._leaderAdjust = false;
  state._speechFinishedOrder = null;
  // v211：进入投票阶段，解除暂停状态
  state._timerUserPaused = false;
  var m = state.missions[state.currentRound];
  m.votes = {};
  for (var i = 0; i < state.playerCount; i++) {
    m.votes[i] = 'approve';
  }
  stopTimer();
  var el = $('timer-display');
  if (el) el.style.display = 'none';
  renderStepPanel();
}

function castVote(idx, type) {
  saveUndo();
  var m = state.missions[state.currentRound];
  /* v247：点「不同意」＝红色实心；再点同一按钮＝取消，回到未投（pending）状态。
     未投不计入赞成/反对，仅提示仍未投票。 */
  if (m.votes[idx] === type) m.votes[idx] = 'pending';
  else m.votes[idx] = type;
  renderStepPanel();
}

function allApprove() {
  saveUndo();
  var m = state.missions[state.currentRound];
  for (var i = 0; i < state.playerCount; i++) {
    m.votes[i] = 'approve';
  }
  renderStepPanel();
}

function allReject() {
  saveUndo();
  var m = state.missions[state.currentRound];
  for (var i = 0; i < state.playerCount; i++) {
    m.votes[i] = 'reject';
  }
  renderStepPanel();
}

function confirmVotes() {
  var m = state.missions[state.currentRound];
  var pc = state.playerCount;

  var approves = 0;
  var rejects = 0;
  var pendings = 0;
  for (var i = 0; i < pc; i++) {
    if (m.votes[i] === 'approve') approves++;
    else if (m.votes[i] === 'reject') rejects++;
    else pendings++;
  }
  /* v247：允许点击取消投票，全部取消时不做判定 */
  if (approves + rejects === 0) {
    toast('还没有人投票，请先选择赞成或反对', 'warn');
    return;
  }
  saveUndo();

  var _att = {
    team: m.team.slice(),
    votes: Object.assign({}, m.votes),
    leader: m.leader,
    approved: (approves > rejects)
  };
  // 每次组队都记录该次持剑者；未发车也保留，供历史/截图标注「剑在谁手上 · 未发车」
  if (state.excaliburEnabled) {
    var _exNow = getExcaliburRecord(state.currentRound);
    if (_exNow && _exNow.holder != null && _exNow.holder >= 0) {
      _att.ex = {
        round: state.currentRound,
        holder: _exNow.holder,                                      // v267：持剑者座位索引
        target: (_exNow.target != null && _exNow.target >= 0) ? _exNow.target : null,   // v267：用剑目标座位索引
        holderName: playerLabel(_exNow.holder),
        used: (_exNow.used === true || _exNow.used === false) ? _exNow.used : null,
        targetName: (_exNow.target != null && _exNow.target >= 0) ? playerLabel(_exNow.target) : '',
        leader: (m.leader != null && m.leader >= 0) ? m.leader : null,
        leaderName: (m.leader != null && m.leader >= 0) ? playerLabel(m.leader) : ''
      };
    }
  }
  m.launchAttempts.push(_att);

  applyLaunchTendencies();

  if (approves > rejects) {
    renderStepPanelWithResult();
  } else {
    clearExcaliburRecord(state.currentRound);
    m.launchFailures++;

    // Save tendency snapshot for this failed launch attempt
    var snap = {};
    for (var i = 0; i < pc; i++) {
      snap[i] = state.tendencies[i] != null ? state.tendencies[i] : 50;
    }
    state.roundTendencies.push({ v: snap, r: state.currentRound, a: m.launchFailures });

    if (m.launchFailures >= 5) {
      m.result = 'fail';
      m.failCount = 0;
      updateFinalTendencies();
      checkGameEnd();
      renderGame();
      var banner = '<div class="launch-fail-banner">第' + (state.currentRound + 1) + '轮连续 <span class="count">5</span> 次组队未通过，任务自动失败！</div>';
      $('launch-fail-area').innerHTML = banner;
      return;
    }

    m.leader = (m.leader + 1) % pc;
    state._lastLeaderIdx = m.leader;
    m.team = [];
    m.votes = {};

    renderGame();
    /* v257：去掉「赞成 X / 反对 Y / 未投 Z」计数，只保留未通过结论与轮换信息 */
    var banner = '<div class="launch-fail-banner">第' + (state.currentRound + 1) + '轮第 <span class="count">' + m.launchFailures + '</span> 次组队未通过！队长轮换至 ' + playerLabel(m.leader) + '</div>';
    $('launch-fail-area').innerHTML = banner;
    toast('组队未通过！队长轮换', 'warn');
  }
}

function applyLaunchTendencies() {
  var m = state.missions[state.currentRound];
  var si = state.selfIndex;
  var lastAttempt = m.launchAttempts[m.launchAttempts.length - 1];
  var myVote = si >= 0 ? lastAttempt.votes[si] : null;

  for (var i = 0; i < state.playerCount; i++) {
    if (!(i in state.tendencies)) state.tendencies[i] = 50;
    var vote = lastAttempt.votes[i];

    // 湖中女神：第一轮队长确认后自动设定持有者
    if (myVote && i !== si && (myVote === 'approve' || myVote === 'reject')) {
      if (vote === myVote) state.tendencies[i] += 2;
      else if (vote === 'approve' || vote === 'reject') state.tendencies[i] -= 2;
    }

    if (state.tendencies[i] < 0) state.tendencies[i] = 0;
    if (state.tendencies[i] > 100) state.tendencies[i] = 100;
  }
}

function renderStepPanelWithResult() {
  var m = state.missions[state.currentRound];
  var c = $('step-container');
  var h = '';

  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">';
  h += '<span class="step-label">第' + (state.currentRound + 1) + '轮 · 需要 ' + m.size + ' 人出任务</span>';
  h += '<span style="font-size:13px;color:var(--text-dim)">进行中</span></div>';

  /* v256：组长 → 队伍座位号 + 投票颜色（蓝=同意 / 红=反对）+ 剑 + 发车 */
  var _svLeaderNum = (m.leader !== null && m.leader !== undefined && m.leader >= 0) ? (m.leader + 1) : null;
  var _svTeamNums = [], _svTeamTips = {};
  for (var _st = 0; _st < (m.team || []).length; _st++) {
    _svTeamNums.push(m.team[_st] + 1);
    _svTeamTips[m.team[_st] + 1] = playerLabel(m.team[_st]);
  }
  var _svVotes = {}, _svVoteTips = {};
  for (var _svp = 0; _svp < state.playerCount; _svp++) {
    _svVotes[_svp + 1] = (m.votes || {})[_svp];
    _svVoteTips[_svp + 1] = playerLabel(_svp);
  }
  var _exNow = (typeof getExcaliburRecord === 'function') ? getExcaliburRecord(state.currentRound) : null;
  var _svSword = null;
  if (_exNow && _exNow.holder !== null && _exNow.holder !== undefined && _exNow.holder >= 0) {
    _svSword = { text: '剑' + (_exNow.holder + 1), tip: '王者之剑 · ' + playerLabel(_exNow.holder) };
  }
  h += '<div class="sv-block" style="margin-bottom:8px">';
  h += svTeamRowHTML({
    leaderNum: _svLeaderNum,
    leaderTip: (m.leader !== null && m.leader !== undefined && m.leader >= 0) ? ('队长 ' + playerLabel(m.leader)) : '',
    teamNums: _svTeamNums,
    teamTips: _svTeamTips,
    sword: _svSword,
    fate: 'pass'
  });
  h += svVoteRowHTML({ pc: state.playerCount, votes: _svVotes, tips: _svVoteTips });
  h += '</div>';

  /* v247：未投（pending）单独统计，不再把「取消」误算成反对 */
  var approves = 0, rejects = 0, pendings = 0;
  for (var _vi = 0; _vi < state.playerCount; _vi++) {
    var _vv = m.votes[_vi];
    if (_vv === 'approve') approves++;
    else if (_vv === 'reject') rejects++;
    else pendings++;
  }
  h += '<div style="font-size:13px;color:var(--text-dim);margin-bottom:6px">组队通过</div>';
  /* v257：任务牌组挂在最后一次组队行下方，牌数=出任务人数，红=失败票、绿=成功票 */
  /* v293：对局界面同样按本轮轮次取剑记录，输出「剑徽 + 圈号」用剑行 */
  h += svMissionTilesHTML(m, m.team, { idx: true, excalRound: (m.round !== undefined && m.round !== null) ? m.round : null });
  h += '<div style="height:6px"></div>';

  h += buildExcaliburPreResultPanel(m);
  h += '<hr style="border-color:var(--border);margin-bottom:10px">';
  h += '<div class="step-label" style="display:flex;align-items:center;gap:6px">步骤D：任务结果</div>';
  h += '<div class="mission-result-area">';
  h += '<div class="mission-btn success-btn' + (m.result === 'success' ? ' selected' : '') + '" onclick="setMissionResult(\'success\')"><span class="mission-icon">&#128737;</span><span class="mission-label">成功</span></div>';
  h += '<div class="mission-btn fail-btn' + (m.result === 'fail' ? ' selected' : '') + '" onclick="setMissionResult(\'fail\')"><span class="mission-icon">&#128481;</span><span class="mission-label">失败</span></div>';
  h += '</div>';
  h += '<div id="fail-count-row" class="fail-count-row" style="display:none">';
  h += '<div class="step-label">失败票数量</div>';
  h += '<div class="fail-count-btns" id="fail-count-btns"></div></div>';
  h += '<div style="text-align:center;margin-top:10px"><button class="btn primary" id="btn-finalize" style="display:none" onclick="finalizeMission()">确认任务结果，进入下一轮</button></div>';
  c.innerHTML = h;

  if (m.result) {
    document.getElementById('btn-finalize').style.display = 'inline-flex';
    if (m.result === 'fail') showFailCountSelector();
  }
}

function setMissionResult(result) {
  saveUndo();
  var m = state.missions[state.currentRound];
  /* v247：再次点击同一结果＝取消选择，且点击后立即同步两个按钮的选中态（红色实心/金色实心） */
  if (m.result === result) {
    m.result = null;
    m.failCount = 0;
    document.getElementById('fail-count-row').style.display = 'none';
    var btnsOff = document.querySelectorAll('#step-container .mission-btn');
    btnsOff.forEach(function(b) { b.classList.remove('selected'); });
    document.getElementById('btn-finalize').style.display = 'none';
    return;
  }
  m.result = result;
  if (result === 'fail') {
    m.failCount = 0;
    m.failVoters = [];   // v192：切换为失败时清空旧的失败票归属
    showFailCountSelector();
  } else {
    m.failCount = 0;
    m.failVoters = [];
    m.shieldedFails = 0;   // v194：改判成功时清掉保护轮「1 张失败票被抵消」标记
    document.getElementById('fail-count-row').style.display = 'none';
  }
  /* v247：即时刷新 success-btn / fail-btn 的 selected，避免点击后无视觉反馈 */
  var btns = document.querySelectorAll('#step-container .mission-btn');
  btns.forEach(function(b) {
    var isSuccess = b.classList.contains('success-btn');
    b.classList.toggle('selected', (result === 'fail') === !isSuccess);
  });
  document.getElementById('btn-finalize').style.display = 'inline-flex';
}

function showFailCountSelector() {
  var m = state.missions[state.currentRound];
  document.getElementById('fail-count-row').style.display = 'block';
  var fc = '';
  for (var i = 1; i <= m.team.length; i++) {
    fc += '<div class="fail-count-btn' + (m.failCount === i ? ' selected' : '') + '" onclick="setFailCount(' + i + ')">' + i + '</div>';
  }
  document.getElementById('fail-count-btns').innerHTML = fc;
  document.getElementById('btn-finalize').style.display = 'inline-flex';
}

function setFailCount(n) {
  saveUndo();
  var m = state.missions[state.currentRound];
  /* v247：再点同一票数＝取消选择（回到未选择），保证红色实心选中态可逆 */
  m.failCount = (m.failCount === n) ? 0 : n;
  var btns = document.querySelectorAll('#fail-count-btns .fail-count-btn');
  btns.forEach(function(b) {
    b.className = 'fail-count-btn' + (parseInt(b.textContent) === m.failCount ? ' selected' : '');
  });
}

function finalizeMission() {
  saveUndo();
  var m = state.missions[state.currentRound];
  if (!m.result) { toast('请选择任务结果', 'warn'); return; }
  if (m.result === 'fail' && !m.failCount) { toast('请选择失败票数量', 'warn'); return; }
  if (state.excaliburEnabled) {
    var exRec = getExcaliburRecord(state.currentRound);
    if (!exRec || exRec.holder < 0) { toast('请先指定王者之剑持剑者', 'warn'); return; }
    if (exRec.used === null || exRec.used === undefined) { toast('请先确认王者之剑是否使用', 'warn'); return; }
    if (exRec.used === true && (exRec.target === null || exRec.target === undefined)) { toast('请选择王者之剑使用目标', 'warn'); return; }
  }

  /* v273：结算这里不再自动扣失败票、也不再自动把任务结果翻成成功。
     失败票张数与出票人由玩家在结束页按牌局实际（剑翻之后）录入，显示层直接以录入事实为准。
     原因：此前「剑目标在队内 + 本轮失败」就被当成「目标原打失败票、被剑改成成功票」倒扣一张，
     但目标也可能本来是成功票、被剑改成失败票（例：1~4 号全成功、剑对 1 号 → 实际 1 张失败票），
     倒扣会把 1 张算成 0 张、结果也跟着错。 */
  if (state.excaliburEnabled) {
    var _exKeep = getExcaliburRecord(state.currentRound);
    if (_exKeep && _exKeep.used === true && _exKeep.target !== null
      && _exKeep.target !== undefined && _exKeep.target >= 0) {
      _exKeep.flipCause = 'ex';
    }
  }

  // 第4轮保护轮：需2张失败票任务才失败，1张失败任务仍成功（6人局例外，无保护）
  if (state.currentRound === 3 && m.result === 'fail' && (m.failCount || 0) === 1 && state.playerCount !== 6) {
    m.result = 'success';
    m.failCount = 1;
    m.shieldedFails = 1;
    toast('已取消');
  }

  stopTimer();
  state.speakerOrder = [];
  state.currentSpeakerIdx = -1;
  updateFinalTendencies();

  // 王者之剑：记录翻转后的任务结果（供历史详情/截图展示）
  if (state.excaliburEnabled) {
    var _exFin = getExcaliburRecord(state.currentRound);
    if (_exFin) {
      _exFin.flipAfterResult = m.result;
      /* v269：发车时 used/target 往往还没确定（快照写入时 used=null），结算后回填最后一次组队快照，
         否则复盘「第N次」组队行只显示「剑 1号」，看不到「对 3号 已用」。 */
      var _lastLa = (m.launchAttempts && m.launchAttempts.length) ? m.launchAttempts[m.launchAttempts.length - 1] : null;
      if (_lastLa && _lastLa.ex && _exFin.holder !== null && _exFin.holder !== undefined && _exFin.holder >= 0) {
        _lastLa.ex.holder = _exFin.holder;
        _lastLa.ex.holderName = playerLabel(_exFin.holder);
        if (_exFin.used === true || _exFin.used === false) _lastLa.ex.used = _exFin.used;
        if (_exFin.used === true && _exFin.target !== null && _exFin.target !== undefined && _exFin.target >= 0) {
          _lastLa.ex.target = _exFin.target;
          _lastLa.ex.targetName = playerLabel(_exFin.target);
        }
      }
    }
  }

  // Capture tendency snapshot for this round
  var snap = {};
  for (var i = 0; i < state.playerCount; i++) {
    snap[i] = state.tendencies[i] != null ? state.tendencies[i] : 50;
  }
  state.roundTendencies.push({ v: snap, r: state.currentRound, a: 0 });

  var hasLancelot = state.activeRoles.indexOf('兰斯洛特(蓝)') !== -1 || state.activeRoles.indexOf('兰斯洛特(红)') !== -1;
  if (hasLancelot && state.currentRound >= 1) {
    var sc = state.missions.filter(function(mm) { return missionFinalSuccess(mm); }).length;
    var fc = state.missions.filter(function(mm) { return mm.result === 'fail'; }).length;
  console.log('[debug-finalizeMission] round=' + state.currentRound + ' hasLancelot=' + hasLancelot + ' sc=' + sc + ' fc=' + fc + ' excalEnabled=' + state.excaliburEnabled + ' timerMode=' + state.timerMode);
    if (sc >= 3 || fc >= 3) {
      console.log('[debug-finalizeMission] game decided, skip Lancelot draw');
      // 已决定胜负，跳过抽卡直接推进游戏结束
      checkGameEnd();
      renderGame();
    } else {
      console.log('[debug-finalizeMission] entering Lancelot auto-draw');
      applyLancelotAutoDraw(state.currentRound);
    }
  } else {
    checkGameEnd();
    renderGame();
  }
}

function updateFinalTendencies() {
  var m = state.missions[state.currentRound];
  var si = state.selfIndex;
  var myVote = si >= 0 ? m.votes[si] : null;
  var result = m.result;

  for (var i = 0; i < state.playerCount; i++) {
    if (!(i in state.tendencies)) state.tendencies[i] = 50;

    var vote = m.votes[i];
    var inTeam = m.team.indexOf(i) !== -1;

    if (result === 'success') {
      if (vote === 'approve') state.tendencies[i] += 5;
      if (vote === 'reject') state.tendencies[i] -= 5;
      if (inTeam) state.tendencies[i] += 3;
    } else {
      if (vote === 'approve') state.tendencies[i] -= 8;
      if (vote === 'reject') state.tendencies[i] += 8;
      if (inTeam && vote === 'approve') state.tendencies[i] -= 10;
      if (!inTeam && vote === 'reject') state.tendencies[i] += 5;
      if (inTeam) state.tendencies[i] -= 3;
    }

    // 嫌疑值微调：基于投票一致性，不参考本人身份（v247：未投 pending 不参与一致性判断）
    if (myVote && myVote !== 'pending' && i !== si && (vote === 'approve' || vote === 'reject')) {
      if (vote === myVote) state.tendencies[i] += 2;
      else state.tendencies[i] -= 2;
    }

    if (state.tendencies[i] < 0) state.tendencies[i] = 0;
    if (state.tendencies[i] > 100) state.tendencies[i] = 100;
  }
}

function checkGameEnd() {
  var successCount = state.missions.filter(function(mm) { return missionFinalSuccess(mm); }).length;
  var failCount = state.missions.filter(function(mm) { return mm.result === 'fail'; }).length;

  if (failCount >= 3) {
    state.winner = 'evil';
    stopTimer();
    showPage('end');
    return;
  }
  if (successCount >= 3) {
    state.assassinTarget = null;
    state.assassinFromMission = true;
    state._assassinAfterRound = state.currentRound;
    stopTimer();
    showPage('end');
    return;
  }

  state.currentRound++;
  if (state.currentRound >= 5) state.currentRound = 4;
  state._ladyCheckTriggeredThisRound = false;
  state._ladyPickSel = -1;           // v252：进入新回合重置湖中女神选中高亮
}

/* ==================== ASSASSIN PHASE (inline on end page) ==================== */
function renderEndAssassinPick() {
  var h = '<div id="assassin-countdown-display"></div>';
  h += '<p class="sub">好人方已完成 3 轮任务，请刺客选择刺杀目标（可参考下方复盘信息）</p>';
  h += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">';
  for (var i = 0; i < state.playerCount; i++) {
    h += '<button class="assassin-target-btn' + (state.assassinTarget === i ? ' selected' : '') + '" onclick="pickEndAssassinTarget(' + i + ')">' + playerLabel(i) + '</button>';
  }
  h += '</div>';
  h += '<div style="text-align:center;margin-top:14px">';
  h += '<button class="btn primary" onclick="confirmEndAssassin()"';
  if (state.assassinTarget === null) h += ' disabled';
  h += '>确认刺杀目标</button></div>';
  $('end-assassin-pick-area').innerHTML = h;
  startAssassinTimer();
}

function pickEndAssassinTarget(idx) {
  state.assassinTarget = idx;
  var btns = document.querySelectorAll('#end-assassin-pick-area .assassin-target-btn');
  btns.forEach(function(b, i) {
    b.className = 'assassin-target-btn' + (i === idx ? ' selected' : '');
  });
  var confirmBtn = document.querySelector('#end-assassin-pick-area .btn.primary');
  if (confirmBtn) confirmBtn.disabled = false;
}

function confirmEndAssassin() {
  stopAssassinTimer();
  if (state.assassinTarget === null) return;
  $('end-assassin-pick-area').style.display = 'none';
  $('end-assassin-resolve-area').style.display = 'block';
  $('end-target-name').textContent = playerLabel(state.assassinTarget);
}

/* ==================== END PANEL ==================== */
function getTakenUniqueRoles(exceptIdx) {
  var taken = {};
  for (var i = 0; i < state.playerCount; i++) {
    if (i === exceptIdx) continue;
    var role;
      // 已决定胜负，跳过抽卡直接推进游戏结束
    if (state._swapEndRole && (i in state._swapEndRole)) {
      role = state._swapEndRole[i];
    } else {
      var sel = document.getElementById('end-role-' + i);
      role = sel ? sel.value : '';
    }
    if (role && UNIQUE_ROLES.indexOf(role) !== -1) {
      taken[role] = true;
    }
  }
  return taken;
}

function renderEndIdentityDropdowns() {
  if (state._renderingIdentities) return;
  state._renderingIdentities = true;
  var grid = $('end-identity-grid');
  var h = '';
  for (var i = 0; i < state.playerCount; i++) {
    var taken = getTakenUniqueRoles(i);
    var curSel = document.getElementById('end-role-' + i);
    var curVal = curSel ? curSel.value : '';
      // 已决定胜负，跳过抽卡直接推进游戏结束
    var isSwapped = state._swapEndRole && (i in state._swapEndRole);
    if (isSwapped) { curVal = state._swapEndRole[i]; }
    // 自动填入已知身份（如刺杀中确认的梅林），被互换的玩家跳过自动填入
    if (!curVal && !isSwapped && state.autoRoles && state.autoRoles[i]) {
      curVal = state.autoRoles[i];
    }

    h += '<div class="end-player-row">';
    // 临时玩家（"玩家N"）显示为可编辑行内输入框，而非静态文本
    var isTemp = /^玩家\d+$/.test(state.playerNames[i]);
    if (isTemp) {
      h += '<input type="text" id="end-name-' + i + '" value="' + escapeHtml(state.playerNames[i]) + '"';
      h += ' style="width:60px;padding:3px 5px;border-radius:4px;border:1px dashed var(--border);background:transparent;color:var(--text-dim);font-size:12px;outline:none;text-align:center"';
      h += ' title="临时玩家，可修改姓名">';
    } else {
      h += '<span class="ep-name">' + playerLabel(i) + '</span>';
    }
    h += '<select id="end-role-' + i + '" onchange="onEndRoleChange(' + i + ')">';
    h += '<option value="">-- 未选 --</option>';
    for (var j = 0; j < state.activeRoles.length; j++) {
      var r = state.activeRoles[j];
      if (UNIQUE_ROLES.indexOf(r) !== -1 && taken[r] && r !== curVal) continue;
      h += '<option value="' + r + '"' + (r === curVal ? ' selected' : '') + '>' + r + '</option>';
    }
    h += '</select>';
    h += '<button class="btn small swap-seat-btn" id="end-swap-role-' + i + '" onclick="swapEndRole(' + i + ')" title="互换身份">⇄</button>';
    // 混子跟随目标行内下拉（仅当角色为混子且未选择目标时显示）
    if (curVal === '混子' && state._huntFollowTarget === undefined) {
      h += '<select id="end-hunt-target" style="font-size:11px;padding:3px 4px;border-radius:4px;border:1px solid var(--gold-light);background:var(--bg-card);color:var(--gold-light);cursor:pointer;margin-left:4px;min-height:30px">';
      h += '<option value="">混谁？</option>';
      for (var hi = 0; hi < state.playerCount; hi++) {
        if (hi === i) continue;
        h += '<option value="' + hi + '">' + playerLabel(hi) + '</option>';
      }
      h += '</select>';
    }
    h += '</div>';
  }
  grid.innerHTML = h;
  state._renderingIdentities = false;
}

function swapEndRole(idx) {
  if (_endSwapRoleFirst === null) {
    _endSwapRoleFirst = idx;
    var btn = document.getElementById('end-swap-role-' + idx);
    if (btn) { btn.classList.add('swapping'); btn.textContent = '⇄'; }
    toast('已选中 ' + playerLabel(idx) + '，再点另一位的互换按钮完成互换');
  } else if (_endSwapRoleFirst === idx) {
    _endSwapRoleFirst = null;
    var btn = document.getElementById('end-swap-role-' + idx);
    if (btn) { btn.classList.remove('swapping'); btn.textContent = '⇄'; }
    toast('已取消');
  } else {
    var a = _endSwapRoleFirst;
    var b = idx;
    var selA = document.getElementById('end-role-' + a);
    var selB = document.getElementById('end-role-' + b);
    var valA = selA ? selA.value : '';
    var valB = selB ? selB.value : '';
    _endSwapRoleFirst = null;
      // 已决定胜负，跳过抽卡直接推进游戏结束
    var prevBtn = document.getElementById('end-swap-role-' + a);
    if (prevBtn) { prevBtn.classList.remove('swapping'); prevBtn.textContent = '⇄'; }
    // 不能直接 sel.value = ...，因为目标值可能不在对方下拉框选项里（被 taken 过滤了）
    // 用临时映射让 renderEndIdentityDropdowns 读取交换后的值来重建
    state._swapEndRole = {};
    state._swapEndRole[a] = valB;
    state._swapEndRole[b] = valA;
    renderEndIdentityDropdowns();
    delete state._swapEndRole;
    toast(playerLabel(a) + ' 与 ' + playerLabel(b) + ' 身份已互换');
  }
}

/* ==================== v202 P0：局末战报一键复制 ==================== */
// 局数序号：按「当日已保存历史局数 + 1」推算，取不到时返回 0 表示不展示
function endReportDaySeq() {
  try {
    var hist = loadHistory() || [];
    var today = _bjDate();
    var n = 0;
    for (var i = 0; i < hist.length; i++) {
      var r = hist[i];
      if (!r) continue;
      var d = r.date || (r.startTime ? String(r.startTime).slice(0, 10) : '');
      if (d === today) n++;
    }
    return n + 1;
  } catch (e) { return 0; }
}

function endReportRoles() {
  var roles = [];
  for (var i = 0; i < state.playerCount; i++) {
    var role = '';
    if (state._swapEndRole && (i in state._swapEndRole)) {
      role = state._swapEndRole[i];
    } else {
      var sel = document.getElementById('end-role-' + i);
      if (sel) role = sel.value;
    }
    if (!role && state.autoRoles && state.autoRoles[i]) role = state.autoRoles[i];
    if (!role && state.playerRoles && state.playerRoles[i]) role = state.playerRoles[i];
    roles.push(role || '');
  }
  return roles;
}

function endReportTeamText(team) {
  if (!team || !team.length) return '未记录';
  var arr = [];
  for (var i = 0; i < team.length; i++) {
    var idx = team[i];
    if (idx === null || idx === undefined || idx < 0) continue;
    arr.push(playerLabel(idx));
  }
  return arr.length ? arr.join('、') : '—';
}

function buildEndReportText() {
  var lines = [];
  lines.push('【阿瓦隆战报】');
  var seq = endReportDaySeq();
  lines.push('日期：' + _bjDate());
  lines.push('人数：' + state.playerCount + ' 人');
  var winnerStr = state.winner === 'good' ? '好人方获胜' : (state.winner === 'evil' ? '反方获胜' : '未判定');
  lines.push('胜方：' + winnerStr);

    // 互换身份进行中时，用交换后的值
  var roles = endReportRoles();
  var gArr = [], eArr = [], nArr = [], uArr = [];
  for (var i = 0; i < state.playerCount; i++) {
    var role = roles[i];
    var label = playerLabel(i) + (role ? '（' + role + '）' : '');
    if (!role) { uArr.push(label); continue; }
    if (GOOD_ROLES.indexOf(role) !== -1) gArr.push(label);
    else if (EVIL_ROLES.indexOf(role) !== -1) eArr.push(label);
    else if (NEUTRAL_ROLES.indexOf(role) !== -1) nArr.push(label);
    else uArr.push(label);
  }
  lines.push('好人方（' + gArr.length + '）：' + (gArr.length ? gArr.join('、') : '无'));
  lines.push('反方（' + eArr.length + '）：' + (eArr.length ? eArr.join('、') : '无'));
  if (nArr.length) lines.push('中立（' + nArr.length + '）：' + nArr.join('、'));
  if (uArr.length) lines.push('未选身份（' + uArr.length + '）：' + uArr.join('、'));

  // 各轮任务结果
  lines.push('各轮任务：');
  var missions = state.missions || [];
  for (var r = 0; r < missions.length; r++) {
    var m = missions[r];
    if (!m) continue;
    var line = '第' + (r + 1) + '轮：';
    if (m.result === 'success') {
      line += '成功';
    } else if (m.result === 'fail') {
      line += '失败';
      var ft = failTicketText(m);
      if (ft !== '票数未记录') line += '（失败票 ' + ft + '）';
    } else {
      line += '未记录';
    }
    line += '｜队伍：' + endReportTeamText(m.team);
    if (m.result === 'fail' && m.failVoters && m.failVoters.length) {
      var voters = [];
      for (var vi = 0; vi < m.failVoters.length; vi++) {
        var vIdx = m.failVoters[vi];
        if (vIdx !== null && vIdx !== undefined && vIdx >= 0) voters.push(playerLabel(vIdx));
      }
      if (voters.length) line += '｜出票：' + voters.join('、');
    }
    lines.push(line);
  }

// 播报结束 / 跳过 / 关闭面板即停止（淡出后释放节点）
  lines.push('关键事件：');
  if (state.assassinTarget !== null && state.assassinTarget !== undefined) {
    var killOk = (state.winner === 'evil');
    lines.push('· 刺客刺杀：' + playerLabel(state.assassinTarget) + ' → ' + (killOk ? '刺杀成功，反方获胜' : '刺杀失败'));
  } else {
    lines.push('· 刺客刺杀：未进行');
  }
  var lady = state.ladyCheckHistory || [];
  if (lady.length === 0) {
    lines.push('· 湖中女神：本局未验证');
  } else {
    for (var li = 0; li < lady.length; li++) {
      var lr = lady[li];
      if (!lr) continue;
      lines.push('· 湖中女神（第' + (ladyRoundIdxBySeq(li) + 1) + '轮结束前）：' + ((lr.holder >= 0 ? (lr.holder + 1) + '号' : '?号')) + ' → ' + ((lr.target >= 0 ? (lr.target + 1) + '号' : '?号')) + ' → ' + ladyClaimLabel(lr.result));
    }
  }
  var exArr = state.excaliburHistory || [];
  if (exArr.length === 0) {
    lines.push('· 王者之剑：本局未使用');
  } else {
    for (var ei = 0; ei < exArr.length; ei++) {
      var er = exArr[ei];
      if (!er) continue;
      var t = '· 王者之剑（第' + ((er.round | 0) + 1) + '轮）：持剑者：' + playerLabel(er.holder);
      t += (er.used ? '，已使用' : '，未使用');
      if (er.target !== null && er.target !== undefined && er.target >= 0) t += ' → 目标 ' + playerLabel(er.target);
      if (er.claimedDirection) t += '，口径：' + excaliburDirectionLabel(er.claimedDirection);
      if (er.note) t += '，备注：' + er.note;
      lines.push(t);
    }
  }
  return lines.join('\n');
}

// 降级复制：临时textarea + execCommand('copy')
function endReportLegacyCopy(text) {
  var ta = null;
  try {
    ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;z-index:-1';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return !!ok;
  } catch (e) {
    try { if (ta && ta.parentNode) ta.parentNode.removeChild(ta); } catch (e2) {}
    return false;
  }
}

function posterNowTime() {
  var d = new Date();
  var h = d.getHours(), m = d.getMinutes();
  return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
}

function copyEndReport() {
  var text = '';
  try { text = buildEndReportText(); } catch (e) {
    toast('战报生成失败，请重试', 'warn');
    return;
  }
  function done() { toast('战报已复制，可直接粘贴发送'); }
  function fail() { toast('复制失败，请手动长按选择文本复制', 'warn'); }
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(done, function() {
        if (endReportLegacyCopy(text)) done(); else fail();
      });
      return;
    }
  } catch (e1) { /* 继续走降级*/ }
  if (endReportLegacyCopy(text)) done(); else fail();
}

/* ==================== v202 P0：一键再来一局 ==================== */
// 复用上一局「配置」（人数 / 名单 / 角色 / 湖女·圣剑开启/ 计时设置），
    // 清除首次点击按钮的高亮
function replaySameConfig() {
  var cfg = {
    playerCount: state.playerCount,
    playerNames: (state.playerNames || []).slice(),
    activeRoles: (state.activeRoles || []).slice(),
    ladyOfLakeEnabled: !!state.ladyOfLakeEnabled,
    excaliburEnabled: !!state.excaliburEnabled,
    timerMode: state.timerMode,
    timerSeconds: state.timerSeconds
  };
  var cfgOk = !!cfg.playerCount && !!MISSION_COUNTS[cfg.playerCount] && cfg.activeRoles.length > 0;
  if (!cfgOk) {
    toast('上一局配置不完整，请返回设置页重新配置', 'warn');
    showPage('setup');
    return;
  }
  try { stopAssassinTimer(); } catch (e1) {}
  try { stopTimer(); } catch (e2) {}
  state.playerCount = cfg.playerCount;
  state.playerNames = cfg.playerNames;
  for (var i = 0; i < state.playerCount; i++) {
    if (!state.playerNames[i]) state.playerNames[i] = '玩家' + (i + 1);
  }
  state.activeRoles = cfg.activeRoles;
  state.ladyOfLakeEnabled = cfg.ladyOfLakeEnabled;
  state.excaliburEnabled = cfg.excaliburEnabled;
  state.timerMode = cfg.timerMode || 'all';
  state.timerSeconds = cfg.timerSeconds || 300;
// 播报结束 / 跳过 / 关闭面板即停止（淡出后释放节点）
  state.selfIndex = -1;
  state.myRole = null;
  state.playerRoles = [];
  state.excaliburHistory = [];
  state.knownIdentities = {};
  state._huntFollowTarget = undefined;
  state._swapEndRole = null;
  state._assassinTimerRemaining = 0;
  state._assassinTimerEnd = 0;
  _endSwapRoleFirst = null;
  // 复用既有开局流程：重建任务与全部运行时状态并进入队长选择阶段
  startGame();
  toast('已按上一局配置重新开局（' + state.playerCount + ' 人）');
}

function renderEnd() {
  _endSwapRoleFirst = null;
  // Assassin phase
  if (state.assassinFromMission && !state.winner) {
    $('end-assassin-card').style.display = 'block';
    if (state.assassinTarget === null) {
      // Phase 1: pick assassin target
      $('end-assassin-pick-area').style.display = 'block';
      $('end-assassin-resolve-area').style.display = 'none';
      renderEndAssassinPick();
    } else {
      // Phase 2: resolve result
      $('end-assassin-pick-area').style.display = 'none';
      $('end-assassin-resolve-area').style.display = 'block';
      $('end-target-name').textContent = playerLabel(state.assassinTarget);
    }
  } else {
    $('end-assassin-card').style.display = 'none';
  }

  // Show review on end page
  $('end-review-content').innerHTML = buildReviewHTML();

  // Add replay button
  var reviewCard = document.getElementById('end-review-card');
  if (reviewCard) {
    var existingBtn = document.getElementById('end-replay-btn');
    if (existingBtn) existingBtn.remove();
    var btnRow = document.createElement('div');
    btnRow.id = 'end-replay-btn';
    btnRow.className = 'nv-end-actions';
    // v202 P0：回合回放 / 复制战报 / 再来一局
    // v247：原「复盘回放」整页弹窗已废弃，改为打开当前回合的详情弹窗
    btnRow.innerHTML = ''
      + '<button class="btn primary nv-end-action" onclick="showReplay()">回合回放</button>'
      + '<button class="btn nv-end-action" onclick="copyEndReport()">复制战报</button>'
      + '<button class="btn nv-end-action" onclick="replaySameConfig()">再来一局</button>';
    reviewCard.appendChild(btnRow);
  }

  if (state.assassinFromMission && !state.winner) {
    $('winner-toggle').innerHTML = '';
  } else {
    var h = '<button class="winner-btn good' + (state.winner === 'good' ? ' selected' : '') + '" onclick="setWinner(\'good\')">&#128737; 好人方获胜</button>';
    h += '<button class="winner-btn evil' + (state.winner === 'evil' ? ' selected' : '') + '" onclick="setWinner(\'evil\')">&#128481; 反方获胜</button>';
    $('winner-toggle').innerHTML = h;
  }

  // 兰斯洛特反转状态由游戏中累计的反转记录自动判定
  if (state.lancelotFlipCount > 0) {
    state.lancelotFlipped = (state.lancelotFlipCount % 2 !== 0);
  }

  var sc = state.missions.filter(function(m) { return missionFinalSuccess(m); }).length;
  var fc = state.missions.filter(function(m) { return m.result === 'fail'; }).length;
  // v189：结束页复盘摘要补充失败票总数（缺失时标注未记录轮数）
  var failTickets = 0, unrecRounds = 0;
  for (var fr = 0; fr < state.missions.length; fr++) {
    var frm = state.missions[fr];
    if (!frm || frm.result !== 'fail') continue;
    if (failTicketText(frm) === '票数未记录') unrecRounds++;
    else failTickets += (parseInt(frm.failCount, 10) || 0);
  }
  var endSumText = sc + '轮成功 / ' + fc + '轮失败';
  if (fc > 0) {
    endSumText += '（失败票共 ' + failTickets + ' 张' + (unrecRounds > 0 ? '，' + unrecRounds + ' 轮票数未记录' : '') + '）';
  }
  $('end-round-summary').textContent = endSumText;

  renderEndIdentityDropdowns();
  // v192：失败轮次录入「谁打的失败」（无失败轮时整卡隐藏）
  renderEndFailVoterEntry();
  // 强制结束按钮：始终隐藏（v104：单机模式下不需要）
  var forceEndCard = $('end-force-end-card');
  if (forceEndCard) {
    forceEndCard.style.display = 'none';
  }
}

/* ==================== v192：结束页失败票归属录入（v194 起含保护轮成功；v195 起候选仅限队内；v279 起保护轮全成功不再录入） ==================== */
// v194：是否为「保护轮」——第4轮且非 6 人局（6 人局无保护轮规则）
function isProtectRound(roundIdx) {
  return (roundIdx | 0) === 3 && (state.playerCount || 0) !== 6;
}

/* ---------- v195：失败票出票者候选范围＝该轮「最终通过并执行任务」的队伍 ---------- */
// 取历史记录中该轮最终执行任务的队伍（玩家索引数组）
// 取用依据：state.missions[i].team。组队投票通过后该字段保留并在执行任务时被使用；
// 一旦投票被否决，confirmVotes 会立即执行 m.team = []，被否提案只保留在 launchAttempts 快照中。
// 因此轮末仍存在的 team 必然是「最后一次投票通过、实际执行任务」的那支队伍，不会取到被否的提案。
function missionExecutedTeamIdx(m) {
  if (!m) return [];
  var pc = state.playerCount || 0;
  var src = (m.team && m.team.length) ? m.team : [];
  var out = [];
  for (var i = 0; i < src.length; i++) {
    /* v272：历史记录里 team 存「N号 名字」文本，旧 parseInt 会把「1号 阿弟」算成 index 1，
       导致剑目标是 1 号时被误判「不在队内」，剑改票失效、任务结果又退回带失败票的旧口径。
       改用 seatIdxOfAny 兼容解析：数字 / 纯数字串 / 「N号 名字」→ 0-based 座位。 */
    var idx = (typeof seatIdxOfAny === 'function')
      ? seatIdxOfAny(src[i], (state && (state.identities || state.playerNames)) || null)
      : parseInt(src[i], 10);
    if (idx === null || idx === undefined || isNaN(idx) || idx < 0) continue;
    if (pc > 0 && idx >= pc) continue;
    if (out.indexOf(idx) === -1) out.push(idx);
  }
  out.sort(function(a, b) { return a - b; });
  return out;
}

// 取历史记录中该轮最终执行任务的队伍（玩家索引数组）
// 历史记录的 missions[].team 存的是「N号 名字」标签数组：优先按序号解析（改名后仍可匹配），
// 序号解析失败时再按名字与 identities 比对。
function historyExecutedTeamIdx(rec, roundIdx) {
  if (!rec || !rec.missions || !rec.missions[roundIdx]) return [];
  var m = rec.missions[roundIdx];
  var labels = (m.team && m.team.length) ? m.team : [];
  var ids = rec.identities || [];
  var out = [];
  for (var i = 0; i < labels.length; i++) {
    var s = String(labels[i] == null ? '' : labels[i]).trim();
    if (!s) continue;
    var hit = -1;
    var nm = /^(\d+)\s*号/.exec(s);
    if (nm) {
      var num = parseInt(nm[1], 10) - 1;
      for (var j = 0; j < ids.length; j++) {
        var pid = (ids[j].index != null) ? ids[j].index : j;
        if (pid === num) { hit = pid; break; }
      }
      if (hit === -1 && num >= 0 && num < ids.length) hit = num;
    }
    if (hit === -1) {
      var pure = s.replace(/^\d+\s*号\s*/, '').trim();
      for (var k = 0; k < ids.length; k++) {
        if ((ids[k].name || '') === pure) { hit = (ids[k].index != null) ? ids[k].index : k; break; }
      }
    }
    if (hit !== -1 && out.indexOf(hit) === -1) out.push(hit);
  }
  out.sort(function(a, b) { return a - b; });
  return out;
}

// 候选集合 = 该轮执行队伍成员 ∪ 已存的队外旧数据（旧脏值仍可见、可取消，但不再新增队外候选）
function failVoterCandidateIdx(teamIdx, selectedIdx) {
  var out = [];
  var i;
  for (i = 0; i < (teamIdx || []).length; i++) {
    if (out.indexOf(teamIdx[i]) === -1) out.push(teamIdx[i]);
  }
  for (i = 0; i < (selectedIdx || []).length; i++) {
    if (out.indexOf(selectedIdx[i]) === -1) out.push(selectedIdx[i]);
  }
  out.sort(function(a, b) { return a - b; });
  return out;
}

// v194：该轮是否展示失败票归属录入
//   失败轮 → 始终可录（v192 行为）
//   成功轮 → 保护轮成功（1 张失败票未致失败），或成功但被抵消过失败票（如王者之剑）
function failVoterEntryEnabled(roundIdx, m) {
  if (!m || !m.result) return false;
  if (m.result === 'fail') return true;
  if (m.result === 'success') {
    /* v279：只认「真的存在失败票」——保护轮全票通过不再显示出票人录入；
       被王者之剑翻成成功的那张仍算过程失败票（shieldedFails > 0），照旧可录入；
       已经录过出票人的轮次一律保留，便于查看与取消。 */
    if ((parseInt(m.shieldedFails, 10) || 0) > 0) return true;
    if (Array.isArray(m.failVoters) && m.failVoters.length > 0) return true;
  }
  return false;
}

// v194：该轮允许记录的失败票出票者上限（0 表示不限）
function failVoterMaxCount(roundIdx, m) {
  if (!m) return 0;
  if (m.result === 'fail') {
    var fc = parseInt(m.failCount, 10) || 0;
    if (fc <= 0) return state.playerCount || 0;            // 票数未记录的旧数据：不额外限制（沿用 v192）
    if (isProtectRound(roundIdx)) return Math.min(fc, 2);  // 保护轮判失败即由 2 张失败票造成
    return fc;
  }
  if (m.result === 'success') {
    var sf = parseInt(m.shieldedFails, 10) || 0;
    return Math.max(1, sf);                                // 成功轮最多 = 未致失败的失败票张数
  }
  return 0;
}

  // v194：成功轮（保护轮 1 张失败票未致失败）选中即视为该轮存在失败票；全部取消则还原为全票通过
function shieldedFailPrefix(roundIdx, m) {
  var sf = parseInt(m && m.shieldedFails, 10) || 0;
  return (isProtectRound(roundIdx) ? '保护轮 ' : '成功轮 ') + sf + ' 张失败票';
}

/* v269：王者之剑「改票」信息（复盘 / 历史详情 / 回合详情统一口径）
   返回 {canceled, target, targetName, legacy} 或 null。
   新对局：finalizeMission 结算时写入 m.exCanceled / m.exCanceledTarget（剑把目标打出的失败票改成成功票）。
   旧记录（v268 及以前无该字段）：剑 used=true + 目标在队内 + 本轮成功 + 失败票归属正是剑目标
   → 按「剑把该张失败票改成成功票」归因，避免被误写成「保护轮 1 张失败票」。 */
/* v272：取某个座位在「这一轮记录」里的名字（历史记录不能靠当前对局的 state.playerNames） */
function seatNameForMission(m, idx, rec) {
  var src = (m && m.team && m.team.length) ? m.team : [];
  for (var i = 0; i < src.length; i++) {
    var s0 = String(src[i] === null || src[i] === undefined ? '' : src[i]);
    var mm = /^(\d+)\s*号\s*(.*)$/.exec(s0);
    if (mm && parseInt(mm[1], 10) - 1 === idx && mm[2]) return mm[2].trim();
  }
  if (rec && rec.identities && rec.identities[idx] && rec.identities[idx].name) return rec.identities[idx].name;
  if (typeof state !== 'undefined' && state && state.playerNames && state.playerNames[idx]) return state.playerNames[idx];
  return '';
}
function seatLabelForMission(m, idx, rec) {
  var nm = seatNameForMission(m, idx, rec);
  return ((idx + 1) + '号 ' + (nm || '?')).replace(/\s+$/, '');
}
function exFlipInfo(m, round, rec) {
  /* v273：只承认「结算时明确写入 exCanceled」的记录（v269~v272 生成的旧对局）。
     不再按剑目标 + 本轮失败倒推「一定改掉了 1 张失败票」——那是开天眼。
     剑改票方向改由「剑目标是否在失败票出票人名单里」判定，见 excalFlipDir()。 */
  if (!m) return null;
  var canceled = parseInt(m.exCanceled, 10) || 0;
  if (canceled <= 0) return null;
  var tgt = (m.exCanceledTarget !== null && m.exCanceledTarget !== undefined) ? m.exCanceledTarget : null;
  var tNum = null;
  if (typeof tgt === 'number' && tgt >= 0) tNum = tgt;
  else if (typeof tgt === 'string') { var tm = /^(\d+)\s*号/.exec(tgt); if (tm) tNum = parseInt(tm[1], 10) - 1; }
  return { canceled: canceled, target: tNum, targetName: (tNum !== null ? seatLabelForMission(m, tNum, rec) : ''), legacy: false };
}

/* ==================== v272：王者之剑一句话说明（挂在任务牌组后的括号里） ==================== */
/* 座位索引解析：数字按 0-based 索引；「N号」「N号 名字」「纯数字串」按 1-based 座位号 - 1 */
function excalSeatOf(v) {
  if (v === null || v === undefined || v === '') return null;
  if (typeof v === 'number') return v >= 0 ? v : null;
  var s = String(v).trim();
  var m = /^(\d+)\s*号/.exec(s);
  if (m) return parseInt(m[1], 10) - 1;
  if (/^\d+$/.test(s)) return parseInt(s, 10) - 1;
  return null;
}

/* v272：旧记录（只有目标、没有 used 字段）视为已用剑——剑只有选定目标才会被记下来 */
function excalAsUsed(e) {
  if (!e) return null;
  if (e.used === true) return e;
  if (e.used === undefined || e.used === null) {
    if (e.target !== null && e.target !== undefined && e.target !== '') {
      var c = {}, k;
      for (k in e) { if (Object.prototype.hasOwnProperty.call(e, k)) c[k] = e[k]; }
      c.used = true;
      return c;
    }
  }
  return null;
}

/* v272：取本轮剑记录。优先本轮最后一次组队的剑快照，其次记录级 excaliburHistory（兼容 round 口径漂移）。 */
function excalRecForRound(m, round, rec) {
  var ats = (m && m.launchAttempts) || [];
  for (var i = ats.length - 1; i >= 0; i--) {
    var ee = excalAsUsed(ats[i] ? ats[i].ex : null);
    if (ee) return ee;
  }
  var rd = (round === null || round === undefined) ? NaN : parseInt(round, 10);
  if (isNaN(rd) || rd < 0) return null;
  var arr = (rec && Array.isArray(rec.excaliburHistory)) ? rec.excaliburHistory
    : ((typeof state !== 'undefined' && state && Array.isArray(state.excaliburHistory)) ? state.excaliburHistory : []);
  /* v274：轮次必须精确优先。旧写法一遇到 rd+1 的已用记录就返回，会把下一轮的剑串到本轮
     （例：第3轮没用剑、第4轮用了，第3轮也会显示「剑对3号：…」）。 */
  var soft = null, shift = null, hasExact = false;
  for (var k = 0; k < arr.length; k++) {
    var e = arr[k];
    if (!e) continue;
    var er = parseInt(e.round, 10);
    if (isNaN(er)) continue;
    var eu = excalAsUsed(e);
    if (er === rd) {
      hasExact = true;
      if (eu) return eu;
      if (!soft) soft = e;
    } else if (er === rd + 1) {
      /* 兼容旧记录 round 的 0-based / 1-based 漂移：仅当本轮没有自己的记录时才兜底 */
      if (eu && !shift) shift = eu;
    }
  }
  if (hasExact) return soft;
  return shift;
}

/* v272：本轮用剑的一句话（纯文本，不含括号）。本轮没用剑返回 ''。
   改票：「剑对3号：1张失败票→成功票」；用剑但没改到票：「剑对3号：未改票」 */
/* v273：剑改票方向 = 看「剑目标最终有没有出失败票」，只认结算录入事实，不做推断：
   - 目标在失败票出票人名单里   → 说明这一票最终是失败票 = 剑把成功票改成失败票（成功→失败）
   - 目标不在名单里（本轮有失败票）→ 说明这一票最终是成功票 = 剑把失败票改成成功票（失败→成功）
   - 本轮一张失败票都没有          → 只能是失败票被剑改成成功票（失败→成功）
   - 出票人还没录（有失败票但名单为空）→ 方向未知，只说「已使用」
   返回 'ok2fail' / 'fail2ok' / ''（未知）；目标是队外时返回 'invalid'。 */
function excalFlipDir(m, tIdx) {
  if (!m || tIdx === null || tIdx === undefined || tIdx < 0) return '';
  var teamIdx = (typeof missionExecutedTeamIdx === 'function') ? missionExecutedTeamIdx(m) : [];
  if (teamIdx.length && teamIdx.indexOf(tIdx) < 0) return 'invalid';
  /* v273：v269~v272 的旧记录结算时已把目标那张失败票扣掉并写入 exCanceled，
     方向是当时真实执行过的「失败→成功」，不要再按出票人名单二次推断。 */
  var _lgC = parseInt(m.exCanceled, 10) || 0;
  var _lgT = (m.exCanceledTarget !== null && m.exCanceledTarget !== undefined) ? m.exCanceledTarget : null;
  if (_lgC > 0 && _lgT === tIdx) return 'fail2ok';
  var fails = parseInt(m.failCount, 10) || 0;
  var fvArr = (typeof failVotersArray === 'function') ? failVotersArray(m) : [];
  var want = (tIdx + 1) + '号';
  var inFv = false;
  for (var i = 0; i < fvArr.length; i++) {
    if ((typeof numLabelOf === 'function' ? numLabelOf(fvArr[i]) : fvArr[i]) === want) { inFv = true; break; }
  }
  /* v274：方向必须结合「本轮最终结果」判定，不能只看目标是否在出票名单里。
     保护轮典型场景：任务最终成功、结算却仍录了 1 张失败票（出票人正是剑目标）——
     这一票就是被剑从失败翻成成功的那一张，必须显示「失败→成功」，而不是「成功→失败」。 */
  var _res = (m.result === 'success') ? 'success' : 'fail';
  if (fails <= 0) return 'fail2ok';
  if (inFv) return (_res === 'success') ? 'fail2ok' : 'ok2fail';
  return '';
}

function excalNoteText(m, round, rec) {
  var ex = excalRecForRound(m, round, rec);
  if (!ex || ex.used !== true) return '';
  var tIdx = excalSeatOf(ex.target);
  if (tIdx === null) tIdx = excalSeatOf(ex.targetName);
  if (tIdx === null || tIdx < 0) return '剑已使用';
  var who = (tIdx + 1) + '号';
  var dir = excalFlipDir(m, tIdx);
  if (dir === 'invalid') return '剑对' + who + '：未生效';
  if (dir === 'ok2fail') return '剑对' + who + '：成功→失败';
  if (dir === 'fail2ok') return '剑对' + who + '：失败→成功';
  return '剑对' + who + '：已使用';
}

/* v276：本轮「发车时剑在某号手上、事后确认不使用」的剑记录（used === false）。
   取不到或本轮其实已用剑时返回 null，绝不把「已用剑」误标成「未使用」。 */
function excalIdleRecForRound(m, round, rec) {
  var ats = (m && m.launchAttempts) || [];
  var soft = null;
  /* 优先认「本轮真正发车那次」的剑快照（approved === true）；旧记录缺 approved 时用票型兜底再退到任意快照 */
  for (var i = ats.length - 1; i >= 0; i--) {
    var e = ats[i] ? ats[i].ex : null;
    if (!e || e.used !== false) continue;
    if (ats[i].approved === true) return e;
    var _v = ats[i].votes || null, _ap = 0, _pc = (m && m.size) || 0;
    if (_v) {
      for (var _vk in _v) { if (_v[_vk] === 'approve') _ap++; }
      if (!_pc) { for (var _vk2 in _v) { _pc++; } }
      if (_pc && _ap > Math.floor(_pc / 2)) return e;
    }
    if (!soft) soft = e;
  }
  if (soft) return soft;
  var rd = (round === null || round === undefined) ? NaN : parseInt(round, 10);
  if (isNaN(rd) || rd < 0) return null;
  var arr = (rec && Array.isArray(rec.excaliburHistory)) ? rec.excaliburHistory
    : ((typeof state !== 'undefined' && state && Array.isArray(state.excaliburHistory)) ? state.excaliburHistory : []);
  for (var k = 0; k < arr.length; k++) {
    var e2 = arr[k];
    if (!e2 || e2.used !== false) continue;
    if (parseInt(e2.round, 10) === rd) return e2;
  }
  return null;
}

/* v276：本轮发车带剑但没用剑的一句话（纯文本，不含括号）：'剑在3号：未使用'。
   本轮已用剑（要显示改票方向）或本来没有剑时返回 ''。 */
function excalUnusedText(m, round, rec) {
  var usedRec = excalRecForRound(m, round, rec);
  if (usedRec && usedRec.used === true) return '';
  var idle = excalIdleRecForRound(m, round, rec);
  if (!idle) return '';
  var hIdx = excalSeatOf(idle.holder);
  if (hIdx === null || hIdx < 0) hIdx = excalSeatOf(idle.holderName);
  return (hIdx !== null && hIdx >= 0) ? ('剑在' + (hIdx + 1) + '号：未使用') : '剑：未使用';
}

/* v272：把剑说明渲染成牌组后的括号 HTML；无说明时返回 '' */
function excalNoteHTML(m, round, rec) {
  var t = excalNoteText(m, round, rec);
  /* v276：本轮发车带剑但没用剑 → 同一位置补「（剑在N号：未使用）」 */
  if (!t) t = excalUnusedText(m, round, rec);
  if (!t) return '';
  return '<span class="sv-tiles-excal">（' + escAttr(t) + '）</span>';
}

/* v269：本轮最终失败票张数（新记录结算时已扣掉剑改票部分；旧记录在此扣掉兼容归因的部分） */
function missionEffectiveFailCount(m, rec) {
  /* v273：失败票张数取结算时录入的实际张数。
     v274：若本轮王者之剑把某张失败票翻成成功票（= 最终结果成功、出票人名单里有剑目标），
     这一张不再计入净失败票——保护轮录入的 1 张失败票最终就是被剑翻掉的那张。 */
  var fc = parseInt(m && m.failCount, 10) || 0;
  if (fc <= 0) return 0;
  var _rd = (m && m.round !== null && m.round !== undefined) ? m.round : null;
  var _ex = (typeof excalRecForRound === 'function') ? excalRecForRound(m, _rd, rec || null) : null;
  if (_ex && _ex.used === true) {
    var _t = (typeof excalSeatOf === 'function') ? excalSeatOf(_ex.target) : null;
    if (_t === null || _t < 0) _t = (typeof excalSeatOf === 'function') ? excalSeatOf(_ex.targetName) : null;
    if (_t !== null && _t >= 0 && typeof excalFlipDir === 'function' && excalFlipDir(m, _t) === 'fail2ok') {
      return Math.max(fc - 1, 0);
    }
  }
  return fc;
}

/* v271：任务结果一律取「王者之剑改完之后」的最终结果。
   m.result 可能是旧记录结算时的「失败」，但剑已把失败票改成成功票、净失败票为 0 时，
   对外的一切结果展示（徽章 / 结果行 / 统计 / CSV）都按成功算。 */
function missionFinalResult(m, rec) {
  /* v273：结果就是结算时录入的结果，显示层不再二次改写 */
  if (!m || !m.result) return null;
  return (m.result === 'success') ? 'success' : 'fail';
}
function missionFinalSuccess(m, rec) { return missionFinalResult(m, rec) === 'success'; }

// 为每个「任务失败」的轮次（v194：以及保护轮成功）列出该轮执行队伍的成员（v195：仅队内），点选标记打失败票的玩家
function renderEndFailVoterEntry() {
  var card = document.getElementById('end-fail-voter-card');
  var grid = document.getElementById('end-fail-voter-grid');
  if (!card || !grid) return;
  var ms = state.missions || [];
  var rounds = [];
  for (var r = 0; r < ms.length; r++) {
    if (failVoterEntryEnabled(r, ms[r])) rounds.push(r);
  }
  if (!rounds.length) { card.style.display = 'none'; grid.innerHTML = ''; return; }

  var h = '';
  var renderedCount = 0;
  for (var k = 0; k < rounds.length; k++) {
    var r2 = rounds[k];
    var m = ms[r2];
    if (!Array.isArray(m.failVoters)) m.failVoters = [];
  // v195：只允许勾选该轮执行队伍内的玩家（已存的队外旧值仍在候选内，可点击取消）
    // 超时兜底：5 秒后如果还没结束，强制写本地并跳转
    var teamIdx = missionExecutedTeamIdx(m);
    var candIdx = failVoterCandidateIdx(teamIdx, m.failVoters);
    if (!candIdx.length) continue;
    renderedCount++;
    var max = failVoterMaxCount(r2, m);
    var isShielded = missionFinalSuccess(m);   // v271：按用剑后的结果判定
    var sf = parseInt(m.shieldedFails, 10) || 0;
    var fvFlip = exFlipInfo(m, r2);   // v269：王者之剑改票
    var title;
    if (fvFlip && fvFlip.canceled > 0) {
      /* v270：标题只写剑改完后的最终结果 */
      var _fvNet = missionEffectiveFailCount(m);
      title = '第' + (r2 + 1) + '轮 · 成功' + (_fvNet > 0 ? ('（含' + _fvNet + '张失败票）') : '');
    } else if (isShielded) {
      /* v271：成功轮只写净失败票，避免把过程量写进任务结果 */
      var _sfNet = missionEffectiveFailCount(m);
      title = '第' + (r2 + 1) + '轮 · ' + (isProtectRound(r2) ? '保护轮 · ' : '') + '成功'
        + (_sfNet > 0 ? ('（含' + _sfNet + '张失败票，未致失败）') : '');
    } else {
      title = '第' + (r2 + 1) + '轮 · ' + missionFailLabel(m);
    }
    var cntTxt = (fvFlip && fvFlip.canceled > 0)
      ? ('出票人 ' + m.failVoters.length + ' 人')
      : ('已选 ' + m.failVoters.length + ' 人');
    if (max > 0) cntTxt += '／上限 ' + max + ' 张';
    if (!isShielded && missionEffectiveFailCount(m) > 0) cntTxt += '／失败票 ' + missionEffectiveFailCount(m) + ' 张';
    h += '<div class="end-fv-round">';
    h += '<div class="end-fv-round-title">' + title + ' <span class="end-fv-count">' + cntTxt + '</span></div>';
    h += '<div class="end-fv-btns">';
    for (var ci = 0; ci < candIdx.length; ci++) {
      var i = candIdx[ci];
      var on = m.failVoters.indexOf(i) !== -1;
      var inTeam = teamIdx.indexOf(i) !== -1;
      var mark = inTeam ? '<span class="end-fv-team">队</span>'
        : '<span style="color:var(--orange);margin-left:4px;font-size:11px">非队内</span>';
      h += '<button type="button" class="btn small end-fv-btn' + (on ? ' on' : '') + '" onclick="toggleEndFailVoter(' + r2 + ',' + i + ')">'
        + escAttr(playerLabel(i)) + mark + '</button>';
    }
    h += '</div></div>';
  }
  if (!renderedCount) { card.style.display = 'none'; grid.innerHTML = ''; return; }
  card.style.display = 'block';
  grid.innerHTML = h;
}

function toggleEndFailVoter(round, idx) {
  var m = state.missions[round];
  if (!m) return;
  if (!Array.isArray(m.failVoters)) m.failVoters = [];
  // v195：只允许勾选该轮执行队伍内的玩家（已存的队外旧值仍在候选内，可点击取消）
  var candGuard = failVoterCandidateIdx(missionExecutedTeamIdx(m), m.failVoters);
  if (candGuard.indexOf(idx) === -1) return;
  var pos = m.failVoters.indexOf(idx);
  var max = failVoterMaxCount(round, m);
  if (pos === -1) {
    if (max > 0 && m.failVoters.length >= max) {
      try { toast('第' + (round + 1) + '轮最多记录 ' + max + ' 张失败票的归属', 'warn'); } catch (e) {}
      return;
    }
    m.failVoters.push(idx);
  } else {
    m.failVoters.splice(pos, 1);
  }
  m.failVoters.sort(function(a, b) { return a - b; });
  // v194：成功轮（保护轮 1 张失败票未致失败）选中即视为该轮存在失败票；全部取消则还原为全票通过
  if (m.result === 'success') {
    if (m.failVoters.length > 0) {
      var n = m.failVoters.length;
      m.failCount = n;
      m.shieldedFails = Math.max(parseInt(m.shieldedFails, 10) || 0, n);
    } else {
      m.failCount = 0;
      m.shieldedFails = 0;
    }
  }
  renderEndFailVoterEntry();
  if (m.result === 'fail' && m.failCount && m.failVoters.length > m.failCount) {
    try { toast('已选人数超过该轮失败票数（' + m.failCount + ' 张），仅记录不清空', 'warn'); } catch (e) {}
  }
}

/* ==================== END: TEMP PLAYER RENAME ==================== */
function renderEndTempPlayerRenames() {
  var tempPlayers = [];
  for (var i = 0; i < state.playerCount; i++) {
    var nm = state.playerNames[i];
    // 检测临时玩家：名字以"玩家"开头且后跟纯数字
    if (/^玩家\d+$/.test(nm)) {
      tempPlayers.push({ idx: i, name: nm });
    }
  }
  var card = $('end-rename-temp-card');
  if (tempPlayers.length === 0) {
    card.style.display = 'none';
    return;
  }
  card.style.display = 'block';
  var h = '';
  for (var j = 0; j < tempPlayers.length; j++) {
    var p = tempPlayers[j];
    h += '<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap">';
    h += '<span style="font-size:14px;min-width:50px;color:var(--text-dim)">' + playerLabel(p.idx) + '</span>';
    h += '<span style="color:var(--text-dim)">→</span>';
    h += '<input type="text" id="rename-temp-' + p.idx + '" value="' + p.name + '"';
    h += ' style="flex:1;padding:8px 10px;border-radius:6px;border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:15px;outline:none;min-width:120px">';
    h += '</div>';
  }
  $('end-rename-temp-grid').innerHTML = h;
}

function saveTempPlayerRenames() {
  for (var i = 0; i < state.playerCount; i++) {
    var input = document.getElementById('rename-temp-' + i);
    if (!input) continue;
    var newName = input.value.trim();
    if (!newName || newName === state.playerNames[i]) continue;
    // 检查是否与其他玩家重名
    var dup = false;
    for (var k = 0; k < state.playerCount; k++) {
      if (k !== i && state.playerNames[k] === newName) { dup = true; break; }
    }
    if (dup) { toast('名字「' + newName + '」已被其他玩家使用', 'warn'); continue; }
    // 更新 playerNames
    state.playerNames[i] = newName;
    // 若 namePool 中尚无此名字，加入
    if (namePool.indexOf(newName) === -1) {
      namePool.push(newName);
    }
  }
  saveNamePool();
  // 重新渲染身份下拉和改名列表
  if (typeof sb !== 'undefined' && sb) {
    sb.from('key_value').upsert({ key: 'name_pool', value: namePool, updated_at: new Date().toISOString() })
      .then(function(res) {
        if (res.error) console.warn('sync name_pool failed:', res.error);
      });
  }
  // 保存行内修改的临时玩家名称
  renderEndIdentityDropdowns();
  renderEndTempPlayerRenames();
  renderPlayerNames();
  toast('临时玩家名称已更新');
}

function onEndRoleChange(idx) {
  var sel = document.getElementById('end-role-' + idx);
  var role = sel ? sel.value : '';
  if (role && (UNIQUE_ROLES.indexOf(role) !== -1 || role === '混子')) {
    renderEndIdentityDropdowns();
  }
}

/* ==================== LANCELOT AUTO-DRAW ==================== */
function shuffleLancelotDeck() {
  var deck = [true, true, false, false, false, false, false]; // 2反转+5空白
  for (var i = deck.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
  }
  return deck;
}

function applyLancelotAutoDraw(round) {
  evSelScopeBegin('flip-m|' + round);
  if (!state.lancelotDeck || state.lancelotDeck.length === 0) {
    showLancelotDrawToast(null, round);
    checkGameEnd();
    renderGame();
    return;
  }

  // Count available cards
  var flipCount = 0, blankCount = 0;
  for (var i = 0; i < state.lancelotDeck.length; i++) {
    if (state.lancelotDeck[i]) flipCount++;
    else blankCount++;
  }
  var remaining = state.lancelotDeck.length;

  // Mode selection modal
  var html = '<h2>反转录入 · 第 ' + (round + 1) + ' 轮结束</h2>' +
    '<p style="font-size:14px;text-align:center;color:var(--text-dim);margin:8px 0">剩余牌堆：' + remaining + ' 张（反转 ' + flipCount + ' / 未反转 ' + blankCount + '）</p>' +
    '<div class="modal-actions" style="justify-content:center;gap:20px">' +
    '<button class="btn primary" id="lancelot-auto-draw-btn">自动抽卡</button>' +
    '<button class="btn" id="lancelot-manual-draw-btn">手动录入</button>' +
    '</div>';

  showModal(html);

  document.getElementById('lancelot-auto-draw-btn').addEventListener('click', function() {
    closeModal();
    lancelotDoAutoDraw(round);
  });

  document.getElementById('lancelot-manual-draw-btn').addEventListener('click', function() {
    closeModal();
    lancelotShowManualModal(round);
  });
}

function lancelotDoAutoDraw(round) {
  saveUndo();                       // v252：抽卡（含阵营反转）前建快照，保证可撤销回退
  // 生效回合按「录入时所在轮次 - 1」clamp 2~5（第3轮录入归第2轮结束，第4轮录入归第3轮结束）
  round = flipEffectiveRoundIdx(round);
  var card = state.lancelotDeck.shift();
  if (state.lancelotDrawResults.length <= round) {
    for (var i = state.lancelotDrawResults.length; i <= round; i++) state.lancelotDrawResults.push(null);
  }
  /* v268：同一回合重复录入时不再用后一次结果覆盖已发生的反转 */
  var _prevAuto = state.lancelotDrawResults[round];
  state.lancelotDrawResults[round] = (card === true || _prevAuto === true) ? true : card;
  recordDrawRound(round);           // v253-本地：抽过牌必记录该回合（抽到无变化也要留痕）
  if (card) {
    state.lancelotFlipCount++;
    state.lancelotFlipped = (state.lancelotFlipCount % 2 !== 0);
    state.lancelotRoundFlips[round] = true;
    recordFlipRound(round);         // 逐回合反转事件，多轮反转各自归位
  }
  clearEventRoundSel();             // v252：写入完成清空手选临时态
  showLancelotDrawToast(card, round);
  console.log('[debug-lancelotDraw] lancelot round=' + round + ' card=' + card + ' currentRound before checkGameEnd=' + state.currentRound);
  checkGameEnd();
  console.log('[debug-lancelotDraw] after checkGameEnd: currentRound=' + state.currentRound + ' winner=' + state.winner);
  renderGame();
}

function lancelotShowManualModal(round) {
  evSelScopeBegin('flip-n|' + round);
  // Re-count in case of edge cases
  var flipCount = 0, blankCount = 0;
  for (var i = 0; i < state.lancelotDeck.length; i++) {
    if (state.lancelotDeck[i]) flipCount++;
    else blankCount++;
  }

  var flipDisabled = flipCount === 0 ? ' disabled style="opacity:0.35;cursor:not-allowed"' : '';
  var blankDisabled = blankCount === 0 ? ' disabled style="opacity:0.35;cursor:not-allowed"' : '';

  var flipCard = '<div style="width:72px;height:72px;margin:0 auto 6px;border-radius:50%;overflow:hidden;border:2px solid #ff3030"><img src="images/兰斯洛特转移.png?v=3" style="width:100%;height:100%;object-fit:cover"></div>';
  var blankCard = '<div style="width:72px;height:72px;margin:0 auto 6px;border-radius:50%;background:rgba(150,150,150,0.2);border:2px solid #777;display:flex;align-items:center;justify-content:center;font-size:36px;color:#aaa">&#9675;</div>';

  var html = '<h2>反转录入 · 第 ' + (round + 1) + ' 轮结束</h2>' +
    '<p style="font-size:13px;text-align:center;color:var(--text-dim);margin:6px 0">请选择实际抽到的卡牌</p>' +
    '<div class="modal-actions" style="justify-content:center;gap:20px;flex-wrap:wrap">' +
    '<button class="btn" id="lancelot-manual-flip"' + flipDisabled + '>' + flipCard + '<span style="font-weight:700;color:var(--red-bright)">反转</span>' + (flipCount === 0 ? '<br><span style="font-size:10px;color:var(--text-dim)">已抽完</span>' : '') + '</button>' +
    '<button class="btn" id="lancelot-manual-blank"' + blankDisabled + '>' + blankCard + '<span>未反转</span>' + (blankCount === 0 ? '<br><span style="font-size:10px;color:var(--text-dim)">已抽完</span>' : '') + '</button>' +
    '</div>' +
    '<div class="modal-actions" style="margin-top:6px"><button class="btn" onclick="closeModal();applyLancelotAutoDraw(' + round + ')" style="font-size:12px">← 返回选择模式</button></div>';

  showModal(html);

  if (flipCount > 0) {
    document.getElementById('lancelot-manual-flip').addEventListener('click', function() {
      closeModal();
      lancelotDoManualDraw(round, true);
    });
  }
  if (blankCount > 0) {
    document.getElementById('lancelot-manual-blank').addEventListener('click', function() {
      closeModal();
      lancelotDoManualDraw(round, false);
    });
  }
}

function lancelotDoManualDraw(round, isFlip) {
  saveUndo();                       // v252：手动录入（含阵营反转）前建快照
  // 生效回合按「录入时所在轮次 - 1」clamp 2~5
  round = flipEffectiveRoundIdx(round);
  var idx = -1;
  for (var i = 0; i < state.lancelotDeck.length; i++) {
    if (state.lancelotDeck[i] === isFlip) { idx = i; break; }
  }
  if (idx === -1) { clearEventRoundSel(); return; } // Safety guard
  state.lancelotDeck.splice(idx, 1);

  if (state.lancelotDrawResults.length <= round) {
    for (var i = state.lancelotDrawResults.length; i <= round; i++) state.lancelotDrawResults.push(null);
  }
  /* v268：同一回合重复录入时不再用后一次结果覆盖已发生的反转 */
  var _prevMan = state.lancelotDrawResults[round];
  state.lancelotDrawResults[round] = (isFlip === true || _prevMan === true) ? true : isFlip;
  recordDrawRound(round);           // v253-本地：抽过牌必记录该回合（抽到无变化也要留痕）

  if (isFlip) {
    state.lancelotFlipCount++;
    state.lancelotFlipped = (state.lancelotFlipCount % 2 !== 0);
    state.lancelotRoundFlips[round] = true;
    recordFlipRound(round);         // 逐回合事件，多轮反转各自归位
  }

  clearEventRoundSel();             // v252：写入完成清空手选临时态
  showLancelotDrawToast(isFlip, round);
  checkGameEnd();
  renderGame();
}

function showLancelotDrawToast(card, round) {
  if (card === null) {
    showModal(
      '<h2>反转判定</h2>' +
      '<p style="font-size:16px;text-align:center;margin:10px 0">第 ' + (round + 1) + ' 轮结束</p>' +
      '<p style="font-size:14px;text-align:center;color:var(--orange)">牌堆已耗尽，本轮无法抽卡</p>' +
      '<div class="modal-actions"><button class="btn" onclick="closeModal()">确定</button></div>'
    );
    return;
  }
  var isFlip = card === true;
  var cardDisplay = isFlip
    ? '<div style="width:100px;height:100px;margin:12px auto;border-radius:50%;overflow:hidden;border:3px solid #ff3030;box-shadow:0 0 30px rgba(255,48,48,0.7);animation:lancelot-draw-reveal 0.6s ease-out"><img src="images/兰斯洛特转移.png?v=3" style="width:100%;height:100%;object-fit:cover"></div>'
    : '<div style="width:100px;height:100px;margin:12px auto;border-radius:50%;background:rgba(150,150,150,0.2);border:3px solid #777;display:flex;align-items:center;justify-content:center;font-size:42px;color:#aaa;animation:lancelot-draw-reveal 0.6s ease-out">&#9675;</div>';
  var msg = isFlip
    ? '<span style="color:var(--red-bright);font-weight:700">反转卡！阵营反转</span>'
    : '<span style="color:var(--text-dim)">未反转，无变化</span>';
  var statusNote = isFlip
    ? (state.lancelotFlipped ? '（当前状态：已反转）' : '（第2次翻转，恢复原阵营）')
    : '';
  var remaining = state.lancelotDeck ? state.lancelotDeck.length : 0;

  showModal(
    '<h2>反转判定 · 第 ' + (round + 1) + ' 轮结束</h2>' +
    cardDisplay +
    '<p style="font-size:16px;text-align:center;margin:8px 0">' + msg + ' ' + statusNote + '</p>' +
    '<p style="font-size:12px;text-align:center;color:var(--text-dim)">剩余牌堆：' + remaining + ' 张</p>' +
    '<div class="modal-actions"><button class="btn primary" onclick="closeModal()">确定</button></div>'
  );
}

// Legacy: kept for backward compatibility but no longer called from game flow
function resolveAssassin(isMerlin) {
  state.winner = isMerlin ? 'evil' : 'good';
  state.assassinFromMission = false;
  if (isMerlin && state.assassinTarget !== null) {
    state.autoRoles = state.autoRoles || {};
    state.autoRoles[state.assassinTarget] = '梅林';
  }
  $('end-assassin-card').style.display = 'none';
  renderEnd();
  toast(isMerlin ? '刺杀成功！反方获胜' : '刺杀失败！好人方获胜');
}

function setWinner(w) {
  state.winner = w;
  renderEnd();
}

/* v263：state → 记录快照（存档写入与「游戏中途截图」共用同一份映射，避免两套口径漂移）。
   identities 由调用方给出：存档传结束页选择的身份，中途截图传空身份（不展示、不落盘）。 */
function buildRecordSnapshot(identities) {
  var _uuid = generateUUID();
  /* 兰斯洛特变节标记：由 identities 的最终身份推导（存档与中途截图共用） */
  var lancelotFlips = {};
  for (var _li = 0; _li < state.playerCount; _li++) {
    var _lr = identities[_li] && identities[_li].role;
    if (_lr === '兰斯洛特(蓝)' || _lr === '兰斯洛特(红)') {
      lancelotFlips[_li] = state.lancelotFlipped;
    }
  }
  var record = {
    // v288：st/et 由修正后的 _bjNow 生成，本身就是北京时间，打标记防止被 UTC 迁移逻辑再 +8h
    _tzMigrated: true,
    _uuid: _uuid,
    date: _bjDate(),
    startTime: state.gameStartTime || '',
    endTime: _bjTimestamp(),
    // v289：不再写入 dailyGameNo / gameNoText（局次改由历史记录推算）
    playerCount: state.playerCount,
    winner: state.winner,
    identities: identities,
    lancelotFlips: lancelotFlips,
    lancelotRoundFlips: (state.lancelotRoundFlips || []).slice(),  // v252：逐回合变节标记（下标=回合，0-based）
    lancelotFlipRounds: (state.lancelotFlipRounds || []).slice(), // 逐回合挡刀事件（生效回合，0-based）
    lancelotDrawRounds: (state.lancelotDrawRounds || []).slice(), // v253-本地：逐回合抽过阵营转换牌（含抽到无变化）
    lancelotDrawResults: (state.lancelotDrawResults || []).map(function(x) {
      return (x === true || x === false) ? x : ((x && typeof x === 'object' && x.isFlip !== undefined) ? !!x.isFlip : null);
    }),   // v267：逐回合抽牌结果（反转=true / 未反转=false），来自游戏过程中弹出的结果窗口
    lancelotEnabled: (state.activeRoles.indexOf('兰斯洛特(蓝)') !== -1 || state.activeRoles.indexOf('兰斯洛特(红)') !== -1), // v253-本地：该局是否启用兰斯洛特
    lancelotFlipCount: state.lancelotFlipCount || 0,               // v252：变节次数（偶数次=最终未变节）
    activeRoles: state.activeRoles.slice(),
    roundTendencies: state.roundTendencies || [],
    assassinTarget: state.assassinTarget !== null ? playerLabel(state.assassinTarget) : null,
    assassinSuccess: (state.winner === 'evil' && state.assassinTarget !== null),
    assassinAfterRound: state._assassinAfterRound !== null ? state._assassinAfterRound : null,
    assassinFromMission: !!state.assassinFromMission,
    huntFollow: state._huntFollowTarget !== undefined ? state._huntFollowTarget : null,
    currentRound: state._assassinAfterRound !== null ? state._assassinAfterRound : state.currentRound,
    identityMarks: state.identityMarks.map(function(m) {
      return { target: m.target, targetName: playerLabel(m.target), level: m.level, timestamp: m.timestamp };
    }),
    missions: state.missions.map(function(m) {
      return {
        round: m.round,
        size: m.size,
        leader: m.leader !== null ? playerLabel(m.leader) : '',
        team: m.team.map(function(i) { return playerLabel(i); }),
        result: m.result,
        failCount: m.failCount,
        shieldedFails: m.shieldedFails || 0,
        exCanceled: m.exCanceled || 0,                                  // v269：王者之剑改成成功票的张数
        exCanceledTarget: (m.exCanceledTarget !== null && m.exCanceledTarget !== undefined) ? m.exCanceledTarget : null,
        failVoters: (m.failVoters || []).map(function(vi) { return playerLabel(vi); }),
        launchFailures: m.launchFailures,
        launchAttempts: (m.launchAttempts || []).map(function(att) {
          return {
            team: att.team.map(function(i) { return playerLabel(i); }),
            votes: Object.keys(att.votes).reduce(function(acc, k) {
              acc[playerLabel(parseInt(k))] = att.votes[k];
              return acc;
            }, {}),
            leader: playerLabel(att.leader),
            approved: att.approved === true,
            ex: att.ex ? { round: att.ex.round,
              holder: (att.ex.holder != null && att.ex.holder >= 0) ? att.ex.holder : null,
              target: (att.ex.target != null && att.ex.target >= 0) ? att.ex.target : null,
              holderName: att.ex.holderName, used: att.ex.used, targetName: att.ex.targetName,
              leader: (att.ex.leader != null) ? att.ex.leader : ((att.leader != null) ? att.leader : null),
              leaderName: att.ex.leaderName || ((att.leader != null) ? att.leader : '') } : null
          };
        }),
        votes: Object.keys(m.votes || {}).reduce(function(acc, k) {
          acc[playerLabel(parseInt(k))] = m.votes[k];
          return acc;
        }, {})
      };
    }),
    ladyCheckHistory: state.ladyCheckHistory.map(function(h) {
      return {
        round: h.round,
        holder: h.holder,
        holderName: playerLabel(h.holder),
        target: h.target,
        targetName: playerLabel(h.target),
        result: h.result,
        note: h.note || '',
        recordedAtRound: h.recordedAtRound,
        recordedAtSpeaker: h.recordedAtSpeaker
      };
    }),
    excaliburEnabled: state.excaliburEnabled,
    excaliburHistory: (state.excaliburHistory || []).map(function(e) {
      return {
        round: e.round,
        leader: e.leader,
        leaderName: e.leader >= 0 ? playerLabel(e.leader) : '',
        team: (e.team || []).map(function(ti) { return playerLabel(ti); }),
        holder: e.holder,
        holderName: e.holder >= 0 ? playerLabel(e.holder) : '',
        used: e.used,
        target: e.target,
        targetName: e.target !== null && e.target !== undefined ? playerLabel(e.target) : '',
        feedbackRecorded: e.feedbackRecorded,
        feedbackRound: e.feedbackRound,
        feedbackSpeaker: e.feedbackSpeaker,
        claimedDirection: e.claimedDirection || '',
        note: e.note || '',
        flipAfterResult: e.flipAfterResult || null
      };
    })
  };
  return record;
}

function saveGameRecord() {
  if (!state.winner) { toast('请确定获胜方', 'warn'); return; }

  // 混子：从行内下拉读取跟随目标
  for (var i = 0; i < state.playerCount; i++) {
    var nameInput = document.getElementById('end-name-' + i);
    if (!nameInput) continue;
    var newName = nameInput.value.trim();
    if (!newName || newName === state.playerNames[i]) continue;
    var dupName = false;
    for (var k = 0; k < state.playerCount; k++) {
      if (k !== i && state.playerNames[k] === newName) { dupName = true; break; }
    }
    if (dupName) { toast('名字「' + newName + '」已被其他玩家使用', 'warn'); return; }
    state.playerNames[i] = newName;
    if (namePool.indexOf(newName) === -1) namePool.push(newName);
  }
  saveNamePool();

  var identities = [];
  var allFilled = true;
  for (var i = 0; i < state.playerCount; i++) {
    var sel = document.getElementById('end-role-' + i);
    var role = sel ? sel.value : '';
    identities.push({ name: state.playerNames[i], index: i, role: role });
    if (!role) allFilled = false;
  }
  if (!allFilled) { toast('请为所有玩家选择身份', 'warn'); return; }

  // 混子：从行内下拉读取跟随目标
  var huntTargetSel = document.getElementById('end-hunt-target');
  if (huntTargetSel && huntTargetSel.value !== '') {
    state._huntFollowTarget = parseInt(huntTargetSel.value, 10);
  }

  var record = buildRecordSnapshot(identities);
  var _uuid = record._uuid;
  var history = loadHistory();
  var recordV2 = toRecordV2(record);
  recordV2._uuid = _uuid;

  // 顺序：先 Supabase，成功后写 localStorage
  var sb = getSupabase();
  var done = false;
  function finishSave() {
    if (done) return;
    done = true;
    var savedCount = state.playerCount;
    var savedNames = state.playerNames.slice();
    var savedSelf = state.selfIndex;
    var savedRoles = state.activeRoles.slice();
    initState(savedCount);
    state.activeRoles = savedRoles;
    state.playerNames = savedNames;
    state.selfIndex = savedSelf;
    state.myRole = null;
    showPage('setup');
  }
  function writeLocalAndFinish(sid) {
    if (sid) {
      recordV2._sid = sid;
    }
    history.push(recordV2);
    saveHistory(history);
    finishSave();
  }
  if (sb) {
    sb.from('game_records').insert({ game_data: record, game_data_v2: recordV2 }).select('id').single().then(function(res) {
      if (res.error) {
        console.warn('[Supabase] saveGameRecord failed:', res.error);
    // 无网络：先存本地（无 _sid），同时入重推队列
        var queue = getPendingQueue();
        queue.push({ _uuid: _uuid, record: record, recordV2: recordV2 });
        savePendingQueue(queue);
        writeLocalAndFinish(null);
        toast('云端保存超时，记录已保存到本地', 'warn');
      } else if (res.data && res.data.id) {
        writeLocalAndFinish(res.data.id);
      } else {
        writeLocalAndFinish(null);
      }
    });
    // 同步 name_pool 到云端
    sb.from('key_value').upsert({ key: 'name_pool', value: namePool, updated_at: new Date().toISOString() }, { onConflict: 'key' }).then(function(res) {
      if (res.error) console.warn('[Supabase] save name_pool failed:', res.error);
    });
    // 跳过自己
    setTimeout(function() {
      if (!done) {
        var q2 = getPendingQueue();
        q2.push({ _uuid: _uuid, record: record, recordV2: recordV2 });
        savePendingQueue(q2);
        writeLocalAndFinish(null);
    toast('无网络连接，记录已保存到本地', 'warn');
      }
    }, 5000);
  } else {
    console.warn('[Supabase] saveGameRecord: no connection');
    // 无网络：先存本地（无 _sid），同时入重推队列
    var queue = getPendingQueue();
    queue.push({ _uuid: _uuid, record: record, recordV2: recordV2 });
    savePendingQueue(queue);
    writeLocalAndFinish(null);
    toast('无网络连接，记录已保存到本地', 'warn');
  }
}

/* ==================== 混子跟随选择 ==================== */
function showHuntFollowModal(huntIndex, identities) {
  var huntName = state.playerNames[huntIndex];
  var h = '<h2>混子选择跟随目标</h2>';
  h += '<p style="color:var(--text-dim);font-size:14px;margin-bottom:12px">';
  h += '<strong style="color:var(--gold-light)">' + huntName + '</strong>（' + (huntIndex + 1) + '号）是混子，请选择本轮跟随的玩家：</p>';
  h += '<div style="display:flex;flex-direction:column;gap:8px">';
  for (var i = 0; i < state.playerCount; i++) {
    // 跳过自己
    if (i === huntIndex) continue;
    h += '<button class="assassin-target-btn" onclick="onHuntFollowSelect(' + i + ')">';
    h += (i + 1) + '号 ' + escapeHtml(state.playerNames[i]);
    h += '</button>';
  }
  h += '</div>';
  showModal(h);
}

function onHuntFollowSelect(targetIdx) {
  state._huntFollowTarget = targetIdx;
  closeModal();
  toast('混子跟随：' + (targetIdx + 1) + '号 ' + state.playerNames[targetIdx]);
  saveGameRecord();
}

/* ==================== STATS PANEL ==================== */
function scheduleRenderStats() {
  if (state._currentPage !== 'stats') return;
  if (_statsRenderScheduled) return;
  _statsRenderScheduled = true;
  var run = function() {
    _statsRenderScheduled = false;
    if (state._currentPage === 'stats') renderStats();
  };
  if (window.requestAnimationFrame) requestAnimationFrame(run);
  else setTimeout(run, 16);
}

/* ==================== v331：统计页人数筛选（7/8/9/10/全部） ====================
   只影响统计页的展示口径（概览 / 对局记录 / 个人数据 / 今日胜率 / 角色战绩榜 / 钻取），
   不改历史存储、不改导出（导出始终是全量）。 */
var _statsPcSel = 0;   // 0 = 全部

function statsPcOfRec(rec) {
  if (!rec) return 0;
  var n = parseInt(rec.playerCount, 10);
  if (!isNaN(n) && n > 0) return n;
  if (rec.identities && rec.identities.length) return rec.identities.length;
  return 0;
}

function statsHistoryFiltered() {
  var all = loadNormalizedHistory() || [];
  if (!_statsPcSel) return all;
  return all.filter(function(r) { return statsPcOfRec(r) === _statsPcSel; });
}

function setStatsPc(n) {
  _statsPcSel = parseInt(n, 10) || 0;
  state._historyPage = 0;
  var btns = document.querySelectorAll('#stats-pc-row .stats-pc-btn');
  for (var i = 0; i < btns.length; i++) {
    var pc = parseInt(btns[i].getAttribute('data-pc'), 10) || 0;
    if (pc === _statsPcSel) btns[i].classList.add('active');
    else btns[i].classList.remove('active');
  }
  renderStats();
}

/* v331：每个圆钮下方标出该档有多少局，并给没有对局的档位压暗 —— 不用点进去就知道有没有数据 */
function renderStatsPcCounts() {
  var row = document.getElementById('stats-pc-row');
  if (!row) return;
  var all = loadNormalizedHistory() || [];
  var cnt = {};
  for (var i = 0; i < all.length; i++) {
    var n = statsPcOfRec(all[i]);
    if (!n) continue;
    cnt[n] = (cnt[n] || 0) + 1;
  }
  var btns = row.querySelectorAll('.stats-pc-btn');
  for (var b = 0; b < btns.length; b++) {
    var pc = parseInt(btns[b].getAttribute('data-pc'), 10) || 0;
    var cEl = btns[b].querySelector('.pc-c');
    if (cEl) cEl.textContent = (pc === 0 ? all.length : (cnt[pc] || 0)) + ' 局';
    if (pc !== 0 && !cnt[pc]) btns[b].classList.add('zero');
    else btns[b].classList.remove('zero');
  }
}

function renderStats() {
  renderConnectionStatus();
  renderStatsPcCounts();
  var history = statsHistoryFiltered();
  var total = history.length;
  var goodWins = history.filter(function(h) { return h.winner === 'good'; }).length;
  var evilWins = history.filter(function(h) { return h.winner === 'evil'; }).length;
  var winRate = total > 0 ? Math.round(goodWins / total * 100) : 0;

  /* v331：副标题跟着人数筛选走，让人一眼知道现在看的是哪一档 */
  var _subEl = document.getElementById('stats-head-sub');
  if (_subEl) {
    if (_statsPcSel) {
      _subEl.textContent = _statsPcSel + ' 人局 · ' + total + ' 局';
    } else {
      var _allRecs = loadNormalizedHistory() || [];
      var _pcCnt = {}, _pcBest = 0, _pcBestN = 0;
      for (var _pi = 0; _pi < _allRecs.length; _pi++) {
        var _pn = statsPcOfRec(_allRecs[_pi]);
        if (!_pn) continue;
        _pcCnt[_pn] = (_pcCnt[_pn] || 0) + 1;
        if (_pcCnt[_pn] > _pcBestN) { _pcBestN = _pcCnt[_pn]; _pcBest = _pn; }
      }
      _subEl.textContent = '全部 ' + total + ' 局' + (_pcBest ? ' · 以 ' + _pcBest + ' 人局为主' : '');
    }
  }

  // ===== v333：统计页主卡重排（胜率环 + 三行指标 + 近 10 局走势） =====
  var merlinGames = 0, merlinKilled = 0;
  var merlinIdxs = [];   // v187：被刺对局索引，供概览格点击
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    if (!hasAssassinStage(rec)) continue;
    merlinGames++;
    if (rec.assassinSuccess === true) { merlinKilled++; merlinIdxs.push(recKeyOf(rec)); }
  }
  state._merlinKilledIdxs = merlinIdxs;
  var maRate = merlinGames > 0 ? Math.round(merlinKilled / merlinGames * 100) : 0;

  // 环比：近 10 局 vs 前 10 局的好人胜率差
  var _trend = null;
  if (history.length >= 11) {
    var _r10 = history.slice(0, 10), _p10 = history.slice(10, 20);
    if (_p10.length) {
      var _rg = 0, _pg = 0;
      for (var _ti = 0; _ti < _r10.length; _ti++) if (_r10[_ti].winner === 'good') _rg++;
      for (var _tj = 0; _tj < _p10.length; _tj++) if (_p10[_tj].winner === 'good') _pg++;
      var _cur = Math.round(_rg / _r10.length * 100), _old = Math.round(_pg / _p10.length * 100);
      if (_cur !== _old) _trend = { d: _cur - _old };
    }
  }

  // 胜率环（r=44 → 周长 276）
  var _ringC = 276;
  var _goodRate = total > 0 ? Math.round(goodWins / total * 100) : 0;
  var _dash = Math.round(_ringC * (total > 0 ? goodWins / total : 0));

  var h = '<div class="st-hero">';
  h += '<div class="st-hero-l">';
  h += '<div class="st-ring">';
  h += '<svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true">';
  h += '<circle cx="52" cy="52" r="44" fill="none" stroke="#EFE0BE" stroke-width="10"/>';
  h += '<circle cx="52" cy="52" r="44" fill="none" stroke="#3E8F63" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + _ringC + '" stroke-dashoffset="' + (_ringC - _dash) + '"/>';
  h += '</svg>';
  h += '<div class="mid"><b>' + _goodRate + '%</b><span>好人胜率</span></div>';
  h += '</div>';
  h += '<div class="st-ringcap">';
  h += '<div class="k">' + (_statsPcSel ? _statsPcSel + ' 人局' : '全部对局') + ' · ' + goodWins + ' 胜 ' + evilWins + ' 负</div>';
  h += '<div class="v">好人方 <b>' + goodWins + '</b> 胜，反方 <b>' + evilWins + '</b> 胜<br>梅林 ' + merlinKilled + ' 次被刺</div>';
  h += '<div class="dl"><span><i class="ig"></i>好人 ' + _goodRate + '%</span><span><i class="ir"></i>反方 ' + (total > 0 ? Math.round(evilWins / total * 100) : 0) + '%</span></div>';
  h += '</div></div>';

  h += '<div class="st-metrics">';
  h += '<div class="st-mrow" role="button" tabindex="0" onclick="openStatCellRecords(0)"><span class="lab">总对局</span><span class="num">' + total + '<em>局</em></span></div>';
  h += '<div class="st-mrow" role="button" tabindex="0" onclick="openStatCellRecords(1)"><span class="lab">好人胜场' + (_trend ? '<span class="tg ' + (_trend.d > 0 ? 'up' : 'down') + '">' + (_trend.d > 0 ? '+' : '-') + Math.abs(_trend.d) + '%</span>' : '') + '</span><span class="num">' + goodWins + '<em>局</em></span></div>';
  h += '<div class="st-mrow" role="button" tabindex="0" onclick="openStatCellRecords(3)"><span class="lab">梅林被刺率</span><span class="num">' + (merlinGames > 0 ? maRate + '%<em>' + merlinKilled + ' / ' + merlinGames + '</em>' : '—<em>暂无</em>') + '</span></div>';
  h += '</div>';

  // 近 10 局走势（左旧右新）
  var _s10 = history.slice(0, 10).reverse();
  if (_s10.length) {
    var _dots = '', _sg = 0;
    for (var _si = 0; _si < _s10.length; _si++) {
      var _isGood = _s10[_si].winner === 'good';
      if (_isGood) _sg++;
      _dots += '<i class="' + (_isGood ? 'g' : 'r') + '">' + (_isGood ? '✓' : '✗') + '</i>';
    }
    var _lastGood = history[0] && history[0].winner === 'good';
    var _sk = 0;
    for (var _kj = 0; _kj < history.length; _kj++) {
      if ((history[_kj].winner === 'good') === _lastGood) _sk++; else break;
    }
    h += '<div class="st-streak">';
    h += '<span class="lb">近 ' + _s10.length + ' 局</span>';
    h += '<span class="dots">' + _dots + '</span>';
    h += '<span class="rt">';
    if (_sk >= 2) h += '<span class="chip ' + (_lastGood ? 'g' : 'r') + '">' + (_lastGood ? '好人' : '反方') + ' ' + _sk + ' 连胜</span>';
    h += '<span class="rs">' + _sg + ' 胜 ' + (_s10.length - _sg) + ' 负</span>';
    h += '</span></div>';
  }
  h += '</div>';

  $('stats-overview').innerHTML = h;

  // Apply filters
  var filtered = getFilteredHistory(history);
  state._filteredHistory = filtered; // store for pagination

  // Compact history list
  var ps = state._historyPageSize;
  var totalPages = Math.ceil(filtered.length / ps);
  if (state._historyPage >= totalPages && totalPages > 0) state._historyPage = totalPages - 1;
  if (state._historyPage < 0) state._historyPage = 0;
  var start = state._historyPage * ps;
  var end = Math.min(filtered.length, start + ps);

  // 调试信息：已加载记录数和 UTC 转北京时间统计
  var debugInfo = $('history-debug-info');
  if (!debugInfo) {
    var histCard = document.getElementById('history-card');
    if (histCard) {
      debugInfo = document.createElement('div');
      debugInfo.id = 'history-debug-info';
      debugInfo.style.cssText = 'font-size:10px;color:#7a6e5e;padding:4px 12px;text-align:center';
      histCard.insertBefore(debugInfo, histCard.firstChild.nextSibling);
    }
  }
  if (debugInfo) {
    debugInfo.textContent = '\u5df2\u52a0\u8f7d ' + total + ' \u6761\u8bb0\u5f55\uff0c\u5176\u4e2d ' + _migratedCount + ' \u6761\u5df2\u8f6c\u6362\u4e3a\u5317\u4eac\u65f6\u95f4';
  }

  var cl = $('history-compact-list');
  h = '';
  for (var fi = start; fi < end; fi++) {
    var frec = filtered[fi];
    var rec = frec.rec;
    var i = frec.origIdx;
    if (!rec) continue;
    var winnerColor = rec.winner === 'good' ? 'var(--green-bright)' : 'var(--red-bright)';
    var winnerLabel = rec.winner === 'good' ? '好人方胜' : '反方胜';

    // --- One-line summary ---
    var successCount = 0, failCount = 0;
    if (rec.missions) {
      // v282：列表比分收口到本局实际进入的轮次，与复盘详情/圆点同一口径。
      // 否则任一轮被写脏结果（如空队残留 res='success'）就会让列表多算一轮，出现「4:1」而详情是「3 成 1 败」。
      var _hCapR = recEnteredRoundLimit(rec);
      var _hMsLen = rec.missions.length;
      var _hLast = (_hCapR >= 0) ? Math.min(_hCapR, _hMsLen - 1) : (_hMsLen - 1);
      for (var mi2 = 0; mi2 <= _hLast; mi2++) {
        if (missionFinalSuccess(rec.missions[mi2], rec)) successCount++;
        else if (rec.missions[mi2].result === 'fail') failCount++;
      }
    }
    // v245 本地修正：比分口径固定为「任务 成功:失败」，并显式标注刺杀结果，
    // 避免出现「反方胜 3:1」被误读为反方破坏 3 次（实际是好人任务 3 成 1 败 + 刺杀翻盘）
    var _atShort = '';
    if (rec.assassinTarget) {
      var _atStr = String(rec.assassinTarget);
      var _atM = _atStr.match(/^(\d+)\s*号/);
      _atShort = _atM ? (_atM[1] + '号') : _atStr;
    }
    var oneLiner = '· 任务' + successCount + ':' + failCount;
    if (rec.assassinTarget) {
      oneLiner += ' · 刺' + _atShort + (rec.assassinSuccess ? '命中' : '未中');
    }

    // v333：记录卡改「比分优先」——左色带、日期人数做小字、比分与胜负靠右
    var _hKey = recKeyOf(rec) || String(i);
    var _isGood = rec.winner === 'good';
    var _dateTxt = (rec.date || '').slice(5);
    var timeStr = rec.startTime ? rec.startTime.slice(11, 16) : '';
    var _dur = 0;
    if (rec.startTime && rec.endTime) {
      _dur = Math.round((new Date(rec.endTime.replace(' ', 'T')) - new Date(rec.startTime.replace(' ', 'T'))) / 60000);
    }
    h += '<div class="st-rec ' + (_isGood ? 'win' : 'lose') + '" role="button" tabindex="0" onclick="openHistoryModal(\'' + _hKey + '\')">';
    h += '<div class="st-rec-h">';
    h += '<span class="d">' + _dateTxt + (timeStr ? ' ' + timeStr : '') + '</span>';
    h += '<span class="n">' + (rec.playerCount || '?') + ' 人' + (_dur > 0 ? ' · ' + _dur + ' 分钟' : '') + '</span>';
    h += '<span class="sc">' + successCount + ' : ' + failCount + '</span>';
    h += '<span class="rs ' + (_isGood ? 'g' : 'r') + '">' + (_isGood ? '好人胜' : '反方胜') + '</span>';
    h += '</div>';
    h += '<div class="st-rec-b">';
    h += missionChipsHTML(rec);
    if (rec.assassinTarget) {
      h += '<span class="note">刺杀 ' + _atShort + ' · <b class="' + (rec.assassinSuccess ? 'hit' : 'miss') + '">' + (rec.assassinSuccess ? '命中' : '未中') + '</b></span>';
    }
    h += '</div></div>';
  }
  cl.innerHTML = h;
  $('no-history').style.display = filtered.length === 0 ? 'block' : 'none';

  // Pagination
  var pageArea = $('pagination-area');
  if (totalPages <= 1) {
    pageArea.innerHTML = '';
  } else {
    var ph = '<div class="pagination">';
    ph += '<button class="page-btn" onclick="goHistoryPage(' + (state._historyPage - 1) + ')"' + (state._historyPage === 0 ? ' disabled' : '') + '>‹</button>';
    var pageButtons = [];
    if (totalPages <= 7) {
      for (var p = 0; p < totalPages; p++) pageButtons.push(p);
    } else {
      pageButtons.push(0);
      if (state._historyPage > 3) pageButtons.push('...');
      var pStart = Math.max(1, state._historyPage - 1);
      var pEnd = Math.min(totalPages - 2, state._historyPage + 1);
      for (var p = pStart; p <= pEnd; p++) pageButtons.push(p);
      if (state._historyPage < totalPages - 4) pageButtons.push('...');
      pageButtons.push(totalPages - 1);
    }
    for (var k = 0; k < pageButtons.length; k++) {
      var bp = pageButtons[k];
      if (bp === '...') {
        ph += '<span class="page-ellipsis">…</span>';
      } else {
        ph += '<button class="page-btn' + (bp === state._historyPage ? ' active' : '') + '" onclick="goHistoryPage(' + bp + ')">' + (bp + 1) + '</button>';
      }
    }
    ph += '<button class="page-btn" onclick="goHistoryPage(' + (state._historyPage + 1) + ')"' + (state._historyPage >= totalPages - 1 ? ' disabled' : '') + '>›</button>';
    ph += '</div>';
    pageArea.innerHTML = ph;
  }

  // Player stats
  var playerSet = {};
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    for (var j = 0; j < rec.identities.length; j++) {
      var id = rec.identities[j];
      var nm = id.name;
      if (!playerSet[nm]) playerSet[nm] = [];
      playerSet[nm].push({
        winner: rec.winner,
        role: id.role,
        flipped: rec.lancelotFlips && rec.lancelotFlips[id.index],
        recIndex: i,
        recKey: recKeyOf(rec),
        huntFollow: rec.huntFollow != null ? rec.huntFollow : null
      });
    }
  }
  var names = Object.keys(playerSet).sort(function(a, b) {
    return playerSet[b].length - playerSet[a].length;
  });
  state._playerSetCache = playerSet;

  // 今日胜率排行榜：第一天19:00到次日18:59:59为一天
  var now = new Date();
  var todayDateStr = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0');
  var yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  var yesterdayDateStr = yesterday.getFullYear() + '-' +
    String(yesterday.getMonth() + 1).padStart(2, '0') + '-' +
    String(yesterday.getDate()).padStart(2, '0');
  var tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  var tomorrowDateStr = tomorrow.getFullYear() + '-' +
    String(tomorrow.getMonth() + 1).padStart(2, '0') + '-' +
    String(tomorrow.getDate()).padStart(2, '0');

  var todayDates = {};
  if (now.getHours() < 19) {
    todayDates[yesterdayDateStr] = true;
    todayDates[todayDateStr] = true;
  } else {
    todayDates[todayDateStr] = true;
    todayDates[tomorrowDateStr] = true;
  }
  state._todayDates = todayDates;   // v187：供今日胜率卡片点击筛选用

      // 混子：根据跟随目标解析阵营
  var todayPlayerSet = {};
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    if (!todayDates[rec.date]) continue;
    for (var j = 0; j < rec.identities.length; j++) {
      var id = rec.identities[j];
      var nm = id.name;
      if (!todayPlayerSet[nm]) todayPlayerSet[nm] = [];
      todayPlayerSet[nm].push({
        winner: rec.winner,
        role: id.role,
        flipped: rec.lancelotFlips && rec.lancelotFlips[id.index],
        huntFollow: rec.huntFollow != null ? rec.huntFollow : null,
        recIndex: i,
        recKey: recKeyOf(rec)
      });
    }
  }

  var lb = [];
  for (var nm in todayPlayerSet) {
    var items = todayPlayerSet[nm];
    var totalGames = items.length;
    var goodCount = 0, evilCount = 0, wins = 0;
    for (var g = 0; g < items.length; g++) {
      var faction = getFinalFaction(items[g].role, items[g].flipped);
    // 今日无对局，隐藏整个排行榜区域
      if (items[g].role === '混子' && items[g].huntFollow != null && items[g].recIndex < history.length) {
        var rec_ = history[items[g].recIndex];
        faction = resolveHuntFaction(rec_, items[g].huntFollow);
      }
      if (faction === 'good') goodCount++;
      else if (faction === 'evil') evilCount++;
      if (items[g].winner === faction) wins++;
    }
    var rate = totalGames > 0 ? wins / totalGames : 0;
    lb.push({ name: nm, total: totalGames, goodWins: goodCount, evilWins: evilCount, rate: rate });
  }
  lb.sort(function(a, b) { return b.rate - a.rate || b.total - a.total; });

  var showAll = state._showAllLeaderboard || false;
  state._todayLb = lb;   // v187：供今日胜率卡片点击查看参赛记录
  var maxShow = showAll ? lb.length : Math.min(10, lb.length);
  var lh = '';
  for (var r = 0; r < maxShow; r++) {
    var p = lb[r];
    // v335：今日胜率改用与个人数据一致的排行榜行
    var _pr = Math.round(p.rate * 100);
    var _pcls = _pr >= 60 ? 'hi' : (_pr >= 40 ? 'mid' : 'low');
    lh += '<div class="pdl-row' + (r < 3 ? ' top' : '') + '" role="button" tabindex="0" onclick="openTodayPlayerRecords(' + r + ')">';
    lh += '<div class="pdl-rk">' + (r + 1) + '</div>';
    lh += '<div class="pdl-main">';
    lh += '<div class="pdl-l1"><span class="pdl-nm">' + escAttr(p.name) + '</span><span class="pdl-g">' + p.total + ' 场</span></div>';
    lh += '<div class="pdl-bar"><i class="' + _pcls + '" style="width:' + _pr + '%"></i></div>';
    lh += '<div class="pdl-l2"><span>好人 <b>' + p.goodWins + '</b> 场</span><span>反方 <b>' + p.evilWins + '</b> 场</span></div>';
    lh += '</div>';
    lh += '<div class="pdl-rate"><b>' + _pr + '<em>%</em></b><span>胜率</span></div>';
    lh += '</div>';
  }
  if (lb.length > 10) {
    lh += '<div class="pdl-more" role="button" tabindex="0" onclick="toggleLeaderboard()">'
      + (showAll ? '收起' : '共 ' + lb.length + ' 人 · 展开全部') + '</div>';
  }
  if (lb.length === 0) {
    // 今日无对局，隐藏整个排行榜区域
    var leaderboardCard = document.getElementById('win-rate-leaderboard').parentNode;
    if (leaderboardCard) leaderboardCard.style.display = 'none';
  } else {
    var leaderboardCard = document.getElementById('win-rate-leaderboard').parentNode;
    if (leaderboardCard) leaderboardCard.style.display = '';
  }
  $('win-rate-leaderboard').innerHTML = lh;
  // v216：统计页「个人数据」区块（此时 state._playerSetCache 已就绪）
  renderPersonalDataList();
  renderNamePoolList();
}

function toggleLeaderboard() {
  state._showAllLeaderboard = !state._showAllLeaderboard;
  renderStats();
}

function toggleHciDetail(toggle) {
  var content = toggle.nextElementSibling;
  toggle.classList.toggle('open');
  if (content) content.classList.toggle('open');
}

function toggleCompactHistory(header) {
  var body = header.nextElementSibling;
  var toggle = header.querySelector('.hci-toggle');
  if (body.classList.contains('open')) {
    body.classList.remove('open');
    toggle.classList.remove('open');
  } else {
    body.classList.add('open');
    toggle.classList.add('open');
  }
}

function goHistoryPage(p) {
  var filtered = state._filteredHistory || loadHistory();
  var totalPages = Math.ceil(filtered.length / state._historyPageSize);
  if (p < 0 || p >= totalPages) return;
  state._historyPage = p;
  renderStats();
}

function getFilteredHistory(history) {
  // v225：移除历史对局查询（日期/胜负/玩家筛选），固定返回全部记录
  var result = [];
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    if (!rec) continue;
    result.push({ rec: rec, origIdx: i });
  }
  result.sort(function(a, b) {
    if (a.rec.date > b.rec.date) return -1;
    if (a.rec.date < b.rec.date) return 1;
    return b.origIdx - a.origIdx;
  });
  return result;
}

/* ==================== PLAYER STAT ==================== */
function getFinalFaction(role, flipped) {
  // v217：兼容历史数据中的旧角色名别名（蓝兰斯洛特 ≡ 兰斯洛特(蓝)，红兰斯洛特 ≡ 兰斯洛特(红)）
  if (role === '兰斯洛特(蓝)' || role === '蓝兰斯洛特') return flipped ? 'evil' : 'good';
  if (role === '兰斯洛特(红)' || role === '红兰斯洛特') return flipped ? 'good' : 'evil';
  if (role === '混子') return 'neutral';
  return GOOD_ROLES.indexOf(role) !== -1 ? 'good' : 'evil';
}

    // 混子：根据跟随目标解析阵营
function resolveHuntFaction(rec, huntTargetIdx) {
  if (huntTargetIdx == null || rec.identities.length === 0) return 'neutral';
  var target = rec.identities.find(function(id) { return id.index === huntTargetIdx; });
  if (!target) return 'neutral';
  var flipped = rec.lancelotFlips ? rec.lancelotFlips[huntTargetIdx] : false;
  return getFinalFaction(target.role, flipped);
}
/* ==================== v210：关键票能力统计 ==================== */
// 关键票口径：每局第 3 轮及以后（含第 3 轮）各轮「最后成队」提案的那次投票；
// 命中判定按本人当场最终阵营：好人 赞成且任务成功 / 反对且任务失败 = 命中；
// 坏人 赞成且任务失败 / 反对且任务成功 = 命中。仅做读取侧统计，不改历史录入与存储结构。
var KEY_VOTE_FROM_ROUND = 3;

// 取该轮最后成队提案的投票表：优先最后一个 launchAttempt 的 votes，缺失时退回 m.votes
function keyVoteTable(m) {
  if (!m) return null;
  var atts = m.launchAttempts || [];
  for (var i = atts.length - 1; i >= 0; i--) {
    var v = atts[i] ? atts[i].votes : null;
    if (v && Object.keys(v).length > 0) return v;
  }
  return m.votes || null;
}

// 按座位号取名字（identities 的 index 为 0 基座位号）
function keyVoteNameAt(rec, seatIdx) {
  if (!rec || !rec.identities) return '';
  for (var i = 0; i < rec.identities.length; i++) {
    if (rec.identities[i] && rec.identities[i].index === seatIdx) return rec.identities[i].name || '';
  }
  return '';
}

// 票型读取：历史存档时投票键被转成「N号 名字」，运行时态为数字下标，这里统一兼容
function keyVotePick(votes, seatIdx, rec) {
  if (!votes) return null;
  var nm = keyVoteNameAt(rec, seatIdx);
  var keys = [seatIdx, String(seatIdx), (seatIdx + 1) + '号 ' + nm, nm];
  for (var i = 0; i < keys.length; i++) {
    var v = votes[keys[i]];
    if (v === 'approve' || v === 'reject') return v;
  }
  return null;
}

// 该玩家在某局记录里的座位号；同名重名时优先取身份也一致的座位
function keyVoteSeatOf(rec, name, role) {
  if (!rec || !rec.identities) return -1;
  var fallback = -1;
  for (var i = 0; i < rec.identities.length; i++) {
    var id = rec.identities[i];
    if (!id || id.name !== name) continue;
    if (role && id.role === role) return id.index;
    if (fallback < 0) fallback = id.index;
  }
  return fallback;
}

// 累计一名玩家在一局记录里的关键票：acc = { total, hit, approve, reject, games }
function accumulateKeyVote(acc, name, role, rec, faction) {
  if (!acc || !rec || !rec.missions) return;
  var seat = keyVoteSeatOf(rec, name, role);
  if (seat < 0) return;
  var counted = false;
  for (var i = 0; i < rec.missions.length; i++) {
    var m = rec.missions[i];
    if (!m) continue;
    var rnd = (m.round != null) ? m.round : i;           // 存档字段 round 为 0 基，展示轮次 = round + 1
    if (rnd + 1 < KEY_VOTE_FROM_ROUND) continue;          // 第 3 轮起
    if (m.result !== 'success' && m.result !== 'fail') continue; // 该轮必须已有任务结果
    var v = keyVotePick(keyVoteTable(m), seat, rec);
    if (!v) continue;                                    // 该轮无本人投票记录（旧数据）则不计入
    acc.total++;
    if (v === 'approve') acc.approve++; else acc.reject++;
    var _pFin = missionFinalSuccess(m, rec);   // v271：按用剑后的最终结论算好评
    var approveIsRight = (faction === 'good') ? _pFin : !_pFin;
    if ((v === 'approve') === approveIsRight) acc.hit++;
    counted = true;
  }
  if (counted) acc.games++;
}

/* ==================== v223：队长成队率 ==================== */
// 口径：分母＝本人担任队长的组队提案次数（missions[].launchAttempts 中 leader 指向本人）；
//      分子＝其中投票通过（赞成票 > 反对票，与 confirmVotes 判定完全一致）的次数。
// 只有存档含 launchAttempts 的局可判定队长归属，旧记录缺该字段不计入分母。
function captainAttemptPassed(att) {
  var votes = (att && att.votes) ? att.votes : null;
  if (!votes) return false;
  var app = 0, rej = 0;
  for (var k in votes) {
    if (votes[k] === 'approve') app++;
    else if (votes[k] === 'reject') rej++;
  }
  if (app + rej === 0) return false;
  return app > rej;
}

// acc = { attempts, passed }
function accumulateCaptain(acc, name, role, rec) {
  if (!acc || !rec || !rec.missions || !rec.identities) return;
  var seat = keyVoteSeatOf(rec, name, role);
  if (seat < 0) return;
  for (var i = 0; i < rec.missions.length; i++) {
    var m = rec.missions[i];
    if (!m) continue;
    var atts = m.launchAttempts || [];
    for (var a = 0; a < atts.length; a++) {
      var att = atts[a];
      if (!att) continue;
      var ldIdx = resolvePlayerIdx(att.leader, rec.identities);
      if (ldIdx < 0) continue;
      if (rec.identities[ldIdx].name !== name) continue;   // 队长须是本人
      acc.attempts++;
      if (captainAttemptPassed(att)) acc.passed++;
    }
  }
}

/* ==================== v228：首轮上车率 ==================== */
// 口径：分子＝本人参与的对局中，第 1 轮组队投票通过（赞成票严格大于反对票，平票不算通过）
//      且本人位列该通过队伍名单的局数；分母＝本人总参与局数（每局都计入，含不可判定局）。
// 第 1 轮同轮多次提案时取该轮最后一次通过的提案（通过即结束该轮，等价于该轮最终上报队伍）。
// 历史缺第 1 轮队伍或投票记录时该局不可判定：不计入分子，另计 unknown 供口径说明。
var FIRST_TRAIN_ROUND = 1;

// 取第 1 轮的候选提案：优先 launchAttempts，旧记录缺失时退回 {team, votes}
function firstTrainAttempts(m) {
  if (!m) return [];
  var atts = m.launchAttempts || [];
  if (atts.length) return atts;
  return [{ team: m.team, votes: m.votes }];
}

// 返回 { decided, boarded }：decided=false 表示该局首轮队伍/投票不足无法判定
function firstTrainBoarding(rec, name, role) {
  var res = { decided: false, boarded: false };
  if (!rec || !rec.missions || !rec.identities) return res;
  var m0 = null;
  for (var i = 0; i < rec.missions.length; i++) {
    var m = rec.missions[i];
    if (!m) continue;
    var rnd = (m.round != null) ? m.round : i;   // 存档 round 为 0 基
    if (rnd + 1 === FIRST_TRAIN_ROUND) { m0 = m; break; }
  }
  if (!m0) return res;
  var seat = keyVoteSeatOf(rec, name, role);
  if (seat < 0) return res;
  var cand = firstTrainAttempts(m0);
  var passedAtt = null;
  for (var a = 0; a < cand.length; a++) {
    var att = cand[a];
    if (!att) continue;
    var votes = att.votes || null;
    if (!votes) continue;
    var app = 0, rej = 0;
    for (var k in votes) {
      if (votes[k] === 'approve') app++;
      else if (votes[k] === 'reject') rej++;
    }
    if (app + rej === 0) continue;          // 无有效票，跳过该次提案
    if (app > rej) passedAtt = att;         // 严格大于才算通过；平票不算
  }
  if (!passedAtt) return res;               // 首轮无通过的提案（含票型缺失）
  var team = passedAtt.team || [];
  if (!team.length) return res;
  res.decided = true;
  for (var t = 0; t < team.length; t++) {
    if (resolvePlayerIdx(team[t], rec.identities) === seat) { res.boarded = true; break; }
  }
  return res;
}

/* ==================== v216：个人指标统一计算（统计页「个人数据」使用） ==================== */
// 纯读取侧计算：只读取归一化历史与个人参赛条目，不写 localStorage、不改历史录入与存储结构
var METRIC_SHIELD_MIN_GAMES = 4;   // 挡刀（被刺率）样本门槛
var METRIC_MERLIN_MIN_GAMES = 2;   // 梅林·被刺率样本门槛

function computePlayerMetrics(data, history, name) {
  data = data || [];
  history = history || [];
  var out = {
    total: 0, wins: 0, winRate: 0,
    blue: { games: 0, wins: 0, rate: 0 },
    red: { games: 0, wins: 0, rate: 0 },
    streak: 0, maxStreak: 0, streakType: '',
    recent: { d7: { total: 0, wins: 0 }, d15: { total: 0, wins: 0 }, d30: { total: 0, wins: 0 } },
    shieldCount: 0, shieldDenom: 0, shieldEnough: false, shieldRate: 0,
    keyVote: { total: 0, hit: 0, approve: 0, reject: 0, games: 0 },
    captain: { attempts: 0, passed: 0 },   // v223：队长成队率 分子 passed / 分母 attempts
    firstTrain: { denom: 0, hit: 0, unknown: 0 },   // v228：首轮上车率 分子 hit / 分母 denom（含 unknown 不可判定局）
    merlinGames: 0, merlinHit: 0, merlinEnough: false, merlinRate: 0,
    roleStats: {}
  };
  var keyVotes = out.keyVote;
  var roleStats = out.roleStats;

  // 按局序倒序（最近在前），与 v215 个人主页一致
  var sortedData = data.slice().sort(function(a, b) { return b.recIndex - a.recIndex; });

  for (var i = 0; i < sortedData.length; i++) {
    var d = sortedData[i];
    var flipped = d.flipped || false;
    var finalFaction = getFinalFaction(d.role, flipped);
    if (d.role === '混子' && d.huntFollow != null && d.recIndex < history.length) {
      finalFaction = resolveHuntFaction(history[d.recIndex], d.huntFollow);
    }
    // 关键票（第 3 轮起最后成队提案投票），阵营口径与战绩统计完全一致
    if (finalFaction === 'good' || finalFaction === 'evil') {
      accumulateKeyVote(keyVotes, name, d.role, history[d.recIndex], finalFaction);
    }
    // v223：队长成队率与阵营、胜负无关，独立累计
    accumulateCaptain(out.captain, name, d.role, history[d.recIndex]);
    // v228：首轮上车率（分母计全部参与局数，不可判定局只计 unknown）
    var ftb = firstTrainBoarding(history[d.recIndex], name, d.role);
    out.firstTrain.denom++;
    if (!ftb.decided) out.firstTrain.unknown++;
    else if (ftb.boarded) out.firstTrain.hit++;

    var isWin = d.winner === finalFaction;
    if (isWin) out.wins++;

    if (finalFaction === 'good') {
      out.blue.games++;
      if (d.winner === 'good') out.blue.wins++;
    } else if (finalFaction === 'evil') {
      out.red.games++;
      if (d.winner === 'evil') out.red.wins++;
    }

    var rn = d.role;
    if (!roleStats[rn]) roleStats[rn] = { good: { total: 0, wins: 0 }, evil: { total: 0, wins: 0 } };
    if (finalFaction === 'good') {
      roleStats[rn].good.total++;
      if (d.winner === 'good') roleStats[rn].good.wins++;
    } else if (finalFaction === 'evil') {
      roleStats[rn].evil.total++;
      if (d.winner === 'evil') roleStats[rn].evil.wins++;
    }
  }

  // 连胜（沿用 v215 计算顺序，保证数值一致）
  var prevSW = null;
  for (var s = 0; s < sortedData.length; s++) {
    var sd = sortedData[s];
    var sf = getFinalFaction(sd.role, sd.flipped || false);
    if (sd.role === '混子' && sd.huntFollow != null && sd.recIndex < history.length) {
      sf = resolveHuntFaction(history[sd.recIndex], sd.huntFollow);
    }
    var sw = sd.winner === sf;
    if (s === 0) {
      out.streak = 1;
      out.maxStreak = 1;
      out.streakType = sw ? 'W' : 'L';
    } else {
      if (sw === prevSW) out.streak++;
      else out.streak = 1;
      if (out.streak > out.maxStreak) out.maxStreak = out.streak;
    }
    prevSW = sw;
  }

  // 近期 7/15/30 天
  var now = new Date();
  var d7 = new Date(now); d7.setDate(d7.getDate() - 7);
  var d15 = new Date(now); d15.setDate(d15.getDate() - 15);
  var d30 = new Date(now); d30.setDate(d30.getDate() - 30);
  for (var ri = 0; ri < data.length; ri++) {
    var rd = data[ri];
    var rrec = history[rd.recIndex];
    if (!rrec) continue;
    var gameDate = new Date(rrec.date);
    var rf = getFinalFaction(rd.role, rd.flipped || false);
    if (rd.role === '混子' && rd.huntFollow != null && rd.recIndex < history.length) {
      rf = resolveHuntFaction(rrec, rd.huntFollow);
    }
    var rw = rd.winner === rf;
    var buckets = [];
    if (gameDate >= d7) buckets.push('d7');
    if (gameDate >= d15) buckets.push('d15');
    if (gameDate >= d30) buckets.push('d30');
    for (var b = 0; b < buckets.length; b++) {
      out.recent[buckets[b]].total++;
      if (rw) out.recent[buckets[b]].wins++;
    }
  }

  out.total = out.blue.games + out.red.games;
  out.winRate = out.total > 0 ? Math.round(out.wins / out.total * 100) : 0;
  out.blue.rate = out.blue.games > 0 ? Math.round(out.blue.wins / out.blue.games * 100) : 0;
  out.red.rate = out.red.games > 0 ? Math.round(out.red.wins / out.red.games * 100) : 0;

  // v217 / v248 挡刀（被刺率）：分母＝本人当场最终阵营为好人（兰斯洛特、混子按当场最终阵营计算）
  // 且本人本局身份不是梅林、且该局进入刺杀环节（hasAssassinStage）的局数；分子＝其中好人获胜且刺客选中本人
  for (var si = 0; si < data.length; si++) {
    var sdata = data[si];
    var srec = history[sdata.recIndex];
    if (!srec) continue;
    // 进入刺杀环节与 hasAssassinStage 统一口径：null / undefined / 空串一律视为未进入刺杀环节
    // （旧写法 srec.assassinTarget == null 挡不住空串，会让「好人三轮全胜、未进刺杀」的局混进分母）
    if (!hasAssassinStage(srec)) continue;
    // 角色名先归一（兼容「蓝兰斯洛特 / 红兰斯洛特」旧别名），再做阵营与梅林判定；与主循环口径保持一致
    var srole = normRoleName(sdata.role);
    var sFinal = getFinalFaction(srole, sdata.flipped || false);
    if (srole === '混子' && sdata.huntFollow != null) {
      sFinal = resolveHuntFaction(srec, sdata.huntFollow);
    }
    // 分母严格限定：本人本局最终阵营为好人，且本人本局身份不是梅林
    if (sFinal !== 'good') continue;
    if (srole === '梅林') continue;
    out.shieldDenom++;
    if (srec.winner !== 'good') continue;
    if (srec.identities) {
      for (var ji = 0; ji < srec.identities.length; ji++) {
        if (srec.identities[ji].name === name) {
          if (srec.assassinTarget === (srec.identities[ji].index + 1) + '号 ' + srec.identities[ji].name) {
            out.shieldCount++;
          }
          break;
        }
      }
    }
  }
  out.shieldEnough = out.shieldDenom >= METRIC_SHIELD_MIN_GAMES;
  out.shieldRate = out.shieldDenom > 0 ? Math.round(out.shieldCount / out.shieldDenom * 100) : 0;

  // v234 梅林·被刺率（与刺客命中率、统计页概览、角色战绩榜统一口径）
  // 分母＝本人拿梅林且进入刺杀环节（assassinTarget 非空）的局数，不限胜负
  // 分子＝其中刺杀目标严格等于本人身份标签「(index+1)号 姓名」的次数；必须先按 name 锁定本人 identity 再拼标签
  // 未进入刺杀环节的局（好人三轮任务全胜）既无刺杀目标也无刺客命中，纳入分母会让两率无法互相对照
  for (var mi = 0; mi < data.length; mi++) {
    var mdata = data[mi];
    var mrec = history[mdata.recIndex];
    if (!mrec) continue;
    if (mdata.role !== '梅林') continue;
    if (!hasAssassinStage(mrec)) continue;
    out.merlinGames++;
    if (!mrec.identities) continue;
    var mlabel = null;
    for (var mj = 0; mj < mrec.identities.length; mj++) {
      if (mrec.identities[mj].name === name) {
        mlabel = (mrec.identities[mj].index + 1) + '号 ' + mrec.identities[mj].name;
        break;
      }
    }
    if (mlabel && mrec.assassinTarget === mlabel) out.merlinHit++;
  }
  out.merlinEnough = out.merlinGames >= METRIC_MERLIN_MIN_GAMES;
  out.merlinRate = out.merlinGames > 0 ? Math.round(out.merlinHit / out.merlinGames * 100) : 0;

  return out;
}

/* ==================== v216：统计页「个人数据」区块 ==================== */

// 行内小标签；无有效分母时显示「—」
function pdTagHTML(label, value) {
  return '<span class="pd-tag">' + escAttr(label) + ' <b>' + escAttr(value) + '</b></span>';
}

/* ==================== v221：个人数据表格所有指标列统一显示百分比（不再用 n/m 分数形式） ==== */
// 掩护/关键票/梅林 均按 命中/样本 四舍五入取整百分比，分母为 0 显示「—」；胜率、蓝方、红方维持原百分比

/* ==================== v219：个人数据改为 Excel 式表格（列头点击排序 + 默认显示 8 人） ==================== */
var PD_MIN_GAMES = 10;
var PD_DEFAULT_LIMIT = 8;
var PD_COLUMNS = [
  { key: 'name', label: ['玩家', '名称'], num: false },
  { key: 'total', label: ['场次'], num: true },
  { key: 'winRate', label: ['胜率'], num: true },
  { key: 'blue', label: ['蓝方', '胜率'], num: true },
  { key: 'red', label: ['红方', '胜率'], num: true },
  { key: 'shield', label: ['挡刀'], num: true },
  { key: 'merlin', label: ['梅林', '被刺'], num: true },
  { key: 'keyVote', label: ['关键', '投票'], num: true },
  { key: 'captain', label: ['队长', '成队'], num: true },
  { key: 'firstTrain', label: ['首轮', '上车'], num: true }
];

function pdRateText(hit, denom) {
  if (!denom || denom <= 0) return '\u2014';
  return Math.round(hit * 100 / denom) + '%';
}

function pdCellText(key, m) {
  if (key === 'total') return String(m.total);
  if (key === 'winRate') return m.total > 0 ? (m.winRate + '%') : '\u2014';
  if (key === 'blue') return m.blue.games > 0 ? (m.blue.rate + '%') : '\u2014';
  if (key === 'red') return m.red.games > 0 ? (m.red.rate + '%') : '\u2014';
  if (key === 'shield') return pdRateText(m.shieldCount, m.shieldDenom);
  if (key === 'keyVote') return pdRateText(m.keyVote.hit, m.keyVote.total);
  if (key === 'merlin') return pdRateText(m.merlinHit, m.merlinGames);
  if (key === 'captain') return pdRateText(m.captain.passed, m.captain.attempts);
  if (key === 'firstTrain') return pdRateText(m.firstTrain.hit, m.firstTrain.denom);
  return '';
}

// v222：百分比下方副值「分子/分母」，无样本返回空
function pdCellSub(key, m) {
  if (key === 'total') return '';
  if (key === 'winRate') return m.total > 0 ? (m.wins + '/' + m.total) : '';
  if (key === 'blue') return m.blue.games > 0 ? (m.blue.wins + '/' + m.blue.games) : '';
  if (key === 'red') return m.red.games > 0 ? (m.red.wins + '/' + m.red.games) : '';
  if (key === 'shield') return m.shieldDenom > 0 ? (m.shieldCount + '/' + m.shieldDenom) : '';
  if (key === 'keyVote') return m.keyVote.total > 0 ? (m.keyVote.hit + '/' + m.keyVote.total) : '';
  if (key === 'merlin') return m.merlinGames > 0 ? (m.merlinHit + '/' + m.merlinGames) : '';
  if (key === 'captain') return m.captain.attempts > 0 ? (m.captain.passed + '/' + m.captain.attempts) : '';
  if (key === 'firstTrain') return m.firstTrain.denom > 0 ? (m.firstTrain.hit + '/' + m.firstTrain.denom) : '';
  return '';
}

// v222：单元格两行渲染（主值 + 括号内分子/分母）
function pdNdHTML(key, m) {
  var h = '<span class="pd-val">' + escAttr(pdCellText(key, m)) + '</span>';
  var sub = pdCellSub(key, m);
  if (sub) h += '<span class="pd-frac">(' + escAttr(sub) + ')</span>';
  return h;
}

// v222：表头标签支持两行（每行一个 span，宽屏由 CSS 合并为一行）
function pdThLabelHTML(label) {
  var arr = (label && label.length) ? label : [''];
  var h = '';
  for (var i = 0; i < arr.length; i++) h += '<span class="pd-th-ln">' + escAttr(arr[i]) + '</span>';
  return h;
}

function pdSortValue(key, m) {
  if (key === 'total') return m.total;
  if (key === 'winRate') return m.total > 0 ? m.winRate : -1;
  if (key === 'blue') return m.blue.games > 0 ? m.blue.rate : -1;
  if (key === 'red') return m.red.games > 0 ? m.red.rate : -1;
  if (key === 'shield') return m.shieldDenom > 0 ? (m.shieldCount / m.shieldDenom) : -1;
  if (key === 'keyVote') return m.keyVote.total > 0 ? (m.keyVote.hit / m.keyVote.total) : -1;
  if (key === 'merlin') return m.merlinGames > 0 ? (m.merlinHit / m.merlinGames) : -1;
  if (key === 'captain') return m.captain.attempts > 0 ? (m.captain.passed / m.captain.attempts) : -1;
  if (key === 'firstTrain') return m.firstTrain.denom > 0 ? (m.firstTrain.hit / m.firstTrain.denom) : -1;
  return 0;
}

function pdSortBy(key) {
  if (!state._pdSortKey) state._pdSortKey = 'total';
  if (state._pdSortKey === key) {
    state._pdSortDir = (state._pdSortDir === 1) ? -1 : 1;
  } else {
    state._pdSortKey = key;
    state._pdSortDir = (key === 'name') ? 1 : -1;
  }
  renderPersonalDataList();
}

/* ==================== v245：恢复个人主页（v225 统计页功能删减时被整体移除，CSS 与 computePlayerMetrics 仍在） ==================== */
// 入口：统计页「个人数据」表格点击任一玩家行 → openPlayerProfileFor(玩家名) → 弹窗直接渲染该玩家主页
function toggleProfileNote(key) {
  var el = document.getElementById('pp-note-' + key);
  if (!el) return;
  el.style.display = (el.style.display === 'block') ? 'none' : 'block';
  var card = el.parentNode;
  if (card && card.classList) {
    if (el.style.display === 'block') card.classList.add('pp-abl-open');
    else card.classList.remove('pp-abl-open');
  }
}

function showPlayerProfilePopup(selName) {
  var playerSet = state._playerSetCache;
  var history = loadNormalizedHistory();
  var names = Object.keys(playerSet || {}).sort(function(a, b) {
    return playerSet[b].length - playerSet[a].length;
  });
  if (names.length === 0) { toast('暂无对局记录', 'warn'); return; }

  // Step 1: select player
  var h = '<h2>&#128100; 个人主页</h2><p style="color:var(--text-dim)">选择玩家查看详细数据</p>';
  h += '<select id="profile-player-sel" onchange="renderPlayerProfile()" style="width:100%;padding:10px;border-radius:var(--radius-sm);border:1px solid var(--border);background:var(--bg-card);color:var(--text);font-size:14px;cursor:pointer;min-height:48px">';
  h += '<option value="">-- 选择玩家 --</option>';
  var wantName = (typeof selName === 'string') ? selName : '';
  for (var i = 0; i < names.length; i++) {
    h += '<option value="' + escAttr(names[i]) + '"' + (wantName === names[i] ? ' selected' : '') + '>' + escAttr(names[i]) + '</option>';
  }
  h += '</select>';
  h += '<div id="profile-content" style="margin-top:12px"></div>';
  h += '<div class="modal-actions"><button class="btn" onclick="closeModal()">关闭</button></div>';
  showModal(h);
  // v216：从统计页「个人数据」行进入时，下拉默认选中该玩家并直接渲染其主页内容
  if (wantName && playerSet && playerSet[wantName]) {
    var selEl = document.getElementById('profile-player-sel');
    if (selEl) selEl.value = wantName;
    renderPlayerProfile();
  }
}

function renderPlayerProfile() {
  var sel = document.getElementById('profile-player-sel');
  if (!sel || !sel.value) return;
  var name = sel.value;

  var playerSet = state._playerSetCache;
  var history = loadNormalizedHistory();
  var data = playerSet[name];
  if (!data) return;

  // v216：个人主页与统计页「个人数据」共用 computePlayerMetrics，禁止两处各写一套逻辑
  var M = computePlayerMetrics(data, history, name);
  var totalWins = M.wins;
  var winsGood = M.blue.wins, winsEvil = M.red.wins;
  var gamesGood = M.blue.games, gamesEvil = M.red.games;
  var roleStats = M.roleStats;
  var streak = M.streak, maxStreak = M.maxStreak, streakType = M.streakType;
  var keyVotes = M.keyVote;

  var total = M.total;
  var totalRate = M.winRate;
  var goodRate = M.blue.rate;
  var evilRate = M.red.rate;

  var streakLabel = streakType === 'W' ? '连胜' : (streakType === 'L' ? '连败' : '');
  var streakColor = streakType === 'W' ? 'var(--green-bright)' : 'var(--red-bright)';

  var initial = name.charAt(0);

  // v214：挡刀（被刺率）——数值由 computePlayerMetrics 统一提供
  var SHIELD_MIN_GAMES = METRIC_SHIELD_MIN_GAMES;
  var shieldCount = M.shieldCount;
  var shieldGames = M.shieldDenom;
  var shieldEnough = M.shieldEnough;
  var shieldRateText = shieldEnough ? (M.shieldRate + '%') : '\u2014';
  var shieldRateColor = !shieldEnough ? 'var(--text-dim)' : (shieldCount > 0 ? '#ff8a8a' : 'var(--text-dim)');
  var shieldNote = '口径：分母＝本人当场为好人阵营（兰斯洛特、混子按当场最终阵营计算）且非梅林、并且该局进入刺杀环节的局数，不限胜负；分子＝其中好人获胜且刺客选中本人的次数。不足 '
    + SHIELD_MIN_GAMES + ' 局显示「\u2014」并标注样本不足。';

  // v216：梅林被刺率修正——分母＝本人拿梅林的全部对局（含未进入刺杀环节的局），分子＝刺客选中本人次数
  var MERLIN_MIN_GAMES = METRIC_MERLIN_MIN_GAMES;
  var merlinStabCount = M.merlinHit;
  var merlinGames = M.merlinGames;
  var merlinEnough = M.merlinEnough;
  var merlinRateText = merlinEnough ? (M.merlinRate + '%') : '\u2014';
  var merlinRateColor = (!merlinEnough || merlinStabCount === 0) ? 'var(--text-dim)' : '#ff8a8a';
  var merlinNote = '口径：分母＝本人拿到梅林且该局进入刺杀环节的对局（好人三轮任务全胜、未进入刺杀的局不计入），不限胜负；分子＝其中刺杀目标身份标签严格等于本人（「N号 姓名」）的次数。不足 '
    + MERLIN_MIN_GAMES + ' 局显示「\u2014」并标注样本不足。';

  // ===== v214 hero 卡：头像+名字+总胜率+总场次/当前连胜/最高连胜合并 =====
  var ph = '';
  ph += '<div class="pp-hero">';
  ph += '<div class="pp-hero-top">';
  ph += '<div class="pp-avatar">' + initial + '</div>';
  ph += '<div class="pp-hero-id">';
  ph += '<div class="pp-name">' + escAttr(name) + '</div>';
  ph += '<div class="pp-hero-sub">共 ' + total + ' 局 · 胜 ' + totalWins + ' 局</div>';
  ph += '</div>';
  ph += '<div class="pp-hero-rate">';
  ph += '<div class="pp-hero-rate-lab">总胜率</div>';
  ph += '<div class="pp-hero-rate-num" style="color:var(--gold-light)">' + totalRate + '%</div>';
  ph += '</div>';
  ph += '</div>';
  ph += '<div class="pp-track"><div class="pp-fill pp-fill-gold" style="width:' + totalRate + '%"></div></div>';
  ph += '<div class="pp-hero-nums">';
  ph += '<div class="pp-numcell"><div class="pp-num">' + total + '</div><div class="pp-lab">总场次</div></div>';
  ph += '<div class="pp-numcell"><div class="pp-num" style="color:' + streakColor + '">' + streak + '</div><div class="pp-lab">当前' + (streakLabel || '连胜') + '</div></div>';
  ph += '<div class="pp-numcell"><div class="pp-num">' + maxStreak + '</div><div class="pp-lab">最高连胜</div></div>';
  ph += '</div>';
  ph += '</div>';

  // ===== v214 蓝方／红方胜率改横向进度条 =====
  ph += '<div class="pp-bars">';
  ph += '<div class="pp-bar-row">';
  ph += '<div class="pp-bar-head"><span class="pp-bar-name" style="color:var(--green-bright)">蓝方胜率</span>';
  ph += '<span class="pp-bar-val"><b style="color:var(--green-bright)">' + goodRate + '%</b><span class="pp-bar-games"> · ' + gamesGood + ' 场</span></span></div>';
  ph += '<div class="pp-track"><div class="pp-fill pp-fill-good" style="width:' + goodRate + '%"></div></div>';
  ph += '</div>';
  ph += '<div class="pp-bar-row">';
  ph += '<div class="pp-bar-head"><span class="pp-bar-name" style="color:var(--red-bright)">红方胜率</span>';
  ph += '<span class="pp-bar-val"><b style="color:var(--red-bright)">' + evilRate + '%</b><span class="pp-bar-games"> · ' + gamesEvil + ' 场</span></span></div>';
  ph += '<div class="pp-track"><div class="pp-fill pp-fill-evil" style="width:' + evilRate + '%"></div></div>';
  ph += '</div>';
  ph += '</div>';

  // ===== v214/v215 能力指标卡：挡刀（被刺率）、关键票、梅林被刺率，2 列等宽网格，口径默认收起 =====
  var kvTotal = keyVotes.total;
  var kvRate = kvTotal > 0 ? Math.round(keyVotes.hit / kvTotal * 100) : 0;
  var kvColor = kvTotal === 0 ? 'var(--text-dim)' : (kvRate >= 60 ? 'var(--green-bright)' : kvRate >= 40 ? 'var(--gold-light)' : 'var(--red-bright)');
  var kvNote = '口径：第' + KEY_VOTE_FROM_ROUND + '轮及以后各轮「最后成队」提案的投票，按本人当场阵营判断是否与任务结果一致（好人赞成成功／反对失败、坏人赞成失败／反对成功为命中）。';

  ph += '<div class="pp-abilities">';
  ph += '<div class="pp-abl pp-abl-red pp-abl-toggle" onclick="toggleProfileNote(\'shield\')">';
  ph += '<div class="pp-abl-head"><span class="pp-abl-title">挡刀 · 被刺率</span><span class="pp-abl-chip">口径</span></div>';
  ph += '<div class="pp-abl-main" style="color:' + shieldRateColor + '">' + shieldRateText + '</div>';
  ph += '<div class="pp-abl-sub">挡刀 <b>' + shieldCount + '</b> 次 · 好人非梅林 <b>' + shieldGames + '</b> 局</div>';
  if (!shieldEnough) ph += '<div class="pp-abl-warn">样本不足（' + shieldGames + ' 局）</div>';
  ph += '<div class="pp-abl-note" id="pp-note-shield">' + shieldNote + '</div>';
  ph += '</div>';

  ph += '<div class="pp-abl pp-abl-blue pp-abl-toggle" onclick="toggleProfileNote(\'keyvote\')">';
  ph += '<div class="pp-abl-head"><span class="pp-abl-title">关键票 · 命中率</span><span class="pp-abl-chip">口径</span></div>';
  ph += '<div class="pp-abl-main" style="color:' + kvColor + '">' + (kvTotal > 0 ? kvRate + '%' : '\u2014') + '</div>';
  ph += '<div class="pp-abl-sub">命中 <b>' + keyVotes.hit + '</b> / 参与 <b>' + kvTotal + '</b> 票 · ' + keyVotes.games + ' 局</div>';
  ph += '<div class="pp-abl-sub2">赞成 ' + keyVotes.approve + ' · 反对 ' + keyVotes.reject + '</div>';
  if (kvTotal < 5) ph += '<div class="pp-abl-warn">样本不足（' + kvTotal + ' 票），命中率仅供参考</div>';
  ph += '<div class="pp-abl-note" id="pp-note-keyvote">' + kvNote + '</div>';
  ph += '</div>';

  ph += '<div class="pp-abl pp-abl-gold pp-abl-toggle" onclick="toggleProfileNote(\'merlin\')">';
  ph += '<div class="pp-abl-head"><span class="pp-abl-title">梅林 · 被刺率</span><span class="pp-abl-chip">口径</span></div>';
  ph += '<div class="pp-abl-main" style="color:' + merlinRateColor + '">' + merlinRateText + '</div>';
  ph += '<div class="pp-abl-sub">被刺 <b>' + merlinStabCount + '</b> 次 · 拿梅林 <b>' + merlinGames + '</b> 局</div>';
  if (!merlinEnough) ph += '<div class="pp-abl-warn">样本不足（' + merlinGames + ' 局）</div>';
  ph += '<div class="pp-abl-note" id="pp-note-merlin">' + merlinNote + '</div>';
  ph += '</div>';
  ph += '</div>';

  // Role performance tabs
  var goodRoles = [], evilRoles = [];
  for (var rn in roleStats) {
    var rs = roleStats[rn];
    if (rs.good.total > 0) goodRoles.push({ role: rn, total: rs.good.total, wins: rs.good.wins });
    if (rs.evil.total > 0) evilRoles.push({ role: rn, total: rs.evil.total, wins: rs.evil.wins });
  }
  goodRoles.sort(function(a, b) { return b.total - a.total; });
  evilRoles.sort(function(a, b) { return b.total - a.total; });

  var activeTab = state._profileRoleTab || 'good';
  ph += '<div style="margin-bottom:12px"><div style="font-size:13px;font-weight:600;margin-bottom:6px">角色表现</div>';
  ph += '<div style="display:flex;gap:4px;margin-bottom:8px">';
  ph += '<button class="btn small" style="' + (activeTab === 'good' ? 'background:var(--gold-light);color:#000' : '') + '" onclick="switchProfileTab(\'good\')">蓝方</button>';
  ph += '<button class="btn small" style="' + (activeTab === 'evil' ? 'background:var(--gold-light);color:#000' : '') + '" onclick="switchProfileTab(\'evil\')">红方</button>';
  ph += '</div>';

  var tabRoles = activeTab === 'good' ? goodRoles : evilRoles;
  if (tabRoles.length === 0) {
    ph += '<div style="text-align:center;color:var(--text-dim);padding:20px">暂无数据</div>';
  } else {
    for (var tr = 0; tr < tabRoles.length; tr++) {
      var t = tabRoles[tr];
      var tRate = Math.round(t.wins / t.total * 100);
      var tColor = tRate >= 60 ? 'var(--green-bright)' : tRate >= 40 ? 'var(--gold-light)' : 'var(--red-bright)';
      // v187：每个身份条目可单独点击，进入该身份的参赛记录列表
      ph += '<div class="profile-role-row" role="button" tabindex="0" data-role="' + escAttr(t.role) + '" data-faction="' + activeTab + '" onclick="profileOpenRoleGames(this)">';
      var _roleExtra = profileRoleExtra(t.role, name);
      ph += '<span class="profile-role-name">' + t.role + ' <span style="font-size:11px;color:var(--text-dim)">' + t.wins + '胜 ' + (t.total - t.wins) + '负 / ' + t.total + '场</span>' + (_roleExtra ? '<span style="font-size:10px;color:var(--gold-light);margin-left:6px">' + _roleExtra + '</span>' : '') + '</span>';
      ph += '<span style="display:flex;align-items:center;gap:6px"><span style="font-weight:700;color:' + tColor + '">' + tRate + '%</span><span class="profile-role-arrow">›</span></span>';
      ph += '</div>';
    }
  }
  ph += '</div>';

  // Game history list
  var sortedByRec = data.slice().sort(function(a, b) { return b.recIndex - a.recIndex; });
  ph += '<div style="margin-bottom:8px">';
  ph += '<div style="font-size:13px;font-weight:600;margin-bottom:6px;cursor:pointer" onclick="var el=document.getElementById(\'player-game-list\');el.style.display=el.style.display===\'none\'?\'block\':\'none\'">&#9660; 参赛记录 (' + total + '场)</div>';
  ph += '<div id="player-game-list" style="max-height:360px;overflow-y:auto;display:none">';
  for (var gi = 0; gi < sortedByRec.length; gi++) {
    var gd = sortedByRec[gi];
    var gf = getFinalFaction(gd.role, gd.flipped || false);
    if (gd.role === '混子' && gd.huntFollow != null && gd.recIndex < history.length) {
      gf = resolveHuntFaction(history[gd.recIndex], gd.huntFollow);
    }
    var gw = gd.winner === gf;
    var gRec = history[gd.recIndex];
    var gDate = gRec ? gRec.date : '--';
    var gPlayerCount = gRec ? gRec.playerCount : '?';
    var gWinner = gRec ? (gRec.winner === 'good' ? '好人方' : '反方') : '?';
    var gRoleColor = gf === 'evil' ? 'var(--red-bright)' : gf === 'good' ? 'var(--green-bright)' : 'var(--gold-light)';
    // v196：以唯一标识定位
    var _gKey = gd.recKey || recKeyOf(gRec) || String(gd.recIndex);
    ph += '<div class="history-compact-item hci-tap" role="button" tabindex="0" onclick="openHistoryModal(\'' + _gKey + '\')">';
    ph += '<div class="hci-header">';
    ph += '<span class="hci-date">' + gDate + '</span>';
    ph += '<span class="hci-players">' + gPlayerCount + '人</span>';
    ph += '<span style="font-size:12px;color:' + gRoleColor + ';font-weight:600;margin-left:6px">' + gd.role + '</span>';
    ph += '<div class="hci-right">';
    ph += '<span class="hci-result" style="color:' + (gRec && gRec.winner === 'good' ? 'var(--green-bright)' : 'var(--red-bright)') + '">' + gWinner + '</span>';
    ph += '<span style="font-size:11px;color:var(--text-dim);margin:0 6px">' + (gw ? '&#9989;' : '&#10060;') + '</span>';
    ph += '</div></div>' + missionChipsHTML(gRec) + '</div>';
  }
  ph += '</div></div>';

  var contentEl = document.getElementById('profile-content');
  if (contentEl) contentEl.innerHTML = ph;
}

function openPlayerProfileFor(name) {
  showPlayerProfilePopup(name);
}

function switchProfileTab(tab) {
  state._profileRoleTab = tab;
  renderPlayerProfile();
}

function profileOpenRoleGames(el) {
  if (!el) return;
  var role = el.getAttribute('data-role') || '';
  var faction = el.getAttribute('data-faction') || '';
  var sel = document.getElementById('profile-player-sel');
  var name = sel ? sel.value : '';
  var contentEl = document.getElementById('profile-content');
  if (!contentEl) return;
  var playerSet = state._playerSetCache || {};
  var data = playerSet[name] || [];
  var history = loadNormalizedHistory() || [];
  var rows = [];
  var wins = 0, total = 0;
  for (var i = data.length - 1; i >= 0; i--) {
    var d = data[i];
    if (!d || d.role !== role) continue;
    var ff = getFinalFaction(d.role, d.flipped || false);
    if (d.role === '混子' && d.huntFollow != null && d.recIndex >= 0 && d.recIndex < history.length) {
      ff = resolveHuntFaction(history[d.recIndex], d.huntFollow);
    }
    if (faction && ff !== faction) continue;
    total++;
    var isWin = d.winner === ff;
    if (isWin) wins++;
    var rec = (d.recIndex >= 0 && d.recIndex < history.length) ? history[d.recIndex] : null;
    rows.push(recItemHTML(d.recIndex, rec, isWin ? '胜' : '负', isWin ? 'good' : 'evil', ff === 'good' ? '蓝方' : (ff === 'evil' ? '红方' : '中立')));
  }
  var rate = total > 0 ? Math.round(wins / total * 100) : 0;
  var factionLabel = faction === 'evil' ? '红方' : (faction === 'good' ? '蓝方' : '中立');
  var out = '';
  out += '<div class="rec-head">';
  out += '<button class="btn small rec-back-btn" onclick="profileBackFromRoleGames()">&#8592; 返回个人主页</button>';
  out += '<span class="rec-head-title">' + escAttr(role) + ' · ' + factionLabel + '</span>';
  out += '</div>';
  out += '<div class="rec-list-summary">' + escAttr(name) + ' 使用「' + escAttr(role) + '」共 ' + total + ' 场：' + wins + ' 胜 ' + (total - wins) + ' 负，胜率 ' + rate + '%</div>';
  if (!rows.length) {
    out += '<div class="rec-list-empty">该身份暂无参赛记录</div>';
  } else {
    out += '<div class="rec-list">' + rows.join('') + '</div>';
  }
  contentEl.innerHTML = out;
}

function profileBackFromRoleGames() {
  renderPlayerProfile();
}

function pdToggleAll() {
  state._pdShowAll = !state._pdShowAll;
  renderPersonalDataList();
}

// v336：个人数据表头短名（手机列窄，两字更好排）
var PT_SHORT = {
  name: '玩家', total: '场次', winRate: '胜率', blue: '好人', red: '反方',
  shield: '挡刀', merlin: '被刺', keyVote: '关键', captain: '队长', firstTrain: '首轮'
};

// v336：个人数据表格「更多指标」——手机上默认只显示 6 列，其余收起
function ptToggleWide() {
  state._ptWide = !state._ptWide;
  renderPersonalDataList();
}

function renderPersonalDataList() {
  var el = document.getElementById('personal-data-list');
  if (!el) return;
  var emptyHTML = '<div class="pd-empty">暂无对局数据</div>';
  var playerSet = state._playerSetCache;
  if (!playerSet) { el.innerHTML = emptyHTML; return; }
  var names = Object.keys(playerSet);
  if (!names.length) { el.innerHTML = emptyHTML; return; }
  var history = loadNormalizedHistory();

  var rows = [];
  var hiddenCount = 0;
  for (var i = 0; i < names.length; i++) {
    var nm = names[i];
    var met = computePlayerMetrics(playerSet[nm], history, nm);
    if (!met || met.total < PD_MIN_GAMES) { hiddenCount++; continue; }
    rows.push({ name: nm, m: met });
  }
  if (!rows.length) { el.innerHTML = '<div class="pd-empty">\u6682\u65e0\u573a\u6b21\u8fbe\u5230 ' + PD_MIN_GAMES + ' \u573a\u7684\u73a9\u5bb6</div>'; return; }

  var sortKey = state._pdSortKey || 'total';
  var dir = (state._pdSortDir === 1) ? 1 : -1;
  rows.sort(function (a, b) {
    if (sortKey === 'name') {
      var cn = String(a.name).localeCompare(String(b.name), 'zh-Hans-CN');
      if (cn !== 0) return cn * dir;
    } else {
      var va = pdSortValue(sortKey, a.m), vb = pdSortValue(sortKey, b.m);
      if (va !== vb) return (va - vb) * dir;
    }
    if (b.m.total !== a.m.total) return b.m.total - a.m.total;
    return a.name < b.name ? -1 : (a.name > b.name ? 1 : 0);
  });

  var showAll = !!state._pdShowAll;
  var shown = showAll ? rows : rows.slice(0, PD_DEFAULT_LIMIT);

  /* v336：个人数据回到清单表格，但重做视觉——冻结玩家列、数字对齐、行间虚线、胜率上色 */
  var _wide = !!state._ptWide;
  var h = '<div class="pt-bar">';
  h += '<span class="pt-cnt">' + rows.length + ' \u4eba\u5165\u699c</span>';
  h += '<span class="pt-wide' + (_wide ? ' on' : '') + '" role="button" tabindex="0" onclick="ptToggleWide()">' + (_wide ? '\u6536\u8d77\u6307\u6807' : '\u66f4\u591a\u6307\u6807') + '</span>';
  h += '</div>';
  h += '<div class="pt-wrap' + (_wide ? ' pt-All' : '') + '"><table class="pt"><thead><tr>';
  for (var ci = 0; ci < PD_COLUMNS.length; ci++) {
    var col = PD_COLUMNS[ci];
    var act = (col.key === sortKey);
    h += '<th class="pt-c pt-c-' + col.key + (col.key === 'name' ? ' pt-c-name' : '') + (act ? ' on' : '') + '"'
      + ' role="button" tabindex="0" onclick="pdSortBy(\'' + col.key + '\')">'
      + '<span class="pt-lb">' + escAttr(PT_SHORT[col.key] || col.label.join('')) + '</span>'
      + '<span class="pt-ar">' + (act ? (dir === 1 ? '\u25b2' : '\u25bc') : '') + '</span></th>';
  }
  h += '</tr></thead><tbody>';

  for (var r = 0; r < shown.length; r++) {
    var row = shown[r], mm = row.m;
    h += '<tr class="pt-row' + (r < 3 ? ' top' : '') + '" role="button" tabindex="0" data-name="' + escAttr(row.name) + '"'
      + ' onclick="openPlayerProfileFor(this.getAttribute(\'data-name\'))">';
    h += '<td class="pt-c pt-c-name"><span class="pt-rk">' + (r + 1) + '</span><span class="pt-nm">' + escAttr(row.name) + '</span></td>';
    for (var cj = 1; cj < PD_COLUMNS.length; cj++) {
      var k = PD_COLUMNS[cj].key;
      var cell = '<span class="pt-v">' + escAttr(pdCellText(k, mm)) + '</span>';
      var sub = pdCellSub(k, mm);
      if (sub) cell += '<span class="pt-s">' + escAttr(sub) + '</span>';
      var _kcls = '';
      if (k === 'winRate') {
        var _wv = mm.total > 0 ? Math.round(mm.wins * 100 / mm.total) : 0;
        _kcls = _wv >= 60 ? ' hi' : (_wv >= 40 ? ' mid' : ' low');
      }
      h += '<td class="pt-c pt-c-' + k + _kcls + '">' + cell + '</td>';
    }
    h += '</tr>';
  }
  h += '</tbody></table></div>';

  if (rows.length > PD_DEFAULT_LIMIT) {
    h += '<div class="pdl-more" role="button" tabindex="0" onclick="pdToggleAll()">'
      + (showAll ? ('\u6536\u8d77\uff08\u4ec5\u663e\u793a\u524d ' + PD_DEFAULT_LIMIT + ' \u4eba\uff09') : ('\u5171 ' + rows.length + ' \u4eba \u00b7 \u5c55\u5f00\u5168\u90e8'))
      + '</div>';
  }
  if (hiddenCount > 0) {
    h += '<div class="pd-filter-note">\u5df2\u9690\u85cf ' + hiddenCount + ' \u540d\u573a\u6b21\u4e0d\u8db3 ' + PD_MIN_GAMES + ' \u573a\u7684\u73a9\u5bb6</div>';
  }
  el.innerHTML = h;
}

/* ==================== v189：历史对局「任务失败票数」统一表述 ==================== */
// 失败票数：有记录返回「×N」，缺失或 0（旧记录兜底值）返回「票数未记录」
function failTicketText(m) {
  if (!m) return '票数未记录';
  var n = m.failCount;
  if (n === null || n === undefined || n === '') return '票数未记录';
  n = parseInt(n, 10);
  if (isNaN(n) || n <= 0) return '票数未记录';
  return '×' + n;
}

// 单轮任务失败描述，例「失败 ×2」/「失败（票数未记录）」
function missionFailLabel(m, rec) {
  /* v271：失败票数一律按「用剑之后」的净票数展示（v272：历史记录需传 rec 才能读到剑记录）
     v272：剑改成成功票后即便净票为 0 也照实给 ×0，不再回退成原始票数（避免又出现「失败 ×1」） */
  var net = missionEffectiveFailCount(m, rec);
  var _fl = exFlipInfo(m, (m && m.round === null) ? undefined : (m && m.round), rec);
  if (_fl && _fl.canceled > 0) return '失败 ×' + net;
  if (!net) {
    var t0 = failTicketText(m);
    return (t0 === '票数未记录') ? '失败（票数未记录）' : '失败 ' + t0;
  }
  return '失败 ×' + net;
}

/* ==================== v252-本地：三类事件（湖中女神 / 王者之剑 / 挡刀）回合归属 ====================
   口径（v253-本地修正：默认计入回合 = 录入时所在轮次 - 1）：
   - 湖中女神：第2轮任务结束后开始查验，之后第3、4轮任务结束各一次；
               生效回合 = 录入时所在轮次 - 1，clamp 2~4（第3轮录入归第2轮结束，第4轮录入归第3轮结束；
               仍在第2轮结束状态时归第2轮结束）。手选覆盖优先。
   - 反转（玩家可见文案统一「挡刀」）：同一口径，clamp 2~5；多轮反转各自归各自回合。
   - 王者之剑：每次提出队伍都要记录持剑者（剑交队内另一名玩家）；未发车也要记录并展示。
   本段提供 0-based 回合下标（mission.round 口径）。 */
function clampRoundNo(v, lo, hi) {
  v = parseInt(v, 10);
  if (isNaN(v)) v = lo;
  if (v < lo) v = lo;
  if (v > hi) v = hi;
  return v;
}

/* v253-本地：以下 completedMissionCount / firstUnrecordedRoundNo / ladyRecordedRoundSet / flipRecordedRoundSet
   已不再参与默认计入回合推断（改为「录入时所在轮次 - 1」），保留仅为兼容旧引用与历史纠错逻辑。 */
// 已完成使命任务轮数（以 missions[i].result 是否已记录为准）
function completedMissionCount() {
  var ms = (typeof state !== 'undefined' && state && state.missions) ? state.missions : [];
  var n = 0;
  for (var i = 0; i < ms.length; i++) { if (ms[i] && ms[i].result) n++; }
  return n;
}

/* v252-本地：默认计入回合改为「已完成轮次范围内第一个尚未记录事件的规则回合」
   —— 跨轮补录（第2轮结束没录、到第3轮才录）时默认值直接落到第2轮结束，不再跑到当前轮。
   recorded 为「已录事件的 0-based 回合下标」集合；base 为规则基准轮（1-based）。
   顺延顺序：先在 [lo, base] 内找第一个无记录回合；base 内已录满则继续在 (base, hi] 内顺延；
   全部录满才回落到 base（与「若 2~4 轮都已有记录则用 base」一致）。 */
function firstUnrecordedRoundNo(baseNo, lo, hi, recorded) {
  var base = clampRoundNo(baseNo, lo, hi);
  var r;
  for (r = lo; r <= base; r++) { if (!recorded[r - 1]) return r; }
  for (r = base + 1; r <= hi; r++) { if (!recorded[r - 1]) return r; }
  return base;
}

// 已录湖中女神查验的回合集合（0-based）：good/evil/skip/refused/unknown 等任何已录结果都算已录
function ladyRecordedRoundSet() {
  var out = {};
  if (typeof state === 'undefined' || !state) return out;
  var lists = [];
  if (state.ladyCheckHistory && state.ladyCheckHistory.length) lists.push(state.ladyCheckHistory);
  if (state.ladyLakeChecks && state.ladyLakeChecks.length) lists.push(state.ladyLakeChecks);
  for (var li = 0; li < lists.length; li++) {
    var arr = lists[li];
    for (var i = 0; i < arr.length; i++) {
      var it = arr[i];
      if (!it) continue;
      var rr = parseInt(it.round, 10);
      if (!isNaN(rr) && rr >= 0) out[rr] = true;
    }
  }
  return out;
}

// 已录挡刀/反转事件的回合集合（0-based）；兼容仅有下标布尔数组的旧存档
function flipRecordedRoundSet() {
  var out = {};
  if (typeof state === 'undefined' || !state) return out;
  var rs = state.lancelotFlipRounds || [];
  for (var i = 0; i < rs.length; i++) {
    var v = parseInt(rs[i], 10);
    if (!isNaN(v) && v >= 0) out[v] = true;
  }
  var fl = state.lancelotRoundFlips || [];
  for (var j = 0; j < fl.length; j++) {
    if (fl[j] && j >= 0) out[j] = true;
  }
  return out;
}

// 当前所在轮次（1-based；对局态 currentRound 为 0-based，第1轮时返回 1）
function currentRoundNo1() {
  var c = 1;
  if (typeof state !== 'undefined' && state && typeof state.currentRound === 'number' && state.currentRound >= 0) {
    c = state.currentRound + 1;
  }
  return c;
}

/* v266-本地：湖中女神归属口径改为「按第几次查验固定落轮」——
   第1次查验 = 第2轮结束前；第2次 = 第3轮结束前；第3次 = 第4轮结束前（clamp 2~4）。
   旧口径「录入时所在轮次 - 1」会随录入时机漂移（第2轮结束时录入被算成第1轮，或跨轮补录被塞到更早回合），
   导致每轮的第一次湖女显示位置偏前一轮。 */

// 湖中女神第 seq 次查验（0-based）的生效回合（0-based 下标）＝ seq + 2 轮结束前，clamp 2~4
function ladyRoundIdxBySeq(seq) {
  var s = (typeof seq === 'number' && isFinite(seq) && seq >= 0) ? Math.floor(seq) : 0;
  return clampRoundNo(2 + s, EV_LADY_ROUND.lo, EV_LADY_ROUND.hi) - 1;
}

// 湖中女神本次查验（即将录入的第 length+1 次）的生效回合（0-based 下标）
function ladyEffectiveRoundIdx() {
  var n = (typeof state !== 'undefined' && state && state.ladyCheckHistory) ? state.ladyCheckHistory.length : 0;
  return ladyRoundIdxBySeq(n);
}

/* 反转/挡刀生效回合（0-based 下标），clamp 2~5
   挡刀录入发生在「第N轮任务结果确认时」（此时 state.currentRound 尚未 +1，面板文案为「第 N 轮结束」），
   因此有轮次上下文时归属该轮结束；无上下文（异常/补录入口）时按「录入时所在轮次 - 1」推算，与湖女同口径。 */
function flipEffectiveRoundIdx(fallbackRound) {
  var base;
  if (typeof fallbackRound === 'number' && fallbackRound >= 0) {
    base = fallbackRound + 1;          // 该次组队所在轮次（1-based）
  } else {
    base = currentRoundNo1() - 1;      // 无上下文：录入时所在轮次 - 1
  }
  return clampRoundNo(base, EV_FLIP_ROUND.lo, EV_FLIP_ROUND.hi) - 1;
}

// 逐回合抽牌事件（元素为 0-based 回合下标）：只要该回合抽过阵营转换牌就记录，抽到无变化也算
function recordDrawRound(idx) {
  if (!state.lancelotDrawRounds || !state.lancelotDrawRounds.length) state.lancelotDrawRounds = [];
  if (state.lancelotDrawRounds.indexOf(idx) === -1) state.lancelotDrawRounds.push(idx);
}

// 逐回合反转事件（元素为 0-based 回合下标），支持多轮各自归位
function recordFlipRound(idx) {
  if (!state.lancelotFlipRounds || !state.lancelotFlipRounds.length) state.lancelotFlipRounds = [];
  if (state.lancelotFlipRounds.indexOf(idx) === -1) state.lancelotFlipRounds.push(idx);
}

/* ---------- v252-本地：事件归属回合可纠正 ----------
   1) 录入确认面板显式展示「本次计入：第N轮结束」，并允许手动改选（手选优先于规则推断）
   2) 历史详情 chip 点击即可轻量纠错，改完立刻按新回合重开详情（截图读取同一记录口径）
   范围：湖中女神 第2~第4轮结束；挡刀/反转 第2~第5轮结束 */
var EV_LADY_ROUND = { lo: 2, hi: 4, name: '湖中女神' };
var EV_FLIP_ROUND = { lo: 2, hi: 5, name: '反转' };

function evRoundRange(kind) { return (kind === 'flip') ? EV_FLIP_ROUND : EV_LADY_ROUND; }

// 校验手选值（存 0-based 下标）；空/越界视为未手选
function evSelIdx(v, rg) {
  if (v === null || v === undefined || v === '') return null;
  var n = parseInt(v, 10);
  if (isNaN(n) || n < rg.lo - 1 || n > rg.hi - 1) return null;
  return n;
}

// 湖中女神本次记入回合（0-based）：v262 起一律按规则推断，不再接受手动指定
function ladyRoundIdxForUi() {
  return ladyEffectiveRoundIdx();
}

// 挡刀本次记入回合：v261 起不再提供手动改选，统一走规则推断
function clearEventRoundSel() {
  state._ladyRoundSel = null;
  state._evSelScope = null;
}

/* v252-本地：手选回合只在同一录入面板内保留，换一次录入自动回到规则默认值，避免串用上次手选 */
function evSelScopeBegin(scope) {
  if (state._evSelScope !== scope) {
    state._ladyRoundSel = null;
    state._evSelScope = scope;
  }
}

// v262：湖中女神查验的归属回合改为纯自动推断，面板只做只读提示，不再提供手动改选
function evRoundPickerHtml(o) {
  var rg = evRoundRange(o.kind);
  var cur = (o.cur === null || o.cur === undefined) ? (rg.lo - 1) : o.cur;
  var h = '<div style="margin:12px 0 4px;padding:8px 10px;border:1px dashed rgba(255,255,255,0.18);border-radius:8px;text-align:left">';
  h += '<div style="font-size:12px;color:var(--text-dim)">' + o.label
    + '：<b style="color:var(--gold-light);font-size:13px">\u7b2c' + (cur + 1) + '\u8f6e\u7ed3\u675f\u524d</b>'
    + '<span style="font-size:11px;color:var(--text-dim)">（\u6309\u89c4\u5219\u81ea\u52a8\u5f52\u5c5e\uff0c\u65e0\u9700\u624b\u52a8\u9009\u62e9\uff09</span></div>';
  h += '</div>';
  return h;
}

/* 历史记录原始存储形态（v2 短键 lch/lfr/lrf 或长字段）的回合读写 */
function recordFlipRoundsRead(raw) {
  if (!raw) return [];
  var src2 = (raw.lfr && raw.lfr.length) ? raw.lfr : ((raw.lancelotFlipRounds && raw.lancelotFlipRounds.length) ? raw.lancelotFlipRounds : []);
  var out = [];
  for (var i = 0; i < src2.length; i++) {
    var v = parseInt(src2[i], 10);
    if (!isNaN(v) && v >= 0) out.push(v);
  }
  return out;
}
function recordLadyRoundWrite(raw, i, nr) {
  if (raw.lch && raw.lch[i]) { raw.lch[i].r = nr; return true; }
  if (raw.ladyCheckHistory && raw.ladyCheckHistory[i]) { raw.ladyCheckHistory[i].round = nr; return true; }
  return false;
}

/* 哪些回合的 chips 会被任务卡消费；未被消费的回合不允许丢弃（截图/详情共用） */
function consumedChipRounds(rec, ev) {
  var used = {};
  var ms = (rec && rec.missions) ? rec.missions : [];
  for (var i = 0; i < ms.length; i++) {
    var m = ms[i];
    if (!m) continue;
    var r = (m.round != null) ? m.round : i;
    var chips = ev.byRound[r] || ev.byRound[i] || null;
    var hasAtt = !!(m.launchAttempts && m.launchAttempts.length);
    if (!m.result && !hasAtt && !(chips && chips.length)) continue;
    used[String(r)] = true;
    used[String(i)] = true;
  }
  return used;
}
function orphanEventChips(rec, ev) {
  var e = ev || roundEventChips(rec);
  var used = consumedChipRounds(rec, e);
  var out = [];
  for (var k in e.byRound) {
    if (used[String(k)]) continue;
    var arr = e.byRound[k];
    var rn = parseInt(k, 10);
    for (var i = 0; i < arr.length; i++) out.push({ round: rn, chip: arr[i] });
  }
  out.sort(function(a, b) { return a.round - b.round; });
  return out;
}

// 「4号 阿弟」→「4号」，用于紧凑 chip 文案
function numLabelOf(label) {
  if (label === null || label === undefined) return '';
  var t = String(label);
  var m = t.match(/^(\d+)\s*号/);
  return m ? (m[1] + '号') : t;
}

/* v253-本地：确认记录里哪几个座位是兰斯洛特（只用于「N号 挡刀」的座位号，不用于判定是否发生过反转）
   优先级：identities[].role 以「兰斯洛特」开头 → lancelotFlips 的键（旧记录兜底）
   两处都拿不到座位时返回空数组，显示层降级为不带座位号的「挡刀」文案，绝不让事件整段消失。 */
/* v267：座位字段兼容 —— 旧记录把 holder/target 存成「N号 名字」文本，新记录存 0-based 索引。
   统一转成 0-based 索引，避免 (holder + 1) 在文本上做加法算出「9号」这类越界号码（剑/湖女位置错误根因）。 */
function seatIdxOfAny(v, identities) {
  if (v === null || v === undefined || v === '') return null;
  if (typeof v === 'number') return v;
  var s0 = String(v).trim();
  if (!s0) return null;
  if (/^\d+$/.test(s0)) return parseInt(s0, 10);
  var mm = s0.match(/(\d+)\s*号/);
  if (mm) return parseInt(mm[1], 10) - 1;
  if (identities && identities.length) {
    for (var si = 0; si < identities.length; si++) {
      var snm = identities[si] && identities[si].name;
      if (snm && snm === s0) return si;
    }
  }
  return null;
}
function normalizeSeatFields(rec) {
  if (!rec) return rec;
  var ids = rec.identities || [];
  function fixSeat(o, keys) {
    if (!o) return;
    for (var fi = 0; fi < keys.length; fi++) {
      var fk = keys[fi];
      if (o[fk] === null || o[fk] === undefined || o[fk] === '') continue;
      var fn = seatIdxOfAny(o[fk], ids);
      if (fn !== null) o[fk] = fn;
    }
  }
  var lch = rec.ladyCheckHistory || [];
  for (var li = 0; li < lch.length; li++) fixSeat(lch[li], ['holder', 'target']);
  var exh = rec.excaliburHistory || [];
  for (var ei = 0; ei < exh.length; ei++) fixSeat(exh[ei], ['holder', 'target']);
  var msz = rec.missions || [];
  for (var mi0 = 0; mi0 < msz.length; mi0++) {
    var attsz = (msz[mi0] && msz[mi0].launchAttempts) || [];
    for (var ai0 = 0; ai0 < attsz.length; ai0++) {
      if (attsz[ai0] && attsz[ai0].ex) fixSeat(attsz[ai0].ex, ['holder', 'target']);
    }
  }
  return rec;
}

function lancelotSeatsOf(rec) {
  var seats = [];
  var seen = {};
  if (!rec) return seats;
  var ids = rec.identities || [];
  for (var i = 0; i < ids.length; i++) {
    var idt = ids[i];
    if (!idt) continue;
    if (String(idt.role || '').indexOf('兰斯洛特') === 0) {
      var n = (idt.index != null) ? idt.index : i;
      if (!seen[n]) { seen[n] = true; seats.push({ idx: n, num: n + 1, name: idt.name || '' }); }
    }
  }
  if (seats.length) return seats;
  var lf = rec.lancelotFlips || {};
  for (var key in lf) {
    var pi = parseInt(key, 10);
    if (isNaN(pi) || pi < 0 || seen[pi]) continue;
    var idt2 = ids[pi] || null;
    seen[pi] = true;
    seats.push({ idx: pi, num: pi + 1, name: (idt2 && idt2.name) || '' });
  }
  return seats;
}

/* 兰斯洛特反转（玩家可见文案统一「挡刀」，不输出角色名）按回合归位
   v253-本地：判定不再依赖 identities.role 里的「兰斯洛特」。
   - 该局是否启用兰斯洛特：activeRoles 含兰斯洛特 / lancelotEnabled / lancelotFlipCount>0 /
     存在逐回合抽牌或反转数据（lancelotDrawRounds / lancelotDrawResults / lancelotFlipRounds / lancelotRoundFlips）
   - 该回合是否抽过阵营转换牌：lancelotDrawRounds（含抽到无变化）∪ 逐回合反转事件
   - 只要某回合抽过牌就必须产出事件：发生互换 → 「↩ N号 挡刀」（座位未知时降级为「↩ 挡刀」）；未发生互换 → 「反转 无变化」
   数据来源优先级：lancelotDrawRounds+lancelotFlipRounds > lancelotRoundFlips > lancelotFlips（旧记录最终状态）
   返回 { byRound: {回合下标: [条目]}, legacy: [旧记录条目], hasRoundData, lancelotCount, enabled } */
function lancelotFlipInfo(rec) {
  var out = { byRound: {}, legacy: [], hasRoundData: false, lancelotCount: 0, enabled: false };
  if (!rec) return out;
  var seats = lancelotSeatsOf(rec);
  out.lancelotCount = seats.length;

  var drawSet = {};   // 抽过牌的回合（含抽到无变化）
  var flipSet = {};   // 真正发生反转（挡刀）的回合
  var dRounds = rec.lancelotDrawRounds || [];
  for (var d = 0; d < dRounds.length; d++) {
    var dv = parseInt(dRounds[d], 10);
    if (!isNaN(dv) && dv >= 0) drawSet[dv] = true;
  }
  var fRounds = rec.lancelotFlipRounds || [];
  for (var q = 0; q < fRounds.length; q++) {
    var qv = parseInt(fRounds[q], 10);
    if (!isNaN(qv) && qv >= 0) { flipSet[qv] = true; drawSet[qv] = true; }
  }
  var rfl = rec.lancelotRoundFlips || [];
  for (var r = 0; r < rfl.length; r++) {
    if (rfl[r]) { flipSet[r] = true; drawSet[r] = true; }
  }
  /* v267：游戏过程中弹出的「反转 / 未反转」窗口结果已写入 lancelotDrawResults，
     即使 lancelotDrawRounds 缺失（旧版本或异常中断）也要补齐抽牌回合，保证结果一定进入对局记录 */
  var _drsAll = rec.lancelotDrawResults || [];
  for (var _dz = 0; _dz < _drsAll.length; _dz++) {
    var _dv = null;
    if (_drsAll[_dz] === true || _drsAll[_dz] === false) _dv = _dz;
    else if (_drsAll[_dz] && typeof _drsAll[_dz] === 'object' && _drsAll[_dz].isFlip !== undefined) _dv = _dz;
    /* v267：round 0 是「开局前不抽牌」的占位 false，不是一次真实抽牌，必须排除 */
    if (_dv !== null && _dv >= 1) drawSet[_dv] = true;
  }

  // 是否启用兰斯洛特：任一既有字段可证即可，与角色名字符串无关
  var drawCnt = 0;
  for (var _k in drawSet) drawCnt++;
  var anyResult = false;
  var drs = rec.lancelotDrawResults || [];
  /* v308：必须从 index 1 起——index 0 是「开局前不抽牌」的固定占位 false，
     旧判据把它当成一次真实抽牌结果，导致每一局（哪怕没有兰斯洛特）都被判为「本局有反转数据」。 */
  for (var z = 1; z < drs.length; z++) {
    if (drs[z] === true || drs[z] === false) { anyResult = true; break; }
  }
  var ars = rec.activeRoles || [];
  var roleOn = false;
  for (var a = 0; a < ars.length; a++) {
    if (String(ars[a] || '').indexOf('兰斯洛特') === 0) { roleOn = true; break; }
  }
  var lfc = parseInt(rec.lancelotFlipCount, 10);
  /* v302：反转只在「本局确有兰斯洛特」时出现。判据只认实证——
     角色名单里有兰斯洛特 / 身份里有兰斯洛特座位 / 真有抽牌或反转数据。
     不再单凭 lancelotEnabled 标记，避免没兰斯洛特的局也冒出「反转 未记录」。 */
  var _hasFlipState = false;
  if (rec.lancelotFlips) {
    for (var _fk in rec.lancelotFlips) { if (rec.lancelotFlips[_fk]) { _hasFlipState = true; break; } }
  }
  /* v308：如果记录里带着真实身份（identities 里至少一个 role 不是空/「--」），
     就以身份为准——身份里没有兰斯洛特，就是本局没有兰斯洛特，一律不显示反转区块；
     activeRoles 只是设置页的启用清单，可能残留上一次的选择，不能单独作为依据。 */
  var _idsHaveRole = false;
  var _idsArr = rec.identities || [];
  for (var _ir = 0; _ir < _idsArr.length; _ir++) {
    var _rr = _idsArr[_ir] && _idsArr[_ir].role;
    if (_rr && _rr !== '--') { _idsHaveRole = true; break; }
  }
  var _flipEvidence = (seats.length > 0) || (!isNaN(lfc) && lfc > 0) ||
    drawCnt > 0 || anyResult || _hasFlipState;
  out.enabled = _idsHaveRole ? _flipEvidence : (_flipEvidence || roleOn);

  // 逐回合事件：抽过牌即产出
  var rounds = [];
  for (var k2 in drawSet) rounds.push(parseInt(k2, 10));
  rounds.sort(function(x, y) { return x - y; });
  if (rounds.length) {
    out.hasRoundData = true;
    // 多个兰斯洛特座位时，尽量只标注最终处于反转状态的那几个座位
    var flipSeats = [];
    if (rec.lancelotFlips) {
      for (var fs = 0; fs < seats.length; fs++) {
        if (rec.lancelotFlips[seats[fs].idx] || rec.lancelotFlips[String(seats[fs].idx)]) flipSeats.push(seats[fs]);
      }
    }
    var useSeats = flipSeats.length ? flipSeats : seats;
    for (var i2 = 0; i2 < rounds.length; i2++) {
      var rn = rounds[i2];
      var list = [];
      if (flipSet[rn]) {
        if (useSeats.length) {
          for (var s = 0; s < useSeats.length; s++) {
            list.push({ num: useSeats[s].num, name: useSeats[s].name, changed: true });
          }
        } else {
          list.push({ num: 0, name: '', changed: true });   // 座位未知：仍要显示「发生了挡刀」
        }
      } else {
        list.push({ num: 0, name: '', changed: false });    // 抽到无变化
      }
      out.byRound[rn] = (out.byRound[rn] || []).concat(list);
    }
    return out;
  }

  // 旧记录兜底：只有最终反转状态，没有任何回合信息
  if (rec.lancelotFlips) {
    for (var key in rec.lancelotFlips) {
      if (!rec.lancelotFlips[key]) continue;
      var pid = parseInt(key, 10);
      if (isNaN(pid)) continue;
      var nm = (ids0(rec, pid));
      out.legacy.push({ num: pid + 1, name: nm, changed: true });
    }
  }
  return out;
}

// 旧记录兜底：按座位号取名字（找不到返回空串）
function ids0(rec, pid) {
  var ids = (rec && rec.identities) || [];
  for (var i = 0; i < ids.length; i++) {
    if (ids[i] && ids[i].index === pid) return ids[i].name || '';
  }
  return '';
}

/* 单回合事件 chips：历史记录详情与截图共用同一口径，保证两处一致
   返回 { byRound: { 回合下标: [chip] }, legacy: [chip] }
   chip = { kind: 'lady'|'sword'|'flip', text: 展示文本, tip: title 提示 } */
// v252-本地：把任务卡统一映射为「0-based 轮次索引」作为 chip 归档键。
// 记录态 missions[i].round 为 1-based（j+1）；对局态 state.missions[i] 无 round 字段（用数组下标）。
// 湖中女神 / 挡刀 chip 一律以 0-based 轮次索引归档，故此处统一转换，避免 1-based 与 0-based 混用导致
// 同一 chip 在下一张任务卡重复出现、或本卡 chip 被 1-based 键遮蔽。
function evMissionRoundKey(m, qi) {
  var r = (m && m.round != null) ? parseInt(m.round, 10) : NaN;
  if (isNaN(r)) return qi;          // 对局态：无 round 字段，直接用卡片下标
  if (r === qi + 1) return qi;      // 记录态：1-based 轮号 -> 0-based 轮次索引
  if (r === qi) return qi;          // 已是 0-based
  return Math.max(0, r - 1);        // 轮次不连续（缺轮）时按 1-based 轮号折算
}

/* v267：本局实际进入过的最后一个轮次（0-based）；没有任何轮次进入过时返回 -1。
   取「有任务结果 / 有组队尝试 / 有队长或队伍」的最大轮次，并在有拍刀点（assassinAfterRound）时
   以拍刀点为准（拍刀之后的轮次一律视为未进入）；进行中的对局按 currentRound 收口。 */
function recEnteredRoundLimit(rec) {
  if (!rec) return -1;
  var ms = rec.missions || [];
  var last = -1;
  for (var i = 0; i < ms.length; i++) {
    var m = ms[i] || {};
    var ldr = m.leader;
    var hasLeader = !(ldr === null || ldr === undefined || ldr === '');
    var entered = !!(m.result || (m.launchAttempts && m.launchAttempts.length) || hasLeader || (m.team && m.team.length));
    if (entered) last = i;
  }
  var aarRaw = rec.assassinAfterRound;
  var aar = (aarRaw === null || aarRaw === undefined || aarRaw === '') ? -1 : parseInt(aarRaw, 10);
  if (!isNaN(aar) && aar >= 0) {
    if (last < 0 || last > aar) last = aar;
  } else {
    var cr = parseInt(rec.currentRound, 10);
    if (!isNaN(cr) && cr > last) last = cr;
  }
  if (ms.length && last > ms.length - 1) last = ms.length - 1;
  return last;
}

function roundEventChips(rec) {
  var out = { byRound: {}, legacy: [] };
  if (!rec) return out;
  var capRound = recEnteredRoundLimit(rec);   // v267：超出本局实际进入轮次的 chip 一律收口，不再单独多出一轮
  function pushAt(idx, chip) {
    var i = parseInt(idx, 10);
    if (isNaN(i) || i < 0) { out.legacy.push(chip); return; }
    if (capRound >= 0 && i > capRound) {
      chip.overflowRound = i + 1;
      chip.tip = chip.tip + '（原记第' + (i + 1) + '轮，本局未进行到该轮）';
      i = capRound;
    }
    if (!out.byRound[i]) out.byRound[i] = [];
    out.byRound[i].push(chip);
  }
  // ① 湖中女神（v266：固定按「第几次查验」归位 —— 第1次=第2轮结束前、第2次=第3轮、第3次=第4轮，
  //     不再读取 lc.round 的历史存储值，避免旧口径写入的 N-1 偏移继续显示错位）
  var lch = rec.ladyCheckHistory || [];
  for (var a = 0; a < lch.length; a++) {
    var lc = lch[a];
    if (!lc) continue;
    /* v267：对局记录里湖女一律只显示座位号码，优先用保存的座位索引，索引缺失才退回名称里解析号码 */
    var hTxt = (lc.holder != null && lc.holder !== '' && !isNaN(parseInt(lc.holder, 10)) && parseInt(lc.holder, 10) >= 0)
      ? (parseInt(lc.holder, 10) + 1) + '号' : (numLabelOf(lc.holderName) || '?号');
    var tTxt = (lc.target != null && lc.target !== '' && !isNaN(parseInt(lc.target, 10)) && parseInt(lc.target, 10) >= 0)
      ? (parseInt(lc.target, 10) + 1) + '号' : (numLabelOf(lc.targetName) || '?号');
    var rl = lc.result === 'good' ? '好人' : (lc.result === 'evil' ? '反方' : (lc.result === 'skip' ? '不报' : (lc.result === 'unknown' ? '未说明' : (lc.result === 'refused' ? '拒绝说明' : '未记录'))));
    var lchip = { kind: 'lady', text: '湖女 ' + hTxt + '→' + tTxt + ' ' + rl,
      tip: '湖中女神：' + hTxt + ' 查验 ' + tTxt + ' → ' + rl };   // v262：归属回合自动推断，不再挂点击纠错入口
    pushAt(ladyRoundIdxBySeq(a), lchip);
  }
  // ② 王者之剑（v267）：每一轮每一次提出队伍都记持剑者，被否决/未发车也逐条展示，且必须带座位号码
  var ex = rec.excaliburHistory || [];
  var ms = rec.missions || [];
  function numFromLabel(s) {
    var t = numLabelOf(String(s === null || s === undefined ? '' : s));
    return /^\d+号$/.test(t) ? parseInt(t, 10) : 0;
  }
  function seatNumOfHolder(x) {
    if (!x) return 0;
    var hidx = seatIdxOfAny(x.holder, rec.identities);
    if (hidx !== null && hidx >= 0) return hidx + 1;
    return numFromLabel(x.holderName);
  }
  function seatNumOfTarget(x) {
    if (!x) return 0;
    var tidx = seatIdxOfAny(x.target, rec.identities);
    if (tidx !== null && tidx >= 0) return tidx + 1;
    return numFromLabel(x.targetName);
  }
  function leaderNumOf(v) {
    if (v === null || v === undefined || v === '') return 0;
    if (typeof v === 'number' || /^\d+$/.test(String(v))) { var n0 = parseInt(v, 10); return n0 >= 0 ? n0 + 1 : 0; }
    return numFromLabel(v);
  }
  function leaderTxtOf(v) {
    if (v === null || v === undefined || v === '') return '';
    if (typeof v === 'number' || /^\d+$/.test(String(v))) { var n1 = parseInt(v, 10); return n1 >= 0 ? (n1 + 1) + '号' : ''; }
    return numLabelOf(v);
  }
  /* v267：剑记录先按「轮次 + 队长座位」双向校验再归档。
     旧版本部分记录的 round 存在 1-based / 0-based 口径漂移，只按 round 归档会把剑挂到错误的轮次上，
     表现为「新保存的对局剑位置错误」。此处若该轮队长与记录内队长不一致，就在相邻轮里找队长一致的轮次。 */
  var exRoundMap = {};   // 轮次索引 -> [excaliburHistory 下标]
  for (var e = 0; e < ex.length; e++) {
    var er0 = ex[e];
    if (!er0) continue;
    var eri = parseInt(er0.round, 10);
    if (isNaN(eri) || eri < 0) continue;
    var rLd = leaderNumOf(er0.leader) || leaderNumOf(er0.leaderName);
    var mHere = ms[eri] || null;
    var mLd = (mHere && mHere.leader !== null && mHere.leader !== undefined && mHere.leader !== '') ? leaderNumOf(mHere.leader) : 0;
    if (rLd && mLd && rLd !== mLd) {
      var _cands = [eri - 1, eri + 1];
      for (var _ci = 0; _ci < _cands.length; _ci++) {
        var _ck = _cands[_ci];
        if (_ck < 0 || _ck >= ms.length) continue;
        var _cl = (ms[_ck] && ms[_ck].leader !== null && ms[_ck].leader !== undefined && ms[_ck].leader !== '') ? leaderNumOf(ms[_ck].leader) : 0;
        if (_cl && _cl === rLd) { eri = _ck; break; }
      }
    }
    if (!exRoundMap[eri]) exRoundMap[eri] = [];
    exRoundMap[eri].push(e);
  }
  var exUsed = {};   // 已被某张任务卡消费的剑记录下标
  for (var qi = 0; qi < ms.length; qi++) {
    var m = ms[qi];
    if (!m) continue;
    var ridx = evMissionRoundKey(m, qi);   // v252-本地：统一为 0-based 轮次索引
    var atts = m.launchAttempts || [];
    var roundEx = exRoundMap[ridx] || [];
    var approvedCnt = 0;
    var hadUsedInfo = false;
    var lastApprovedChip = null;
    for (var k = 0; k < atts.length; k++) {
      var att = atts[k] || {};
      var ee = att.ex || null;
      // v253-本地：队长座位（优先该次组队快照 att.leader，其次 ex 内快照）
      var ldRaw = (att.leader !== null && att.leader !== undefined && att.leader !== '')
        ? att.leader
        : (ee ? ((ee.leader !== null && ee.leader !== undefined && ee.leader !== '') ? ee.leader : ee.leaderName) : null);
      var ldTxt = leaderTxtOf(ldRaw);
      var ldNum = leaderNumOf(ldRaw);
      // 发车判定：优先用记录里的 approved；旧记录缺该字段时按票型还原（赞成过半即发车）
      var passed = (att.approved === true);
      if (!passed && att.votes) {
        var _apCnt = 0, _pcCnt = rec.playerCount || 0;
        for (var vk in att.votes) { if (att.votes[vk] === 'approve') _apCnt++; }
        if (!_pcCnt) { for (var vk2 in att.votes) _pcCnt++; }
        passed = (_apCnt > Math.floor(_pcCnt / 2));
      }
      /* v267：本次组队的持剑者 —— 优先 att.ex 自带的座位索引；att.ex 缺座位/缺快照时，
         用同轮 excaliburHistory 里「队长一致且未被消费」的记录补齐，保证被否决队伍的剑也有号码 */
      var hnNum = seatNumOfHolder(ee);
      var hRec = null;
      var hi;
      if (hnNum) {
        for (hi = 0; hi < roundEx.length; hi++) {
          if (exUsed[roundEx[hi]] === 1) continue;
          if (seatNumOfHolder(ex[roundEx[hi]]) === hnNum) { hRec = ex[roundEx[hi]]; break; }
        }
      } else if (roundEx.length) {
        for (hi = 0; hi < roundEx.length; hi++) {
          if (exUsed[roundEx[hi]] === 1) continue;
          var hLd = leaderNumOf(ex[roundEx[hi]].leader) || leaderNumOf(ex[roundEx[hi]].leaderName);
          if (!ldNum || !hLd || hLd === ldNum) { hRec = ex[roundEx[hi]]; hnNum = seatNumOfHolder(hRec); break; }
        }
      }
      /* v267：仅当持剑者在该次组队名单里（且不是队长本人）才算这次组队的剑；
         旧记录没有逐次快照时，避免把别的队伍的剑硬挂到这次组队上（表现为「剑位置错误」） */
      if (hRec) {
        var _tmArr = att.team || [];
        var _inTeam = false;
        if (_tmArr.length) {
          for (var _ti = 0; _ti < _tmArr.length; _ti++) {
            if (seatIdxOfAny(_tmArr[_ti], rec.identities) === hnNum - 1) { _inTeam = true; break; }
          }
        }
        if (_tmArr.length && _inTeam) {
          exUsed[roundEx.indexOf(hRec)] = 1;
        } else {
          hRec = null; hnNum = 0;
        }
      }
      if (!hnNum && !ee) continue;   // 完全没有持剑者信息 → 本次组队没有剑
      var hn = hnNum ? (hnNum + '号') : (numLabelOf(ee && ee.holderName) || '待指定');
      var usedVal = ee ? ee.used : (hRec ? hRec.used : null);
      var tNum = ee ? seatNumOfTarget(ee) : 0;
      if (!tNum && hRec) tNum = seatNumOfTarget(hRec);
      var hNameFull = (ee && ee.holderName) || (hRec && hRec.holderName) || hn;
      var tNameFull = (ee && ee.targetName) || (hRec && hRec.targetName) || '';
      if (passed) {
        // v261：剑 chip 文本沿用 12-07 对局口径——「剑 N号 → M号 已用」「剑 N号」
        var gtxt = '剑 ' + hn;
        var gtip = '王者之剑：' + (ldTxt ? ('队长 ' + ldTxt + ' 把剑交给 ') : '') + hNameFull + '（第' + (k + 1) + '次组队已发车）';
        var gUseNum = null;
        if (usedVal === true) {
          var gtn = tNum ? (tNum + '号') : (numLabelOf(tNameFull) || '?号');
          gUseNum = tNum || null;
          /* v278：任务回顾组队队员后只显示「剑N号」，不再追加「→ M号 已用」 */
          gtip += '，对 ' + (tNameFull || gtn) + ' 使用';
          hadUsedInfo = true;
        } else if (usedVal === false) {
          /* v277：组队阶段 chip 文本不标「未使用」（用户口径：组队时候的剑不用显示未使用），只在任务牌组后的括号里标 */
          gtip += '，未使用';
          hadUsedInfo = true;
        }
        var gchip = { kind: 'sword', attempt: k, text: gtxt, tip: gtip, useNum: gUseNum };
        pushAt(ridx, gchip);
        approvedCnt++;
        lastApprovedChip = gchip;
      } else {
        /* v261/v267：未发车（含被否决）的剑同样记「给了几号」，挂在对应那次组队行后，仅弱化 + hover 说明未发车 */
        pushAt(ridx, { kind: 'sword', attempt: k, soft: true, noLaunch: true,
          text: '剑 ' + hn,
          tip: '王者之剑：' + (ldTxt ? ('队长 ' + ldTxt + ' 把剑交给 ') : '') + hNameFull + '（本次组队未发车）' });
      }
    }
    /* 兜底：本轮还有未被组队快照消费的剑记录（旧记录缺 launchAttempts[].ex） */
    var fin = null;
    for (var fi2 = 0; fi2 < roundEx.length; fi2++) {
      if (exUsed[roundEx[fi2]] === 1) continue;
      fin = ex[roundEx[fi2]];
      exUsed[roundEx[fi2]] = 1;
      break;
    }
    if (fin) {
      var fhNum = seatNumOfHolder(fin);
      var fhTxt = fhNum ? (fhNum + '号') : '待指定';
      var finUsed = fin.used;
      var finT = seatNumOfTarget(fin);
      var finTxt = finT ? (finT + '号') : '?号';
      var fld = leaderTxtOf(fin.leaderName || fin.leader);
      if (approvedCnt > 0 && lastApprovedChip) {
        // 已逐次输出发车组队的剑，这里只补「是否用剑 / 目标」，不重复出剑
        if ((finUsed === true || finUsed === false) && !hadUsedInfo) {
          if (finUsed === true) {
            lastApprovedChip.useNum = finT || null;
            /* v278：组队 chip 文本不再追加「→ M号 已用」，只保留「剑N号」 */
            lastApprovedChip.tip += '，对 ' + (fin.targetName || finTxt) + ' 使用';
          } else {
            /* v277：组队 chip 不追加「未使用」，保持「剑 3号」原文案 */
            lastApprovedChip.tip += '，未使用';
          }
        }
      } else if (approvedCnt > 0 || !!m.result) {
        var ftxt = '剑 ' + fhTxt;
        var ftip = '王者之剑：' + (fld ? ('队长 ' + fld + ' 把剑交给 ') : '') + (fin.holderName || fhTxt);
        var fUseNum = null;
        if (finUsed === true) {
          fUseNum = finT || null;
          ftxt = '剑 ' + fhTxt;   /* v278：只显示剑几号，使用情况不在此处显示 */
          ftip += '，对 ' + (fin.targetName || finTxt) + ' 使用';
        } else if (finUsed === false) {
          /* v277：组队 chip 不追加「未使用」 */
          ftxt = '剑 ' + fhTxt;
          ftip += '，未使用';
        }
        pushAt(ridx, { kind: 'sword', text: ftxt, tip: ftip, useNum: fUseNum });
      }
    }
  }
  // 无法归到任务卡的剑记录（异常/旧记录）→ legacy；超出本局实际轮次的直接丢弃
  for (var e3 = 0; e3 < ex.length; e3++) {
    var or = ex[e3];
    if (!or || exUsed[e3] === 1) continue;
    var orR = parseInt(or.round, 10);
    if (capRound >= 0 && !isNaN(orR) && orR > capRound) continue;
    var ohNum = seatNumOfHolder(or);
    var ohTxt = ohNum ? (ohNum + '号') : (numLabelOf(or.holderName) || '待指定');
    out.legacy.push({ kind: 'sword', text: '剑 ' + ohTxt,
      tip: '王者之剑：' + (or.holderName || ohTxt) + '（回合未记录）' });
  }
  // ③ 反转：抽过牌就有事件（无变化也要可见）
  // v254-本地：同一次抽牌反转会涉及两个兰斯洛特座位，必须合并成一条 chip，避免看起来像「做了两次操作」
  var fi = lancelotFlipInfo(rec);
  for (var rk in fi.byRound) {
    var arr = fi.byRound[rk];
    var rno = parseInt(rk, 10) + 1;
    var hasChanged = false, changedNums = [];
    for (var x = 0; x < arr.length; x++) {
      var it = arr[x];
      if (!it || !it.changed) continue;
      hasChanged = true;
      if (it.num > 0) changedNums.push(it.num + '号');
    }
    if (hasChanged) {
      var who = changedNums.join('\u2194');    // 例「4号↔5号」，两座位互换合并展示
      pushAt(rk, { kind: 'flip',
        text: who ? ('反转 ' + who) : '反转（阵营互换）',
        tip: who ? ('第' + rno + '轮任务结束后抽牌：' + changedNums.join('·') + ' 阵营互换（兰斯洛特反转）')
                : ('第' + rno + '轮任务结束后抽牌：阵营互换（座位未记录）') });
    } else {
      pushAt(rk, { kind: 'flip', flat: true, text: '未反转',
        tip: '第' + rno + '轮任务结束后抽牌：未反转（无变化）' });
    }
  }
  /* v261：旧局反转与新局同口径——只出一条「反转 A号↔B号 / 反转 无变化」，
     不再带「（最终状态）（最终）」这类尾巴，也不再挂纠错入口 */
  var _flipSeats = [];
  for (var lg = 0; lg < fi.legacy.length; lg++) {
    var _fn = parseInt(fi.legacy[lg].num, 10);
    if (_fn > 0) _flipSeats.push(_fn);
  }
  /* 旧记录缺逐轮字段时，用 lancelotFlips 的最终状态兜底 */
  var _fiHasRound = false;
  for (var _frk in fi.byRound) { if (fi.byRound[_frk] && fi.byRound[_frk].length) { _fiHasRound = true; break; } }
  var _lfObj = rec.lancelotFlips || null;
  var _lfKeyCnt = 0;
  if (!_flipSeats.length && !_fiHasRound && _lfObj) {
    for (var _lk in _lfObj) {
      if (!/^\d+$/.test(String(_lk))) continue;
      _lfKeyCnt++;
      if (_lfObj[_lk]) _flipSeats.push(parseInt(_lk, 10) + 1);
    }
  }
  /* v262：旧记录没有逐轮抽牌字段时，按兰斯洛特规则推断抽牌回合
     （第2轮任务结束起、每轮一次、直到倒数第2轮结束），把反转 chip 归回对应任务卡内，
     使其位置与形态和 12-07 对局（s|81）的逐轮反转完全一致；仍不伪造具体轮次的翻转结果。 */
  var _guessRounds = [];
  if (fi.enabled && !_fiHasRound) {
    var _doneCnt = 0;
    for (var _mi2 = 0; _mi2 < ms.length; _mi2++) {
      var _mm2 = ms[_mi2];
      if (_mm2 && (_mm2.result || (_mm2.launchAttempts && _mm2.launchAttempts.length))) _doneCnt = _mi2 + 1;
    }
    for (var _gi = 1; _gi <= _doneCnt - 2; _gi++) _guessRounds.push(_gi);
  }
  if (fi.enabled && !_fiHasRound) {
    var _lfc = parseInt(rec.lancelotFlipCount, 10) || 0;
    var _lfcNote = _lfc ? ('，全场共反转 ' + _lfc + ' 次') : '';
    var _guessNote = _guessRounds.length ? '；旧记录未保存逐轮抽牌结果，按兰斯洛特规则归到本轮' : '';
    if (_flipSeats.length) {
      _flipSeats.sort(function (a, b) { return a - b; });
      var _pairTxt = [], _ps = 0;
      while (_ps < _flipSeats.length) {
        if (_ps + 1 < _flipSeats.length) {
          _pairTxt.push(_flipSeats[_ps] + '号\u2194' + _flipSeats[_ps + 1] + '号');
          _ps += 2;
        } else {
          _pairTxt.push(_flipSeats[_ps] + '号');
          _ps += 1;
        }
      }
      var _flipTxt = '反转 ' + _pairTxt.join('、');
      var _flipTip = '兰斯洛特反转：' + _flipSeats.join('·') + ' 号阵营互换' + _lfcNote + _guessNote;
      if (_guessRounds.length) {
        pushAt(_guessRounds[_guessRounds.length - 1], { kind: 'flip', text: _flipTxt, tip: _flipTip });
      } else {
        out.legacy.push({ kind: 'flip', text: _flipTxt, tip: _flipTip });
      }
    } else if (_lfKeyCnt || (fi.legacy && fi.legacy.length)) {
      if (_guessRounds.length) {
        for (var _gi2 = 0; _gi2 < _guessRounds.length; _gi2++) {
          pushAt(_guessRounds[_gi2], { kind: 'flip', flat: true, text: '未反转',
            tip: '第' + (_guessRounds[_gi2] + 1) + '轮任务结束后抽牌：未反转（无变化）' + _lfcNote + _guessNote });
        }
      } else {
        out.legacy.push({ kind: 'flip', flat: true, text: '未反转',
          tip: '该局启用兰斯洛特：对局结束时未发生阵营反转' + _lfcNote });
      }
    } else {
      /* v267：旧记录没有任何抽牌数据时，不再逐轮重复「反转 未记录」，只保留一条整体说明 */
      out.legacy.push({ kind: 'flip', soft: true, text: '反转 未记录',
        tip: '该局启用兰斯洛特：旧版记录未保存抽牌与反转数据，无法还原是否发生过反转' });
    }
  }
  return out;
}

/* v295：兰斯洛特「反转（阵营互换）」卡面图标——历史详情、历史对局截图与应用内生成截图共用。
   图源为游戏内反转录入弹窗已经在用的 images/兰斯洛特转移.png（内缩圆裁 96px），base64 内联，
   保证截图走 DOM→canvas 时不依赖外部图片加载；只呈现图形，不出现任何身份角色名。 */
var SV_FLIP_ICO = 'data:image/png;base64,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';
function flipIcoHTML(soft) {
  return '<span style="display:inline-block;width:22px;height:22px;border-radius:50%;overflow:hidden;'
    + 'vertical-align:-6px;margin-right:5px;box-shadow:0 0 0 1.5px rgba(201,168,76,0.62)'
    + (soft ? ';opacity:0.45' : '') + '">'
    + '<img src="' + SV_FLIP_ICO + '" alt="" style="width:100%;height:100%;display:block">'
    + '</span>';
}

// v254-本地：回合事件 chip 的统一 HTML（湖中女神 / 王者之剑 / 挡刀共用）
function evChipHTML(ck, hKey) {
  if (!ck) return '';
  var cls = 'hci-flip-chip'
    + (ck.kind === 'lady' ? ' hci-ev-lady' : (ck.kind === 'sword' ? ' hci-ev-sword' : ' hci-ev-flip'))
    + (ck.flat ? ' hci-ev-flat' : '')
    + (ck.soft ? ' hci-ev-soft' : '');
  var fixAttr = '';
  if (ck.fix) {
    // 内联样式保底（不依赖 style.css 是否被浏览器缓存）
    cls += ' hci-ev-fixable';
    fixAttr = ' style="cursor:pointer"'
      + ' onclick="fixEventChipRound(\'' + hKey + '\',\'' + ck.fix.kind + '\',' + ck.fix.arg + ')"';
  }
  // v295：反转 chip 前置卡面圆形图标（未记录的旧局灰化），湖女 / 剑保持原样
  var _ico = (ck.kind === 'flip') ? flipIcoHTML(!!ck.soft) : '';
  return '<span class="' + cls + '" title="' + escAttr(ck.tip + (ck.fix ? '（点击可修正归属回合）' : '')) + '"' + fixAttr + '>' + _ico + escAttr(ck.text) + '</span>';
}

// v234：失败描述 + 归属括号，例「失败 ×1（1号 名字）」；无归属记录时只返回「失败 ×1」
function missionFailLabelWithVoters(m, rec) {
  var base = missionFailLabel(m, rec);
  var arr = failVotersArray(m);
  if (!arr.length) return base;
  return base + '（' + escAttr(arr.join('、')) + '）';
}

// v234：是否进入刺杀环节（已选定刺杀目标）；梅林被刺率与刺客命中率统一以此为分母
function hasAssassinStage(rec) {
  if (!rec) return false;
  var t = rec.assassinTarget;
  return t !== null && t !== undefined && t !== '';
}

/* ==================== v192：失败票归属者（谁打的失败） ==================== */
// 取出该轮已录入的失败票归属者（「N号 名字」字符串数组）；旧记录/未录入返回空数组
function failVotersArray(m) {
  if (!m || !m.failVoters || !m.failVoters.length) return [];
  var out = [];
  for (var i = 0; i < m.failVoters.length; i++) {
    var s = m.failVoters[i];
    if (s === null || s === undefined) continue;
    // 记录态存「N号 名字」字符串；对局态（state.missions）存玩家索引，统一转成「N号 名字」
    if (typeof s === 'number') s = playerLabel(s);
    s = String(s).trim();
    if (s) out.push(s);
  }
  return out;
}

// 对局列表逐轮任务筹码条（按轮次顺序，成功轮只写「成功」，不标失败数）
function failVotersText(m) {
  var arr = failVotersArray(m);
  return arr.length ? arr.join('、') : '—';
}

// v194：失败票名单内联 HTML（历史详情共用），未录入显示「—」
// v195：若该轮已存有队外玩家的旧数据，保留展示并标注「（非队内）」，不改动原数据
function failVotersInnerHTML(m) {
  var arr = failVotersArray(m);
  if (!arr.length) return '<span style="color:var(--text-dim)">—</span>';
  var teamLabels = (m && m.team && m.team.length) ? m.team : null;
  var teamIdx = (typeof missionExecutedTeamIdx === 'function') ? missionExecutedTeamIdx(m) : [];
  return arr.map(function(fv) {
    var nm = /^(\d+)\s*号/.exec(String(fv));
    var outside = false;
    if (nm) {
      var num = parseInt(nm[1], 10) - 1;
      if (teamIdx.length) {
        /* v269：对局态 team 是数字索引数组，直接按索引判定，避免误标「（非队内）」 */
        outside = teamIdx.indexOf(num) < 0;
      } else if (teamLabels) {
        outside = true;
        for (var ti = 0; ti < teamLabels.length; ti++) {
          var tl = String(teamLabels[ti] == null ? '' : teamLabels[ti]).trim();
          var tn = /^(\d+)\s*号/.exec(tl);
          if ((tn && (parseInt(tn[1], 10) - 1) === num) || tl === String(fv)) { outside = false; break; }
        }
      }
    }
    var tag = (nm && outside)
      ? '<span style="color:var(--orange);font-size:11px">（非队内）</span>' : '';
    return '<span style="color:var(--red-bright);font-weight:600">' + escAttr(fv) + '</span>' + tag;
  }).join('、');
}

// 对局列表逐轮任务筹码条（按轮次顺序，成功轮只写「成功」，不标失败数）
function missionChipsHTML(rec) {
  if (!rec || !rec.missions || !rec.missions.length) return '';
  var parts = [];
  // v282：牌面只渲染本局实际进入的轮次，避免脏数据（空队残留结果）多出一张成功牌
  var _cCap = recEnteredRoundLimit(rec);
  var _cLast = (_cCap >= 0) ? Math.min(_cCap, rec.missions.length - 1) : (rec.missions.length - 1);
  for (var i = 0; i <= _cLast; i++) {
    var m = rec.missions[i];
    if (!m || !m.result) continue;
    var cls, txt;
    if (missionFinalSuccess(m, rec)) {
      cls = 'ok';
      txt = '成功';
    } else {
      cls = (failTicketText(m) === '票数未记录') ? 'na' : 'fail';
      txt = missionFailLabel(m, rec);
    }
    /* v247：文字胶囊改为「卡牌 + 颜色」——绿牌=成功、红牌=失败、米黄空牌=票数未记录。
       牌面不再渲染任何文字或 ✓/✕ 字符，文字只放在 title / aria-label 里保留可读性。 */
    var _label = '第' + (i + 1) + '轮 · ' + txt;
    parts.push('<span class="ms-chip ' + cls + '" role="img" tabindex="0"'
      + ' title="' + escAttr(_label) + '" aria-label="' + escAttr(_label) + '"></span>');
  }
  if (!parts.length) return '';
  return '<div class="ms-chips">' + parts.join('') + '</div>';
}

/* ==================== v187：参赛记录钻取（统计概览格 / 今日胜率卡 / 身份条目） ==================== */
// 单条参赛记录行：点击进入该局详细参赛记录
function recItemHTML(idx, rec, badgeText, badgeCls, extraMeta) {
  var dateStr = rec ? ((rec.date || '--') + (rec.startTime ? ' ' + rec.startTime.slice(11, 16) : '')) : '--';
  var meta = rec ? ((rec.playerCount || '?') + '人') : '该局数据缺失';
  if (rec && rec.winner) meta += ' · ' + (rec.winner === 'good' ? '好人方胜' : '反方胜');
  if (extraMeta) meta += ' · ' + extraMeta;
  // v196：以唯一标识定位
  var _rKey = recKeyOf(rec) || String(idx | 0);
  var h = '<div class="rec-item" role="button" tabindex="0" onclick="openHistoryModal(\'' + _rKey + '\')">';
  h += '<div class="rec-item-main"><span class="rec-item-date">' + escAttr(dateStr) + '</span>';
  h += '<span class="rec-item-meta">' + escAttr(meta) + '</span></div>';
  h += '<span class="rec-item-badge ' + (badgeCls || '') + '">' + escAttr(badgeText || '') + '</span>';
  h += '<span class="rec-item-arrow">&#8250;</span>';
  h += missionChipsHTML(rec);
  h += '</div>';
  return h;
}

function openRecordListModal(cfg) {
  cfg = cfg || {};
  var rows = cfg.rows || [];
  var h = '<h2 style="margin-bottom:6px">' + escAttr(cfg.title || '参赛记录') + '</h2>';
  if (cfg.sub) h += '<div class="rec-list-sub">' + escAttr(cfg.sub) + '</div>';
  if (cfg.summary) h += '<div class="rec-list-summary">' + cfg.summary + '</div>';
  if (!rows.length) {
    h += '<div class="rec-list-empty">' + escAttr(cfg.empty || '暂无参赛记录') + '</div>';
  } else {
    h += '<div class="rec-list">' + rows.join('') + '</div>';
  }
  h += '<div class="modal-actions"><button class="btn primary" onclick="closeModal()">关闭</button></div>';
  showModal(h);
  // v226：参赛记录弹窗改为弹性列布局，列表占满剩余高度，行高不被压缩
  var _recModal = document.getElementById('temp-modal');
  if (_recModal) _recModal.classList.add('rec-modal');
}

// 统计页「战绩概览」每个格子：0=总对局 1=好人胜场 2=反方胜场 3=梅林被刺
function openStatCellRecords(n) {
  n = parseInt(n, 10) || 0;
  var history = loadNormalizedHistory() || [];
  var merlinSet = {};
  var killed = state._merlinKilledIdxs || [];
  for (var mk = 0; mk < killed.length; mk++) merlinSet[killed[mk]] = true;   // v196：元素为记录唯一标识

  var titles = ['全部对局参赛记录', '好人方胜 · 参赛记录', '反方胜 · 参赛记录', '梅林被刺 · 参赛记录'];
  var empties = ['暂无对局记录', '暂无好人方胜的对局', '暂无反方胜的对局', '暂无梅林被刺的对局'];
  var rows = [];
  var goodCnt = 0, evilCnt = 0;
  for (var i = history.length - 1; i >= 0; i--) {
    var rec = history[i];
    if (!rec) continue;
    var keep = true;
    if (n === 1) keep = rec.winner === 'good';
    else if (n === 2) keep = rec.winner === 'evil';
    else if (n === 3) keep = !!merlinSet[recKeyOf(rec)] || !!merlinSet[i];
    if (!keep) continue;
    if (rec.winner === 'good') goodCnt++;
    else if (rec.winner === 'evil') evilCnt++;
    rows.push(recItemHTML(i, rec, rec.winner === 'good' ? '好人胜' : (rec.winner === 'evil' ? '反方胜' : '--'),
      rec.winner === 'good' ? 'good' : 'evil', n === 3 ? '梅林被刺' : ''));
  }
  openRecordListModal({
    title: titles[n] || '参赛记录',
    sub: '点击任意一局查看该局详细参赛记录',
    summary: '共 ' + rows.length + ' 局' + (rows.length ? '（好人胜 ' + goodCnt + ' / 反方胜 ' + evilCnt + '）' : ''),
    empty: empties[n] || '暂无参赛记录',
    rows: rows
  });
}

// 今日胜率卡片条目：进入该玩家今日参赛记录列表
function openTodayPlayerRecords(rank) {
  var lb = state._todayLb || [];
  var p = lb[parseInt(rank, 10)];
  if (!p) {
    openRecordListModal({ title: '今日参赛记录', empty: '今日暂无参赛记录', rows: [] });
    return;
  }
  var history = loadNormalizedHistory() || [];
  var todayDates = state._todayDates || {};
  var rows = [];
  var wins = 0, total = 0;
  for (var i = history.length - 1; i >= 0; i--) {
    var rec = history[i];
    if (!rec || !todayDates[rec.date]) continue;
    var hit = false, isWin = false, roleText = '';
    for (var j = 0; j < rec.identities.length; j++) {
      var id = rec.identities[j];
      if (id.name !== p.name) continue;
      hit = true;
      var ff = getFinalFaction(id.role, rec.lancelotFlips && rec.lancelotFlips[id.index != null ? id.index : j]);
      if (id.role === '混子' && rec.huntFollow != null) ff = resolveHuntFaction(rec, rec.huntFollow);
      isWin = rec.winner === ff;
      roleText = id.role || '';
      break;
    }
    if (!hit) continue;
    total++;
    if (isWin) wins++;
    rows.push(recItemHTML(i, rec, isWin ? '胜' : '负', isWin ? 'good' : 'evil', roleText));
  }
  var rate = total > 0 ? Math.round(wins / total * 100) : 0;
  openRecordListModal({
    title: p.name + ' · 今日参赛记录',
    sub: '点击任意一局查看该局详细参赛记录',
    summary: '今日 ' + total + ' 场 · ' + wins + ' 胜 ' + (total - wins) + ' 负 · 胜率 ' + rate + '%',
    empty: '今日暂无参赛记录',
    rows: rows
  });
}

/* ==================== GAME DETAIL & EDIT ==================== */
function showGameDetail(ref) {
  var history = loadHistory();
  var idx = resolveHistoryIdx(ref, history);
  if (idx < 0) { toast('\u672a\u627e\u5230\u8be5\u6761\u8bb0\u5f55\uff08\u53ef\u80fd\u5df2\u88ab\u5220\u9664\uff09', 'warn'); return; }
  var rec = normalizeRecord(history[idx]);
  if (!rec) return;

  var h = '<h2>对局详情</h2>';
  h += '<p><strong>日期：</strong>' + rec.date + ' | <strong>人数：</strong>' + rec.playerCount + '人 | <strong>胜方：</strong>' + (rec.winner === 'good' ? '好人方' : '反方') + '</p>';
  if (rec.startTime) {
    h += '<p><strong>开始时间：</strong>' + rec.startTime + ' | <strong>结束时间：</strong>' + (rec.endTime || '--') + '</p>';
  }
  if (rec.assassinFromMission && rec.assassinTarget) {
    // 游戏内拍刀 - 仅在顶部简要显示
    h += '<p><strong>反方拍刀：</strong>';
    if (rec.assassinAfterRound !== null && rec.assassinAfterRound !== undefined) {
      h += '第' + (rec.assassinAfterRound + 1) + '轮任务后 | ';
    }
    h += '<strong>目标：</strong>' + rec.assassinTarget + ' | <strong>结果：</strong>' + (rec.assassinSuccess ? '<span style="color:#ff9999">命中梅林，反方胜</span>' : '<span style="color:#99ff99">未命中，好人方胜</span>') + '</p>';
  }
  if (rec.activeRoles) {
    h += '<p><strong>使用角色：</strong>' + rec.activeRoles.join('、') + '</p>';
  }

  h += '<h3 style="margin-top:10px">身份分配</h3>';
  // Sort by faction (good first, then evil), then by index within each faction
  var sortedIds = rec.identities.slice().map(function(id) {
    var final = getFinalFaction(id.role, rec.lancelotFlips && rec.lancelotFlips[id.index]);
    // 混子跟随信息
    if (id.role === '混子' && rec.huntFollow != null) {
      final = resolveHuntFaction(rec, rec.huntFollow);
    }
    return { id: id, faction: final };
  });
  sortedIds.sort(function(a, b) {
    if (a.faction === b.faction) return a.id.index - b.id.index;
    return a.faction === 'good' ? -1 : 1;
  });
  for (var i = 0; i < sortedIds.length; i++) {
    var id = sortedIds[i].id;
    var final = sortedIds[i].faction;
    var evilStyle = '';
    var factionBadge = '';
    if (final === 'evil') {
      evilStyle = ' style="background:rgba(255,80,80,0.08);padding:2px 8px;border-radius:4px;margin-bottom:2px"';
      factionBadge = ' <span style="display:inline-block;padding:0 8px;background:rgba(255,80,80,0.15);border:1px solid rgba(255,80,80,0.4);border-radius:10px;color:#ff6b6b;font-size:11px;font-weight:700">反方</span>';
    } else if (final === 'neutral') {
      factionBadge = ' <span style="display:inline-block;padding:0 8px;background:rgba(201,168,76,0.15);border:1px solid rgba(201,168,76,0.4);border-radius:10px;color:#c9a84c;font-size:11px;font-weight:700">中立</span>';
    }
    var flipNote = '';
    if (rec.lancelotFlips && rec.lancelotFlips[id.index]) {
      flipNote = ' <span style="color:var(--orange);font-size:11px">[反转→' + (final === 'good' ? '好人方' : '反方') + ']</span>';
    }
    // 混子跟随信息
    var huntNote = '';
    if (id.role === '混子' && rec.huntFollow != null && rec.huntFollow >= 0 && rec.huntFollow < rec.playerCount) {
      var followedName = rec.identities.find(function(x) { return x.index === rec.huntFollow; });
      huntNote = ' <span style="color:var(--gold-light);font-size:11px">→ 混' + (rec.huntFollow + 1) + '号' + (followedName ? followedName.name : '') + '</span>';
    }
    h += '<div' + evilStyle + '>' + (id.index + 1) + '号 ' + id.name + '：' + id.role + factionBadge + flipNote + huntNote + '</div>';
  }

  h += '<h3 style="margin-top:10px">任务记录</h3>';
  // Build index-to-name mapping and faction lookup
  var nameByIndex = {};
  var nameToFaction = {};
  for (var ii = 0; ii < rec.identities.length; ii++) {
    var idt = rec.identities[ii];
    nameByIndex[idt.index] = idt.name;
    nameByIndex[(idt.index + 1) + '号 ' + idt.name] = idt.name;
    var faction = getFinalFaction(idt.role, rec.lancelotFlips && rec.lancelotFlips[idt.index]);
    if (idt.role === '混子' && rec.huntFollow != null) {
      faction = resolveHuntFaction(rec, rec.huntFollow);
    }
    nameToFaction[idt.name] = faction;
    nameToFaction[(idt.index + 1) + '号 ' + idt.name] = faction;
    nameToFaction['玩家' + (idt.index + 1)] = faction;
  }
  var evilSpan = function(n) {
    if (nameToFaction[n] === 'evil') return '<span style="color:#66aaff;font-weight:700">' + n + '</span>';
    return n;
  };
  var namesToHtml = function(arr) { return arr.map(evilSpan).join(' / '); };
  var isGameAssassin = rec.assassinFromMission === true && rec.assassinTarget;
  var isEndGameAssassin = !rec.assassinFromMission && rec.assassinTarget;
  var assassinCutoff = isGameAssassin ? rec.assassinAfterRound : null;
  for (var i = 0; i < rec.missions.length; i++) {
  // 反方拍刀后的剩余轮次提示
    if (isGameAssassin && assassinCutoff !== null && i > assassinCutoff) break;
    // 反方拍刀：在拍刀轮次显示拍刀事件
    if (isGameAssassin && i === assassinCutoff) {
      h += '<div style="margin-bottom:4px;padding:8px 12px;background:rgba(255,153,153,0.08);border:1px solid rgba(255,153,153,0.25);border-radius:var(--radius-sm)"><span style="font-weight:700">第' + (i + 1) + '轮：</span><span style="color:#ff9999;font-weight:700">反方拍刀</span> — 游戏在此轮终止</div>';
      continue;
    }
    var m = rec.missions[i];
      // 游戏已结束，本轮未实际执行（result 为 null 且无组队尝试）→ 静默跳过
      if (!m.result && (m.launchAttempts ? m.launchAttempts.length === 0 : true)) {
        continue;
      }
      // Show launch attempts (including failures) before the final mission result
      if (m.launchAttempts && m.launchAttempts.length > 0) {
        for (var la = 0; la < m.launchAttempts.length; la++) {
          var att = m.launchAttempts[la];
          var approveCount = 0, rejectCount = 0;
          for (var vk in att.votes) {
            if (att.votes[vk] === 'approve') approveCount++;
            else rejectCount++;
          }
          var isLastAttempt = (la === m.launchAttempts.length - 1);
          /* v271：组队标签的任务结论按「用剑之后」的最终结果 */
          var isSucceeded = isLastAttempt && missionFinalSuccess(m, rec);
          var isFailed = isLastAttempt && !!m.result && !missionFinalSuccess(m, rec);
          // v232：以投票是否通过（赞成 > 反对）判定「成功的那一次组队」，加突出底色
          var votePassed = (approveCount > rejectCount);
          var label = votePassed
            ? ('组队成功' + (isSucceeded ? '，任务执行成功' : (isFailed ? '，任务执行' + missionFailLabel(m, rec) : '')))
            : '组队未通过';
          var bg = votePassed ? 'rgba(74,201,74,0.22)' : 'rgba(255,153,153,0.06)';
          var borderColor = votePassed ? 'rgba(74,201,74,0.7)' : 'rgba(255,153,153,0.25)';
          var labelColor = votePassed ? 'var(--green-bright)' : 'var(--red-bright)';
          var extraStyle = votePassed ? 'box-shadow:inset 3px 0 0 rgba(116,255,116,.85);' : '';
          h += '<div style="margin-bottom:3px;padding:6px 10px;background:' + bg + ';border:1px solid ' + borderColor + ';' + extraStyle + 'border-radius:var(--radius-sm);font-size:14px">';
          h += '<span style="font-weight:700">第' + (i + 1) + '轮</span> ';
          h += '<span style="font-weight:700;color:' + labelColor + '">' + label + '</span> ';
          h += '| 队长 ' + evilSpan(nameByIndex[att.leader] || att.leader) + ' | 队伍 ' + att.team.map(function(idx) { return evilSpan(nameByIndex[idx] || idx); }).join('、');
          // Per-player vote details
          var approveNames = [], rejectNames = [];
          for (var vk in att.votes) {
            var vidx = resolvePlayerIdx(vk, rec.identities);
            var vn = null;
            if (vidx >= 0) vn = nameByIndex[rec.identities[vidx].index] || nameByIndex[vidx];
            if (!vn) vn = (vidx >= 0) ? ('玩家' + (vidx + 1)) : ('' + vk);
            if (att.votes[vk] === 'approve') approveNames.push(vn);
            else rejectNames.push(vn);
          }
          if (approveNames.length || rejectNames.length) {
            var totalVotes = approveNames.length + rejectNames.length;
            var allApprove = (rejectNames.length === 0);
            h += '<div class="vote-seq">';
            if (allApprove) {
              h += voteSeqRow('approve', '全员赞成(' + totalVotes + '人)', [], '', { empty: '' });
            } else {
              h += voteSeqRow('approve', '赞成(' + approveNames.length + '人)', approveNames.map(evilSpan), '', { raw: true, sep: ' / ', empty: '无' });
              h += voteSeqRow('reject', '反对(' + rejectNames.length + '人)', rejectNames.map(evilSpan), '', { raw: true, sep: ' / ', empty: '无' });
            }
            h += '</div>';
          }
          h += '</div>';
        }
      } else {
        // Legacy data: no launchAttempts, render from mission data with same style
        var lf = m.launchFailures || 0;
        var isSuccess = missionFinalSuccess(m, rec);   // v271：用剑后的最终结果
        // Precompute legacy vote details (shared by failures and result)
        var lgc = 0, lbc = 0;
        var lgn = [], lbn = [];
        if (m.votes) {
          for (var lvk in m.votes) {
            if (m.votes[lvk] === 'approve') lgc++; else lbc++;
          }
          for (var lvk in m.votes) {
            var lidx = resolvePlayerIdx(lvk, rec.identities);
            var ln = null;
            if (lidx >= 0) ln = nameByIndex[rec.identities[lidx].index] || nameByIndex[lidx];
            if (!ln) ln = (lidx >= 0) ? ('玩家' + (lidx + 1)) : ('' + lvk);
            if (m.votes[lvk] === 'approve') lgn.push(ln); else lbn.push(ln);
          }
        }
        for (var f = 0; f < lf; f++) {
          h += '<div style="margin-bottom:3px;padding:6px 10px;background:rgba(255,153,153,0.06);border:1px solid rgba(255,153,153,0.25);border-radius:var(--radius-sm);font-size:14px">';
        h += '<span style="font-weight:700">第' + (i + 1) + '轮</span> ';
          h += '<span style="font-weight:700;color:var(--red-bright)">组队未通过</span>';
        h += ' | 队长 ' + evilSpan(nameByIndex[m.leader] || m.leader) + ' | 队伍 ' + m.team.map(function(idx) { return evilSpan(nameByIndex[idx] || idx); }).join('、');
          if (m.votes && (lgc + lbc > 0)) {
            var ltotal = lgc + lbc;
            var lall = (lbc === 0);
            h += '<div class="vote-seq">';
            if (lall) {
              h += voteSeqRow('approve', '全员赞成(' + ltotal + '人)', [], '', { empty: '' });
            } else {
              h += voteSeqRow('approve', '赞成(' + lgc + '人)', lgn.map(evilSpan), '', { raw: true, sep: ' / ', empty: '无' });
              h += voteSeqRow('reject', '反对(' + lbc + '人)', lbn.map(evilSpan), '', { raw: true, sep: ' / ', empty: '无' });
            }
            h += '</div>';
          }
          h += '</div>';
        }
        // v232：legacy 记录里执行任务的这次组队即「成功的那一次组队」，加突出底色
        var bg2 = 'rgba(74,201,74,0.22)';
        var border2 = 'rgba(74,201,74,0.7)';
        var color2 = isSuccess ? 'var(--green-bright)' : 'var(--red-bright)';
        h += '<div style="margin-bottom:3px;padding:6px 10px;background:' + bg2 + ';border:1px solid ' + border2 + ';box-shadow:inset 3px 0 0 rgba(116,255,116,.85);border-radius:var(--radius-sm);font-size:14px">';
        h += '<span style="font-weight:700">第' + (i + 1) + '轮</span> ';
        h += '<span style="font-weight:700;color:' + color2 + '">' + (missionFinalSuccess(m, rec) ? '组队成功，任务执行成功' : '组队成功，任务执行' + missionFailLabel(m, rec)) + '</span>';
        h += ' | 队长 ' + evilSpan(nameByIndex[m.leader] || m.leader) + ' | 队伍 ' + m.team.map(function(idx) { return evilSpan(nameByIndex[idx] || idx); }).join('、');
        // Vote details for legacy data
        if (m.votes && (lgc + lbc > 0)) {
          h += ' | 投票 ' + lgc + ':' + lbc;
          var ltotal = lgc + lbc;
          var lall = (lbc === 0);
          h += '<div class="vote-seq">';
          if (lall) {
            h += voteSeqRow('approve', '全员赞成(' + ltotal + '人)', [], '', { empty: '' });
          } else {
            h += voteSeqRow('approve', '赞成(' + lgc + '人)', lgn.map(evilSpan), '', { raw: true, sep: ' / ', empty: '无' });
            h += voteSeqRow('reject', '反对(' + lbc + '人)', lbn.map(evilSpan), '', { raw: true, sep: ' / ', empty: '无' });
          }
          h += '</div>';
          }
        h += '</div>';
      }
  }
  // 反方拍刀后的剩余轮次提示
  if (isGameAssassin && assassinCutoff !== null && assassinCutoff + 1 < rec.missions.length) {
    h += '<div style="color:var(--text-dim);font-size:14px;margin-top:4px">（后续' + (rec.missions.length - assassinCutoff - 1) + '轮未进行，游戏在反方拍刀后终止）</div>';
  }

        // 旧格式兼容
  if (isEndGameAssassin) {
    h += '<h3 style="margin-top:10px">刺杀环节</h3>';
    h += '<div style="padding:10px 14px;background:rgba(255,153,153,0.08);border:1px solid rgba(255,153,153,0.25);border-radius:var(--radius-sm)">';
    h += '<strong>目标：</strong>' + rec.assassinTarget + ' | ';
    if (rec.assassinAfterRound !== null && rec.assassinAfterRound !== undefined) {
      h += '<strong>时机：</strong>第' + (rec.assassinAfterRound + 1) + '轮任务后 | ';
    }
    h += '<strong>结果：</strong>' + (rec.assassinSuccess ? '<span style="color:#ff9999">命中梅林，反方胜</span>' : '<span style="color:#99ff99">未命中，好人方胜</span>');
    h += '</div>';
  }

  if (rec.ladyCheckHistory && rec.ladyCheckHistory.length > 0) {
    h += '<h3 style="margin-top:10px">湖中女神验人</h3>';
    for (var li = 0; li < rec.ladyCheckHistory.length; li++) {
      var lh = rec.ladyCheckHistory[li];
      h += '<div style="margin-bottom:3px;font-size:13px">';
      h += '<strong>第' + (li + 1) + '任女神：</strong>' + lh.holderName + ' → 验 ' + lh.targetName;
      var ladyResultLabel = lh.result === 'good' ? '好人' : (lh.result === 'evil' ? '反方' : (lh.result === 'skip' ? '不报' : (lh.result || '?')));
      var ladyResultColor = lh.result === 'good' ? 'var(--blue-light)' : (lh.result === 'evil' ? 'var(--red-bright)' : 'var(--text-dim)');
      h += ' <span style="font-weight:700;color:' + ladyResultColor + '">女神说' + ladyResultLabel + '</span>';
      h += ' <span style="font-size:11px;color:var(--text-dim)">（女神说的不一定准）</span>';
      h += '</div>';
    }
  }

  if (rec.excaliburHistory && rec.excaliburHistory.length > 0) {
    h += '<h3 style="margin-top:10px">倾向值变化</h3>';
    for (var ei = 0; ei < rec.excaliburHistory.length; ei++) {
      var ex = rec.excaliburHistory[ei];
      h += '<div style="margin-bottom:5px;padding:6px 10px;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.18);border-radius:var(--radius-sm);font-size:13px">';
      h += '<strong>第' + (ex.round + 1) + '轮：</strong>';
      h += '持剑者 ' + (ex.holderName || (ex.holder !== undefined ? (ex.holder + 1) + '号' : '未指定'));
      if (ex.used === false) {
        h += '，<span style="color:var(--text-dim)">未使用</span>';
      } else if (ex.used === true) {
        h += '，对 ' + (ex.targetName || (ex.target !== undefined && ex.target !== null ? (ex.target + 1) + '号' : '未记录目标')) + ' 使用';
        h += '，反馈：<span style="font-weight:700;color:var(--gold-light)">' + excaliburDirectionLabel(ex.claimedDirection) + '</span>';
        if (ex.feedbackRound !== null && ex.feedbackRound !== undefined) h += '（第' + (ex.feedbackRound + 1) + '轮发言记录）';
      } else {
        h += '，<span style="color:var(--orange)">待确认是否使用</span>';
      }
      if (ex.note) h += '<div style="font-size:12px;color:var(--text-dim);margin-top:3px">备注：' + ex.note + '</div>';
      h += '</div>';
    }
  }

  if (rec.roundTendencies && rec.roundTendencies.length > 0) {
    h += '<h3 style="margin-top:10px">倾向值变化</h3>';
    h += '<table style="font-size:11px;width:100%;border-collapse:collapse"><tr style="border-bottom:1px solid var(--border)"><th style="padding:2px 4px;text-align:left;white-space:nowrap">玩家</th>';
    for (var r = 0; r < rec.roundTendencies.length; r++) {
      var entry = rec.roundTendencies[r];
      var label;
      if (entry && typeof entry.v === 'object') {
        // 新格式：{ v: snap, r: round, a: attempt }
        var roundNum = (entry.r || 0) + 1;
        if (entry.a > 0) {
          label = 'R' + roundNum + '(' + entry.a + ')';
        } else {
          label = 'R' + roundNum;
        }
      } else {
    // 同步更新记录中所有引用旧名的字段
        label = 'R' + (r + 1);
      }
      h += '<th style="padding:2px 4px;text-align:center;white-space:nowrap">' + label + '</th>';
    }
    h += '</tr>';
    for (var i = 0; i < rec.identities.length; i++) {
      var id = rec.identities[i];
      h += '<tr style="border-bottom:1px solid var(--border)"><td style="padding:2px 4px;font-weight:600;white-space:nowrap">' + (id.index + 1) + '号 ' + id.name + '</td>';
      for (var r = 0; r < rec.roundTendencies.length; r++) {
        var entry = rec.roundTendencies[r];
        var val;
        if (entry && typeof entry.v === 'object') {
          val = entry.v[id.index];
        } else {
          val = entry[id.index];
        }
        if (val !== undefined) {
          var color = val >= 50 ? 'var(--green-bright)' : 'var(--red-bright)';
          h += '<td style="padding:2px 4px;text-align:center;color:' + color + ';font-weight:700;white-space:nowrap">' + val + '</td>';
        } else {
          h += '<td style="padding:2px 4px;text-align:center;color:var(--text-dim)">-</td>';
        }
      }
      h += '</tr>';
    }
    h += '</table>';
  }

  h += '<div class="modal-actions">';
  // v196：编辑入口改为唯一标识定位
  var _dKey = recKeyOf(rec) || String(idx);
  h += '<button class="btn" onclick="showEditGameRecord(\'' + _dKey + '\')">编辑</button>';
  h += '<button class="btn" onclick="closeModal()">关闭</button>';
  h += '</div>';
  showModal(h);
}

function showEditGameRecord(ref) {
    // v196：按唯一标识在当前数组中删除，避免下标漂移删错记录
  closeModal();
  openHistoryEdit(ref);
}

function editToggleWinner(w) {
  state._editRec.winner = w;
  var gBtn = document.getElementById('edit-winner-good');
  var eBtn = document.getElementById('edit-winner-evil');
  if (gBtn) gBtn.className = 'winner-btn good' + (w === 'good' ? ' selected' : '');
  if (eBtn) eBtn.className = 'winner-btn evil' + (w === 'evil' ? ' selected' : '');
}

function editToggleAssassin(val) {
  state._editRec.assassinSuccess = val;
  var sBtn = document.getElementById('edit-assassin-success');
  var fBtn = document.getElementById('edit-assassin-fail');
  if (sBtn) sBtn.className = 'btn small' + (val ? ' selected' : '');
  if (fBtn) fBtn.className = 'btn small' + (!val ? ' selected' : '');
}

function saveEditGameRecord(idx) {
  var history = loadHistory();
  var rec = state._editRec;
  if (!rec) return;

  // Collect identities from form
  for (var i = 0; i < rec.identities.length; i++) {
    var sel = document.getElementById('edit-role-' + i);
    var nameSel = document.getElementById('edit-name-' + i);
    if (sel) rec.identities[i].role = sel.value;
    if (nameSel) rec.identities[i].name = nameSel.value;
  }

  // Apply global Lancelot flip
  rec.lancelotFlips = {};
  for (var i = 0; i < rec.identities.length; i++) {
    var role = rec.identities[i].role;
    if (role === '兰斯洛特(蓝)' || role === '兰斯洛特(红)') {
      rec.lancelotFlips[rec.identities[i].index] = rec._lancelotFlipped || false;
    }
  }
  delete rec._lancelotFlipped;

  // If winner was changed, recalculate assassinSuccess
  if (rec.assassinTarget) {
    if (rec.winner === 'evil') rec.assassinSuccess = true;
    else rec.assassinSuccess = false;
  }

  history[idx] = toRecordV2(rec);
  saveHistory(history);
  closeModal();
  toast('已清除所有统计');
  renderStats();
}

/* ===== 历史对局改玩家名 ===== */
function startRenameHistoryPlayer(origIdx, playerIdx) {
  var selector = '.hci-name-edit[onclick="event.stopPropagation();startRenameHistoryPlayer(' + origIdx + ',' + playerIdx + ')"]';
  var editBtn = document.querySelector(selector);
  if (!editBtn) {
    // 备选：用 role-item 内找 name span
    var items = document.querySelectorAll('.hci-role-item');
    for (var k = 0; k < items.length; k++) {
      var btn = items[k].querySelector('.hci-name-edit');
      if (btn && btn.getAttribute('onclick') && btn.getAttribute('onclick').indexOf('startRenameHistoryPlayer(' + origIdx + ',' + playerIdx + ')') !== -1) {
        editBtn = btn;
        break;
      }
    }
  }
  if (!editBtn) return;
  var roleItem = editBtn.parentElement;
  var nameSpan = roleItem.querySelector('.hci-name');
  if (!nameSpan) return;
  var oldName = nameSpan.textContent;
  var input = document.createElement('input');
  input.type = 'text';
  input.value = oldName;
  input.className = 'hci-name-input';
  input.onblur = function() { finishRenameHistoryPlayer(origIdx, playerIdx, input.value, oldName); };
  input.onkeydown = function(e) {
    if (e.key === 'Enter') { e.preventDefault(); finishRenameHistoryPlayer(origIdx, playerIdx, input.value, oldName); }
    if (e.key === 'Escape') { renderStats(); }
  };
  nameSpan.replaceWith(input);
  editBtn.style.display = 'none';
  input.focus();
  input.select();
}

function finishRenameHistoryPlayer(origIdx, playerIdx, newName, oldName) {
  if (!newName || newName.trim() === '' || newName.trim() === oldName) return renderStats();
  var trimmed = newName.trim();
  var history = loadHistory();
  var rec = history[origIdx];
  if (rec && rec.ids && rec.ids[playerIdx]) {
    var old = rec.ids[playerIdx].n;
    rec.ids[playerIdx].n = trimmed;
    // 同步更新记录中所有引用旧名的字段
    _updateNameRefs(rec, old, trimmed);
    saveHistory(history);
    // 新名字加入名称池
    if (namePool.indexOf(trimmed) === -1) { namePool.push(trimmed); saveNamePool(); }
    toast('「' + old + '」→「' + trimmed + '」已保存');
  }
  renderStats();
}

function _updateNameRefs(rec, oldName, newName) {
  if (!rec || oldName === newName) return;
  // excaliburHistory
  if (rec.ex) {
    for (var i = 0; i < rec.ex.length; i++) {
      var e = rec.ex[i];
      if (e.hn === oldName) e.hn = newName;
      if (e.tn === oldName) e.tn = newName;
      if (e.ldn === oldName) e.ldn = newName;
    }
  }
  // ladyCheckHistory
  if (rec.lch) {
    for (var i = 0; i < rec.lch.length; i++) {
      var l = rec.lch[i];
      if (l.hn === oldName) l.hn = newName;
      if (l.tn === oldName) l.tn = newName;
    }
  }
  // identityMarks
  if (rec.im) {
    for (var i = 0; i < rec.im.length; i++) {
      if (rec.im[i].tn === oldName) rec.im[i].tn = newName;
    }
  }
  // assassinTarget
  if (rec.at === oldName) rec.at = newName;
}

/* ==================== v196：历史记录唯一标识定位（修复「点击历史记录有时跳错局」） ==================== */
// v264 修复：上面这行原来漏了注释收尾 "*/"，把 8692-8823 整段吞进注释，
// HISTORY_DELETE_PASSWORD / deleteGameRecord / submitHistoryDeletePassword / confirmDeleteGame 全部未定义，
// 表现就是点「删除」毫无反应（控制台报 deleteGameRecord is not defined）。现已补回收尾。
var HISTORY_DELETE_PASSWORD = '123';

// 点击「删除」：先弹密码框，不再直接删除
function deleteGameRecord(ref) {
  var history = loadHistory();
  var idx = resolveHistoryIdx(ref, history);
  if (idx < 0) { toast('\u672a\u627e\u5230\u8be5\u6761\u8bb0\u5f55\uff08\u53ef\u80fd\u5df2\u88ab\u5220\u9664\uff09', 'warn'); return; }
  var key = recKeyOf(history[idx]) || String(idx);
  var kEsc = escAttr(key);
  var h = '';
  h += '<h2>\u5220\u9664\u5bf9\u5c40\u8bb0\u5f55</h2>';
  h += '<p style="color:var(--text-dim);font-size:13px;margin:6px 0 8px">\u5bc6\u7801' + HISTORY_DELETE_PASSWORD + '</p>';
  h += '<input type="password" id="del-pwd-input" inputmode="numeric" maxlength="' + HISTORY_DELETE_PASSWORD.length + '" autocomplete="off" placeholder="\u8bf7\u8f93\u5165\u5bc6\u7801' + HISTORY_DELETE_PASSWORD + '" '
     + 'style="width:100%;box-sizing:border-box;padding:10px 12px;font-size:18px;letter-spacing:6px;text-align:center;background:rgba(255,255,255,0.06);border:1px solid rgba(201,168,76,0.35);border-radius:8px;color:var(--text)" '
     + 'onkeydown="if(event.key===\'Enter\'){submitHistoryDeletePassword(\'' + kEsc + '\')}">';
  h += '<div id="del-pwd-err" style="display:none;color:var(--red-bright);font-size:12px;margin-top:6px"></div>';
  h += '<div class="modal-actions"><button class="btn" onclick="closeModal()">\u53d6\u6d88</button>';
  h += '<button class="btn primary" onclick="submitHistoryDeletePassword(\'' + kEsc + '\')">\u786e\u5b9a\u5220\u9664</button></div>';
  showModal(h);
  setTimeout(function() {
    var el = document.getElementById('del-pwd-input');
    if (el) { try { el.focus(); } catch(e0) {} }
  }, 60);
}

// 校验密码（v197：123）后才真正删除；输错给提示可重试，取消则不动数据
function submitHistoryDeletePassword(key) {
  var inp = document.getElementById('del-pwd-input');
  var err = document.getElementById('del-pwd-err');
  var pwd = inp ? String(inp.value || '').replace(/\s/g, '') : '';
  if (pwd !== HISTORY_DELETE_PASSWORD) {
    if (err) { err.textContent = '\u5bc6\u7801\u9519\u8bef\uff0c\u8bf7\u91cd\u65b0\u8f93\u5165\uff08\u5bc6\u7801' + HISTORY_DELETE_PASSWORD + '\uff09'; err.style.display = 'block'; }
    if (inp) { inp.value = ''; try { inp.focus(); } catch(e1) {} }
    return;
  }
  var history = loadHistory();
  var idx = resolveHistoryIdx(key, history);
  if (idx < 0) { closeModal(); toast('\u672a\u627e\u5230\u8be5\u6761\u8bb0\u5f55\uff08\u53ef\u80fd\u5df2\u88ab\u5220\u9664\uff09', 'warn'); renderStats(); return; }
  try { closeHistoryModal(); } catch(e2) {}
  confirmDeleteGame(key);
}

function confirmDeleteGame(ref) {
  closeModal();
  var history = loadHistory();
  var idx = resolveHistoryIdx(ref, history);
  if (idx < 0) { toast('\u672a\u627e\u5230\u8be5\u6761\u8bb0\u5f55\uff08\u53ef\u80fd\u5df2\u88ab\u5220\u9664\uff09', 'warn'); renderStats(); return; }
  var recRaw = history[idx];
  var recKey = recKeyOf(recRaw);
  var record = normalizeRecord(recRaw);
  var key = makeRecordKey(recRaw);
  // v281：黑名单写入唯一标识（s|sid / u|uuid），不再写内容指纹，避免改日期后误命中
  var delKey = primaryDeletedKey(recRaw);
  var sb = getSupabase();

// 页面加载时从 Supabase 拉取历史数据合并到本地（补充实时推送之前的记录）
  var _delDone = false;
  function doLocalDelete() {
    if (_delDone) return;   // v196：防止云端失败兜底与正常回调重复删除
    _delDone = true;
    var deletedKeys = loadDeletedKeys();
    var dkToAdd = delKey || (key ? ('f|' + key) : '');
    if (dkToAdd && deletedKeys.indexOf(dkToAdd) === -1) {
      deletedKeys.push(dkToAdd);
      saveDeletedKeys(deletedKeys);
    }
  // v196：云端不可达或请求悬挂时兜底，保证本地一定能删掉（离线也能删）
    var cur = loadHistory();
    var curIdx = resolveHistoryIdx(recKey, cur);
    if (curIdx < 0 && key) {
      for (var qi = 0; qi < cur.length; qi++) {
        if (makeRecordKey(cur[qi]) === key) { curIdx = qi; break; }
      }
    }
    if (curIdx >= 0) {
      cur.splice(curIdx, 1);
      saveHistory(cur);
    }
    toast('\u5df2\u5220\u9664\u8be5\u5bf9\u5c40\u8bb0\u5f55');
    renderStats();
  }

  // v196：云端不可达或请求悬挂时兜底，保证本地一定能删掉（离线也能删）
  setTimeout(function() { if (!_delDone) { try { doLocalDelete(); } catch(e3) {} } }, 2500);

  if (sb) {
    // 按 _supabaseId 删除；若无则按 game_data 匹配查找后删除
    function doDeleteById(sid) {
      sb.from('game_records').delete().eq('id', sid).then(function(res) {
        if (!res.error) {
          console.log('[Supabase] deleteGameRecord success by id:', sid);
          doLocalDelete();
        } else {
          console.warn('[Supabase] deleteGameRecord failed:', res.error);
          doLocalDelete();
        }
      }).catch(function(err) {
        console.warn('[Supabase] deleteGameRecord exception:', err);
        doLocalDelete();
      });
    }

    if (record && record._supabaseId) {
      doDeleteById(record._supabaseId);
    } else if (recRaw && recRaw._sid) {
      doDeleteById(recRaw._sid);
    } else {
      // 无 _supabaseId，按 date + playerCount + identities 匹配查找
      sb.from('game_records').select('id')
        .eq('game_data->>date', record ? record.date : '')
        .eq('game_data->>playerCount', record ? record.playerCount : 0)
        .then(function(res) {
          if (res.error || !res.data || !res.data.length) {
            doLocalDelete();
            return;
          }
          var recIds = (record && record.identities ? record.identities : []).map(function(id) { return (id.name||'')+'|'+(id.role||''); }).sort().join(',');
          var found = null;
          for (var i = 0; i < res.data.length; i++) {
            var gd = res.data[i].game_data;
            if (!gd || !gd.identities) continue;
            var cIds = gd.identities.map(function(id) { return (id.name||'')+'|'+(id.role||''); }).sort().join(',');
            if (cIds === recIds) { found = res.data[i].id; break; }
          }
          if (found) doDeleteById(found); else doLocalDelete();
        });
    }
  } else {
    console.warn('[Supabase] deleteGameRecord: no connection');
    doLocalDelete();
  }
}

/* ==================== MODAL ==================== */
function showModal(html, onClose) {
  var overlay = document.createElement('div');
  overlay.className = 'modal-overlay active';
  overlay.id = 'dynamic-modal-overlay';
  overlay.setAttribute('style', 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:9999;display:flex;align-items:center;justify-content:center');
  overlay.innerHTML = '<div class="modal" id="temp-modal">' + html + '</div>';
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) {
      if (onClose) onClose();
      else overlay.remove();
    }
  });
  document.body.appendChild(overlay);
}
function closeModal() {
  var overlay = document.getElementById('dynamic-modal-overlay');
  if (overlay) overlay.remove();
}

function confirmClearStats() {
  closeModal();
  localStorage.removeItem('avalon_history_v2');
  localStorage.removeItem('avalon_last_sync');
  invalidateHistoryCache();
  toast('数据已导出');
  renderStats();
}

/* ==================== DATA EXPORT / IMPORT ==================== */
function exportData() {
  var data = {};
  var keys = ['avalon_name_pool', 'avalon_history_v2', 'avalon_last_game'];
  for (var i = 0; i < keys.length; i++) {
    var val = localStorage.getItem(keys[i]);
    if (val !== null) {
      try { data[keys[i]] = JSON.parse(val); } catch(e) { data[keys[i]] = val; }
    }
  }
  var json = JSON.stringify(data, null, 2);
  var blob = new Blob([json], { type: 'application/json' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'avalon-data-' + _bjDate() + '.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
        toast('没有新的对局记录需要导入');
}

function importData() {
  var h = '<h2>导入数据</h2>';
  h += '<p style="font-size:13px;color:var(--text-dim);margin-bottom:8px">选择 JSON 文件导入。按 fingerprint 去重合并到现有数据，不会覆盖已有记录。</p>';
  h += '<input type="file" accept=".json" id="import-file-input" style="display:block;margin:10px auto;padding:8px;background:var(--bg-card);color:var(--text);border:1px solid var(--border);border-radius:var(--radius-sm);font-size:14px;width:100%;max-width:300px">';
  h += '<div class="modal-actions">';
  h += '<button class="btn primary" onclick="doImportFile()">确认导入</button>';
  h += '<button class="btn" onclick="closeModal()">取消</button>';
  h += '</div>';
  showModal(h);
}

function doImportFile() {
  var input = document.getElementById('import-file-input');
  if (!input || !input.files || !input.files[0]) { toast('请选择文件', 'warn'); return; }
  var file = input.files[0];
  var reader = new FileReader();
  reader.onload = function(e) {
    var raw = e.target.result;
    var data;
    try { data = JSON.parse(raw); } catch(err) { toast('JSON 格式错误', 'warn'); return; }
    if (!data || typeof data !== 'object') { toast('数据格式无效', 'warn'); return; }

    var importedCount = 0;

    // 导入 name_pool
    if (data['avalon_name_pool'] && Array.isArray(data['avalon_name_pool'])) {
      var existingPool = [];
      try { existingPool = JSON.parse(localStorage.getItem('avalon_name_pool') || '[]'); } catch(e) {}
      var poolSet = {};
      for (var i = 0; i < existingPool.length; i++) poolSet[existingPool[i]] = true;
      for (var i = 0; i < data['avalon_name_pool'].length; i++) {
        if (!poolSet[data['avalon_name_pool'][i]]) {
          existingPool.push(data['avalon_name_pool'][i]);
          poolSet[data['avalon_name_pool'][i]] = true;
        }
      }
      localStorage.setItem('avalon_name_pool', JSON.stringify(existingPool));
      importedCount++;
    }

    // 导入 history_v2 — 按 fingerprint 去重合并
    if (data['avalon_history_v2'] && Array.isArray(data['avalon_history_v2'])) {
      var existingHistory = loadHistory();
      var existingKeys = {};
      for (var i = 0; i < existingHistory.length; i++) {
        existingKeys[historyMergeKey(existingHistory[i])] = true;
      }
      var toAdd = [];
      for (var i = 0; i < data['avalon_history_v2'].length; i++) {
        var rec = data['avalon_history_v2'][i];
        if (!existingKeys[historyMergeKey(rec)]) {
          toAdd.push(rec);
        }
      }
      if (toAdd.length > 0) {
        existingHistory = existingHistory.concat(toAdd);
        saveHistory(existingHistory);
        // push 到 Supabase
        var sb = getSupabase();
        if (sb) {
          for (var j = 0; j < toAdd.length; j++) {
            var recV2 = toAdd[j];
            var recOld = toRecordV2 ? null : null;
            (function(r) {
              sb.from('game_records').insert({ game_data: null, game_data_v2: r }).select('id').single().then(function(res) {
                if (res.error) console.warn('[Import] Supabase push failed:', res.error);
              });
            })(recV2);
          }
        }
        importedCount++;
        toast('导入 ' + toAdd.length + ' 条新对局记录');
        invalidateHistoryCache();
        if (state._currentPage === 'stats') renderStats();
      } else {
    toast('已切换到日间模式');
      }
    }

    closeModal();
  };
  reader.readAsText(file);
}

// Supabase Realtime 订阅：跨设备实时同步
// 页面加载时从 Supabase 拉取历史数据合并到本地（补充实时推送之前的记录）
function pullInitialData(sb) {
  // 全量拉取云端记录，_uuid 去重合并
  sb.from('game_records').select('id, game_data, game_data_v2, created_at').order('created_at', { ascending: true }).then(function(gameRes) {
    if (gameRes.error) {
      console.warn('[InitPull] game_records fetch failed:', gameRes.error);
      return;
    }
    if (!gameRes.data || gameRes.data.length === 0) {
      console.log('[InitPull] no records in cloud');
      return;
    }

    var localHistory = loadHistory();
    var localDeletedKeys = loadDeletedKeys();

    // 构建云端记录按 _sid 索引（稳定去重键，避免 refresh 时 UUID 漂移）
    var cloudBySid = {};
    var cloudRecords = [];
    for (var i = 0; i < gameRes.data.length; i++) {
      var row = gameRes.data[i];
      var recordV2 = row.game_data_v2 ? row.game_data_v2 : (row.game_data ? toRecordV2(row.game_data) : null);
      if (!recordV2) continue;
      recordV2._sid = row.id;
        // 从 game_data_v2 内读取 _uuid（已由 saveGameRecord 存入 JSONB）
      if (!recordV2._uuid) recordV2._uuid = generateUUID();

      var key = makeRecordKey(recordV2);
      // v281：改用唯一标识判定删除（兼容旧指纹黑名单）
      if (isRecordDeleted(recordV2, localDeletedKeys)) {
        console.log('[InitPull] skipped deleted:', primaryDeletedKey(recordV2));
        continue;
      }

      cloudRecords.push(recordV2);
      cloudBySid[recordV2._sid] = true;
    }

      // 云端不存在该 _sid 说明被其他设备删了，同步从本地移除
    var merged = cloudRecords.slice();
    var hasNew = false;
    for (var i = 0; i < localHistory.length; i++) {
      var lr = localHistory[i];
      if (!isRecordV2(lr)) lr = toRecordV2(lr);
      // 有 _sid 的记录跟随云端状态：云端存在则已含在 cloudRecords 中，
    // 用原始记录（含 _sid 等附加字段）入组
      if (lr._sid) continue;
      merged.push(lr);
      hasNew = true;
    }

    if (hasNew || merged.length !== localHistory.length) {
      merged.sort(function(a, b) {
        var da = (a.date || '');
        var db = (b.date || '');
        if (da < db) return -1;
        if (da > db) return 1;
        return (a.startTime || '').localeCompare(b.startTime || '');
      });
    // 以云端为准，直接覆盖本地
      merged = deduplicateHistory(merged);
      saveHistory(merged);
      console.log('[InitPull] merged ' + cloudRecords.length + ' cloud + ' +
        (merged.length - cloudRecords.length) + ' local = ' + merged.length);
    } else {
      console.log('[InitPull] already in sync, no changes');
    }

    scheduleRenderStats();
  });

  // 拉取 name_pool
  sb.from('key_value').select('value').eq('key', 'name_pool').single().then(function(res) {
    if (res.error || !res.data) return;
    var cloudPool = res.data.value;
    if (!cloudPool || !cloudPool.length) return;
    // 以云端为准，直接覆盖本地
    namePool = cloudPool;
    localStorage.setItem('avalon_name_pool', JSON.stringify(cloudPool));
    console.log('[InitPull] name_pool synced, total:', cloudPool.length);
  });
}

function setupRealtimeSubscriptions() {
  if (_supabaseChannel) return; // 避免重复订阅
  var sb = getSupabase();
  if (!sb) return;

  // 首次加载时从 Supabase 回拉历史数据（补充 realtime 订阅之前的记录）
  pullInitialData(sb);

  _supabaseChannel = sb.channel('game-records-channel');

  // 订阅 game_records 的 INSERT 事件
  _supabaseChannel.on(
    'postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'game_records' },
    function(payload) {
      console.log('[Realtime] new game_record inserted:', payload.new.id);
      try {
        var newRecord = payload.new.game_data_v2 || payload.new.game_data;
        if (!newRecord) return;
        if (!isRecordV2(newRecord) && newRecord.date) {
          newRecord = toRecordV2(newRecord);
        }
        newRecord._sid = payload.new.id;
        // 从 game_data_v2 内读取 _uuid（已由 saveGameRecord 存入 JSONB）
        if (!newRecord._uuid) newRecord._uuid = generateUUID();
        // 检查删除黑名单（v281：按唯一标识判定）
        var dk = loadDeletedKeys();
        if (isRecordDeleted(newRecord, dk)) { console.log('[Realtime] skipped deleted record'); return; }
        var localHistory = loadHistory();
        // 按 _uuid 去重
        var exists = false;
        for (var i = 0; i < localHistory.length; i++) {
          if (localHistory[i]._uuid && localHistory[i]._uuid === newRecord._uuid) { exists = true; break; }
        }
        if (!exists) {
          localHistory.push(newRecord);
          saveHistory(localHistory);
          console.log('[Realtime] added new record, total:', localHistory.length);
        } else {
          console.log('[Realtime] skipped duplicate record by _uuid:', newRecord._uuid);
        }
        // 当前在 stats 页面则刷新
        scheduleRenderStats();
      } catch(e) {
        console.warn('[Realtime] failed to process game_record:', e);
      }
    }
  );

  // 订阅 key_value 的 UPDATE 事件（name_pool）
  _supabaseChannel.on(
    'postgres_changes',
    { event: 'UPDATE', schema: 'public', table: 'key_value', filter: 'key=eq.name_pool' },
    function(payload) {
      console.log('[Realtime] name_pool updated:', payload.new.value);
      try {
        var cloudPool = payload.new.value;
        if (!cloudPool) return;
        // 以云端为准，直接覆盖本地
        namePool = cloudPool;
        localStorage.setItem('avalon_name_pool', JSON.stringify(cloudPool));
        console.log('[Realtime] name_pool synced, total:', cloudPool.length);
      } catch(e) {
        console.warn('[Realtime] failed to process name_pool update:', e);
      }
    }
  );

  // v184：订阅逐句停顿设置（avalon_voice_gaps），其它设备保存后本机面板即时刷新
  _supabaseChannel.on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'key_value', filter: 'key=eq.avalon_voice_gaps' },
    function(payload) {
      try {
        var v = payload && (payload.new ? payload.new.value : null);
        if (!v) return;
        nvOnCloudGapsRealtime(v);
      } catch(e) {
        console.warn('[Realtime] failed to apply voice_gaps:', e);
      }
    }
  );

  // 订阅 game_records 的 DELETE 事件
  _supabaseChannel.on(
    'postgres_changes',
    { event: 'DELETE', schema: 'public', table: 'game_records' },
    function(payload) {
      console.log('[Realtime] game_record deleted:', payload.old.id);
      try {
        var deletedId = payload.old.id;
        var localHistory = loadHistory();
        var found = -1;
        for (var i = 0; i < localHistory.length; i++) {
          if (localHistory[i]._sid === deletedId || localHistory[i]._supabaseId === deletedId) { found = i; break; }
        }
        if (found >= 0) {
          localHistory.splice(found, 1);
          saveHistory(localHistory);
          console.log('[Realtime] removed deleted record, total:', localHistory.length);
          scheduleRenderStats();
        }
      } catch(e) {
        console.warn('[Realtime] failed to process game_record delete:', e);
      }
    }
  );

  var _prevRealtimeStatus = null;
  _supabaseChannel.subscribe(function(status) {
    console.log('[Realtime] channel status:', status);
    if (status === 'SUBSCRIBED') {
      if (_prevRealtimeStatus !== null && _prevRealtimeStatus !== 'SUBSCRIBED') {
        console.log('[Realtime] reconnected, triggering full pull');
        var sb = getSupabase();
        if (sb) pullInitialData(sb);
      }
      _supabaseConnected = true;
    } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
      _supabaseConnected = false;
    }
    _prevRealtimeStatus = status;
    // Update connection indicator if on stats page
    if (state._currentPage === 'stats') {
      renderConnectionStatus();
    }
  });
}

function renderConnectionStatus() {
  var el = document.getElementById('connection-indicator');
  if (!el) {
  // 以云端为准，本地新增的保留（云端已删则本地同步删除）
    var statsCard = document.querySelector('#page-stats .card');
    if (!statsCard) return;
    el = document.createElement('div');
    el.id = 'connection-indicator';
    el.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:10px;padding:8px 12px;border-radius:var(--radius-sm);font-size:14px;font-weight:600';
    statsCard.parentNode.insertBefore(el, statsCard);
  }
  if (_supabaseConnected) {
    el.innerHTML = '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#4ade80;box-shadow:0 0 8px rgba(74,222,128,0.6)"></span> 实时同步已连接';
    el.style.background = 'rgba(74,222,128,0.08)';
    el.style.color = '#4ade80';
  } else {
    el.innerHTML = '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#6b7280"></span> 离线';
    el.style.background = 'rgba(107,114,128,0.1)';
    el.style.color = '#9ca3af';
  }
}

// 合并去重：基于 date + playerCount + identities + 起止时间 生成唯一键
function mergeHistories(local, cloud) {
  // 以云端为准，本地新增的保留（云端已删则本地同步删除）
  var seen = {};
  var result = cloud.slice();
  for (var i = 0; i < result.length; i++) {
    seen[historyMergeKey(result[i])] = true;
  }
  for (var j = 0; j < local.length; j++) {
    var lk = historyMergeKey(local[j]);
    if (!seen[lk]) {
      result.push(local[j]);
      seen[lk] = true;
    }
  }
  return result;
}

function makeRecordKey(record) {
  var rec = normalizeGameData(record);
  if (!rec) return '';
  var identities = rec.identities || [];
  var date = rec.date || '';
  var playerCount = rec.playerCount || 0;
  var identityStr = identities.map(function(id) {
    return (id.name || '') + '|' + (id.role || '');
  }).sort().join(',');
  return date + '|' + playerCount + '|' + identityStr;
}

/* ==================== v281：删除黑名单改用唯一标识（根治「改日期后记录自己消失」） ====================
   旧版问题：删除记录时把 makeRecordKey() 的「内容指纹」（date|人数|姓名|身份）写进 avalon_deleted_keys，
   加载时再次用指纹比对。指纹含 date，所以把 A 局的日期从 12-09 改成 12-06 后，
   它的新指纹可能与黑名单里另一条 12-06 局的指纹逐字相同 → 被判定为「已删除」而整条continue 掉。
   修复：
     - 删除时写「唯一标识」：有 _sid 写 's|<sid>'，否则有 _uuid 写 'u|<uuid>'，两者都没有才退回指纹 'f|<fp>'；
     - 加载时同样优先用 's|<sid>' / 'u|<uuid>' 匹配；
     - 历史遗留的纯指纹条目（无前缀）只对「既无 _sid 也无 _uuid」的记录生效，不再误杀云端已同步记录。 */
function deletedKeyCandidates(record) {
  var rec = record || {};
  var sid = rec._sid || rec._supabaseId || '';
  var uuid = rec._uuid || '';
  if (!sid || !uuid) {
    var n = null;
    try { n = normalizeGameData(rec); } catch (e0) { n = null; }
    if (n) {
      if (!sid) sid = n._supabaseId || n._sid || '';
      if (!uuid) uuid = n._uuid || '';
    }
  }
  var keys = [];
  if (sid) keys.push('s|' + sid);
  if (uuid) keys.push('u|' + uuid);
  if (!sid && !uuid) {
    var fp = '';
    try { fp = makeRecordKey(rec); } catch (e1) { fp = ''; }
    if (fp) keys.push('f|' + fp);
  }
  return keys;
}

// 删除时写入黑名单用的唯一标识（优先级：_sid > _uuid > 指纹）
function primaryDeletedKey(record) {
  var keys = deletedKeyCandidates(record);
  return keys.length ? keys[0] : '';
}

// 导入/合并去重键：内容指纹 + 起止时间。
// 旧版只用内容指纹，同一天同一批人打两局（阵容、胜负都相同）会被当成重复而只留一条。
function historyMergeKey(record) {
  var st = '', et = '', fp = '';
  try {
    var n = normalizeGameData(record) || record;
    st = n.startTime || '';
    et = n.endTime || '';
  } catch (e0) {}
  try { fp = makeRecordKey(record); } catch (e1) { fp = ''; }
  return fp + '|' + st + '|' + et;
}

// 判定一条记录是否已被删除（兼容 v281 之前的纯指纹黑名单）
function isRecordDeleted(record, deletedKeys) {
  var list = deletedKeys || loadDeletedKeys();
  if (!list || !list.length || !record) return false;
  var keys = deletedKeyCandidates(record);
  for (var i = 0; i < keys.length; i++) {
    if (list.indexOf(keys[i]) !== -1) return true;
  }
  // 旧格式黑名单存的是裸指纹，只有在记录完全没有唯一标识时才允许用它比对
  var rec = record || {};
  var sid = rec._sid || rec._supabaseId || '';
  var uuid = rec._uuid || '';
  if (!sid && !uuid) {
    var fp = '';
    try { fp = makeRecordKey(rec); } catch (e2) { fp = ''; }
    if (fp && list.indexOf(fp) !== -1) return true;
  }
  return false;
}

/* ==================== v196：历史记录唯一标识定位（修复「点击历史记录有时跳错局」） ====================
   根因：历史列表/详情/编辑/删除全部以「数组下标」定位，而 history 数组在下列情况下下标会漂移：
     1) loadHistory() 每次把云端记录合并进本地数组（按 _sid 去重后重建数组），云端新增/顺序变化即改变下标；
     2) deduplicateHistory() 按指纹去重会让数组变短；
     3) 删除一条、新增一条之后，后续所有记录下标前移/后移；
     4) 悬停列表用 loadNormalizedHistory() 缓存渲染，点击却按 loadHistory() 的新数组取下标，两数组长度/顺序可能不一致。
   渲染时捕获的旧下标，点击时已指向另一局 —— 这就是「有时跳错局，有时正常」。
   修复：渲染时把记录唯一标识（_sid，其次 _uuid，再次指纹）写进 onclick，点击时在当前数组里按标识反查，彻底不依赖下标。 */
function recKeyOf(record) {
  if (record == null) return '';
  var sid = record._sid || record._supabaseId || '';
  var uuid = record._uuid || '';
  if (!sid || !uuid) {
    var n = null;
    try { n = normalizeGameData(record); } catch (e0) { n = null; }
    if (n) {
      if (!sid) sid = n._supabaseId || '';
      if (!uuid) uuid = n._uuid || '';
    }
  }
  if (sid) return 's|' + sid;
  if (uuid) return 'u|' + uuid;
  var fp = '';
  try { fp = makeRecordKey(record); } catch (e1) { fp = ''; }
  return fp ? ('f|' + fp) : '';
}

// 按唯一标识在当前数组中反查下标；兼容旧版传入的数字下标。找不到返回 -1
function resolveHistoryIdx(ref, history) {
  var list = history || loadHistory();
  if (!list || !list.length) return -1;
  if (ref === null || ref === undefined || ref === '') return -1;
  if (typeof ref === 'number') return (ref >= 0 && ref < list.length) ? ref : -1;
  var key = String(ref);
  var i, nn;
  if (/^\d+$/.test(key)) {
    var n0 = parseInt(key, 10);
    if (n0 >= 0 && n0 < list.length) return n0;
  }
  for (i = 0; i < list.length; i++) {
    if (recKeyOf(list[i]) === key) return i;
  }
  for (i = 0; i < list.length; i++) {            // 兼容裸 _sid / _uuid
    var r = list[i] || {};
    if (r._sid === key || r._uuid === key) return i;
    nn = null;
    try { nn = normalizeGameData(r); } catch (e2) { nn = null; }
    if (nn && (nn._supabaseId === key || nn._uuid === key)) return i;
  }
  if (key.indexOf('f|') === 0) {                  // 指纹 key
    var fp = key.slice(2);
    for (i = 0; i < list.length; i++) {
      if (makeRecordKey(list[i]) === fp) return i;
    }
  }
  return -1;
}

function deduplicateHistory(history) {
  // 遍历所有轮次和事件
  var normalized = history.map(function(r) { return normalizeGameData(r) || r; });
  var groups = {};
  for (var i = 0; i < normalized.length; i++) {
    var rec = normalized[i];
    var date = rec.date || '';
    var pc = rec.playerCount || 0;
    var winner = rec.winner || '';
    var ids = rec.identities || [];
    var nameStr = ids.map(function(id) { return id.name || ''; }).sort().join(',');
    var fp = date + '|' + pc + '|' + winner + '|' + nameStr;
    // v281：指纹补入起止时间。旧指纹只有「日期|人数|胜负|姓名」，同一天同一批人打两局
    // （阵容相同、胜负相同）会被合并成一条，导致其中一局凭空消失。
    // 真正的重复副本（云端+本地两份）起止时间一致，仍会正常合并。
    var stStr = rec.startTime || '';
    var etStr = rec.endTime || '';
    if (stStr || etStr) fp += '|' + stStr + '|' + etStr;
    // 用原始记录（含 _sid 等附加字段）入组
    groups[fp] = groups[fp] || [];
    groups[fp].push(history[i]);
  }
  var result = [];
  var dedupCount = 0;
  for (var fp in groups) {
    var items = groups[fp];
    if (items.length === 1) {
      result.push(items[0]);
    } else {
      var best = items[0];
      for (var j = 1; j < items.length; j++) {
        var cur = items[j];
        var bestHasSid = best._sid || best._supabaseId;
        var curHasSid = cur._sid || cur._supabaseId;
        if (curHasSid && !bestHasSid) {
          best = cur;
        } else if (curHasSid && bestHasSid && (cur._sid || cur._supabaseId) < (best._sid || best._supabaseId)) {
          best = cur;
        }
      }
      result.push(best);
      dedupCount += items.length - 1;
    }
  }
  if (dedupCount > 0) {
    console.log('[Dedup] removed ' + dedupCount + ' duplicate records (from ' + history.length + ' to ' + result.length + ')');
  }
  return result;
}

/* ==================== INIT ==================== */
(function() {
  // iPad/移动端兼容：首次用户交互时预初始化 AudioContext（绕过浏览器自动播放限制）
  var initAudioOnce = function() {
    ensureAudioContext();
    document.removeEventListener('click', initAudioOnce);
    document.removeEventListener('touchstart', initAudioOnce);
  };
  document.addEventListener('click', initAudioOnce);
  document.addEventListener('touchstart', initAudioOnce);

  var last = loadLastGame();
  if (last && last.playerCount >= 5 && last.playerCount <= 10) {
    state.playerCount = last.playerCount;
    state.activeRoles = defaultRoleSetFor(last.playerCount);   // v198：沿用该人数的默认角色
    state.ladyOfLakeEnabled = defaultLadyFor(last.playerCount);      // v198：湖中女神默认值随人数
    state.excaliburEnabled = defaultExcaliburFor(last.playerCount);  // v198：王者之剑默认值随人数
    state.playerNames = last.playerNames.slice();
    state.selfIndex = last.selfIndex;
    state.tendencies = {};
    state.consecutiveRejects = {};
    for (var i = 0; i < state.playerCount; i++) {
      state.tendencies[i] = 50;
      state.consecutiveRejects[i] = 0;
    }
  } else {
    initState(7);
  }
  showPage('setup');

  // v185：首屏先可用；Supabase SDK、实时订阅、离线队列重推全部延后到首屏空闲
  // v198：204KB 的 Supabase SDK 不再在首屏空闲就抢带宽，改为「首次真实交互」或 8s 兜底后再加载，
  //       弱网下首屏可省掉一次 200KB 级下载（离线队列/云端预取仍按原时机执行，不受影响）
  var cloudBooted = false;
  var loadCloudLayer = function() {
    if (cloudBooted) return;
    cloudBooted = true;
    if (typeof window.supabase !== 'undefined') {
      try { setupRealtimeSubscriptions(); } catch(e) { console.warn('[Realtime] setup failed', e); }
    } else {
      loadSupabaseSDK(function(ok) {
        if (ok) { try { setupRealtimeSubscriptions(); } catch(e) { console.warn('[Realtime] setup failed', e); } }
      });
    }
  };
  var onFirstInteract = function() {
    document.removeEventListener('pointerdown', onFirstInteract, true);
    document.removeEventListener('touchstart', onFirstInteract, true);
    document.removeEventListener('keydown', onFirstInteract, true);
    setTimeout(loadCloudLayer, 0);
  };
  try {
    document.addEventListener('pointerdown', onFirstInteract, true);
    document.addEventListener('touchstart', onFirstInteract, true);
    document.addEventListener('keydown', onFirstInteract, true);
  } catch (e) {}
  setTimeout(loadCloudLayer, 8000);
  var afterFirstPaint = function() {
    try { processOfflineQueues(); } catch(e) {}
    try { prefetchCloudRows(); } catch(e) {}
  };
  // v185：再等页面 load 完成（首屏图片/样式全部就绪）后空闲再加载云端能力，避免抢首屏带宽
  var scheduleDeferred = function() {
    if (typeof window.requestIdleCallback === 'function') {
      requestIdleCallback(function() { setTimeout(afterFirstPaint, 300); }, { timeout: 2500 });
    } else {
      setTimeout(afterFirstPaint, 1200);
    }
  };
  if (document.readyState === 'complete') {
    scheduleDeferred();
  } else {
    window.addEventListener('load', scheduleDeferred, { once: true });
  }

})();

/* ==================== NEW TENDENCY SYSTEM ==================== */

function escapeHtml(str) {
  var div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

var ROLE_CATEGORY = {
  '梅林': 'good', '派西维尔': 'good', '忠臣': 'good', '兰斯洛特(蓝)': 'good',
  '莫甘娜': 'evil', '刺客': 'evil', '莫德雷德': 'evil',
  '奥伯伦': 'evil', '爪牙': 'evil', '兰斯洛特(红)': 'evil'
};

function isGoodRole(role) { return ROLE_CATEGORY[role] === 'good'; }
function isEvilRole(role) { return ROLE_CATEGORY[role] === 'evil'; }

/* ==================== FEATURE 4: NIGHT MODE ==================== */
function initNightMode() {
  var saved = localStorage.getItem('avalon_theme');
  if (saved === 'night') {
    document.documentElement.setAttribute('data-theme', 'night');
    updateThemeToggleIcon(true);
  } else {
    document.documentElement.removeAttribute('data-theme');
    updateThemeToggleIcon(false);
  }
}

function toggleNightMode() {
  var isNight = document.documentElement.getAttribute('data-theme') === 'night';
  if (isNight) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('avalon_theme', 'light');
    updateThemeToggleIcon(false);
    toast('已切换到日间模式');
  } else {
    document.documentElement.setAttribute('data-theme', 'night');
    localStorage.setItem('avalon_theme', 'night');
    updateThemeToggleIcon(true);
    toast('已切换到夜间模式');
  }
}

function updateThemeToggleIcon(isNight) {
  var btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;
  btn.innerHTML = isNight ? '&#9789;' : '&#9790;';
}

initNightMode();

/* ==================== v247：回合详情弹窗（替代常驻「复盘回放」/「票型看板」） ==================== */
/* 身份红线：本弹窗只展示「行为与票型」，绝不出现任何玩家的具体身份角色名。 */
function openRoundModal(idx) {
  var overlay = document.getElementById('round-modal-overlay');
  if (!overlay) return;
  var r = (typeof idx === 'number' && idx >= 0) ? idx : 0;
  if (!state.missions || !state.missions[r]) r = 0;
  state._roundModalIdx = r;

  var m = state.missions ? state.missions[r] : null;
  var title = document.getElementById('rm-title');
  var badge = document.getElementById('rm-badge');
  var sub = document.getElementById('rm-sub');
  var body = document.getElementById('rm-body');

  if (title) title.innerHTML = '第 ' + (r + 1) + ' 回合';
  if (badge) {
    if (!m || !m.result) {
      badge.className = 'rm-badge';
      badge.innerHTML = '进行中';
    } else if (missionFinalSuccess(m)) {
      badge.className = 'rm-badge ok';
      badge.innerHTML = '任务成功';
    } else {
      badge.className = 'rm-badge bad';
      badge.innerHTML = '任务失败';
    }
  }
  if (sub) {
    var subTxt = '';
    if (m && m.leader !== null && m.leader !== undefined) subTxt = '队长 ' + playerLabel(m.leader);
    if (m && m.team && m.team.length) subTxt += (subTxt ? ' · ' : '') + '队伍 ' + m.team.length + ' 人';
    if (m && (parseInt(m.launchFailures, 10) || 0) > 0) subTxt += (subTxt ? ' · ' : '') + '组队未通过 ' + m.launchFailures + ' 次';
    sub.innerHTML = escAttr(subTxt);
  }
  if (body) {
    body.innerHTML = buildRoundModalHTML(r);
    body.scrollTop = 0;
  }
  overlay.style.display = 'flex';
}

function closeRoundModal(event) {
  var overlay = document.getElementById('round-modal-overlay');
  if (!overlay) return;
  if (event && event.target !== overlay) return;
  overlay.style.display = 'none';
}

/* 兼容旧入口（结束页 / 历史按钮曾调用 showReplay）：统一改指向回合详情弹窗 */
function showReplay() {
  openRoundModal(state.currentRound || 0);
}

/* 单回合投票拆分：赞成 / 反对 / 未投（v247 允许点取消，未投是合法状态） */
function rmVoteSplit(votes, pc) {
  var ap = [], rj = [], pd = [];
  for (var i = 0; i < pc; i++) {
    var v = votes ? votes[i] : undefined;
    if (v === 'approve') ap.push(i);
    else if (v === 'reject') rj.push(i);
    else pd.push(i);
  }
  return { approve: ap, reject: rj, pending: pd };
}

function rmNames(arr) {
  if (!arr || !arr.length) return '—';
  return arr.map(function (i) { return escAttr(playerLabel(i)); }).join('、');
}

function buildRoundModalHTML(r) {
  var pc = state.playerCount || 0;
  var m = (state.missions || [])[r];
  if (!m) return '<div class="rm-empty">该回合暂无数据</div>';

  var attempts = (typeof nvRoundAttempts === 'function') ? nvRoundAttempts(m) : [];
  // v266：湖女按「第几次查验」固定归属（第1次=第2轮结束前…）
  var ladyRecords = [];
  for (var _lmi = 0; _lmi < (state.ladyCheckHistory || []).length; _lmi++) {
    var _lmr = state.ladyCheckHistory[_lmi];
    if (_lmr && ladyRoundIdxBySeq(_lmi) === r) ladyRecords.push(_lmr);
  }
  var ex = getExcaliburRecord(r);
  var h = '';

  /* ---------- 1. 阶段步骤时序 ---------- */
  h += '<div class="rm-sec"><div class="rm-sec-t">阶段步骤时序</div>';
  if (!attempts.length && !m.result) {
    h += '<div class="rm-empty">本回合尚未开始组队</div>';
  }
  for (var a = 0; a < attempts.length; a++) {
    var att = attempts[a];
    var sp = rmVoteSplit(att.votes, pc);
    var launched = sp.approve.length > Math.floor(pc / 2);
    var dotCls = att.pending ? '' : (launched ? 'ok' : 'no');
    h += '<div class="rm-tl-item"><span class="rm-tl-dot ' + dotCls + '"></span><div class="rm-tl-body">';
    h += '<span class="rm-tl-when">第 ' + (a + 1) + ' 次组队</span>';
    h += '队长 <b>' + (att.leader !== null && att.leader !== undefined ? escAttr(playerLabel(att.leader)) : '未选择') + '</b>';
    h += '；队伍：' + rmNames(att.team);
    h += ' → ' + (att.pending ? '<b>待确认</b>' : (launched ? '<b>组队通过</b>' : '<b>组队未通过</b>'));
    h += '</div></div>';
  }
  if (m.result) {
    var _rmFinA = missionFinalSuccess(m);
    h += '<div class="rm-tl-item"><span class="rm-tl-dot ' + (_rmFinA ? 'ok' : 'no') + '"></span><div class="rm-tl-body">';
    h += '<span class="rm-tl-when">任务结算</span>';
    h += _rmFinA ? '任务<b>成功</b>' : '任务<b>失败</b>';
    /* v272：任务结果只写用剑之后的净失败票；改票过程只在任务牌组后的括号里出现一次 */
    h += '（失败票 ' + missionEffectiveFailCount(m) + ' 张）';
    h += '</div></div>';
  }
  if (ladyRecords.length) {
    h += '<div class="rm-tl-item"><span class="rm-tl-dot"></span><div class="rm-tl-body">';
    h += '<span class="rm-tl-when">湖中女神</span>验人 ' + ladyRecords.length + ' 次';
    h += '</div></div>';
  }
  if (ex) {
    h += '<div class="rm-tl-item"><span class="rm-tl-dot"></span><div class="rm-tl-body">';
    h += '<span class="rm-tl-when">王者之剑</span>';
    if (ex.used === true) {
      /* v272：一句话口径，与任务牌组后的括号完全一致 */
      h += '<b>' + escAttr(excalNoteText(m, r) || '已使用') + '</b>';
    } else if (ex.used === false) {
      h += '本轮确认不使用';
    } else {
      h += '待持剑者确认';
    }
    h += '</div></div>';
  }
  h += '</div>';

  /* ---------- 2. 组队名单与队长 ---------- */
  h += '<div class="rm-sec"><div class="rm-sec-t">组队名单与队长</div>';
  if (!attempts.length) {
    h += '<div class="rm-empty">本回合暂无组队记录</div>';
  } else {
    for (var b = 0; b < attempts.length; b++) {
      var at2 = attempts[b];
      var spB = rmVoteSplit(at2.votes, pc);
      var launchedB = at2.pending ? null : (spB.approve.length > Math.floor(pc / 2));
      h += '<div class="rm-tl-item"><span class="rm-tl-dot ' + (b === attempts.length - 1 ? 'ok' : '') + '"></span><div class="rm-tl-body">';
      h += '<b>第 ' + (b + 1) + ' 次组队</b>　队长：' + (at2.leader !== null && at2.leader !== undefined ? escAttr(playerLabel(at2.leader)) : '未选择');
      if (at2.team && at2.team.length) {
        h += '<br>队员：' + at2.team.map(function (i) {
          return '<span class="launch-member">' + escAttr(playerLabel(i)) + '</span>';
        }).join(' ');
      } else {
        h += '<br>队员：—';
      }
      /* v256：座位化展示（队长 → 队伍 / 投票颜色 / 剑 / 发车） */
      var _svV = {}, _svT = {};
      for (var _q = 0; _q < pc; _q++) {
        _svV[_q + 1] = at2.votes ? at2.votes[_q] : null;
        _svT[_q + 1] = playerLabel(_q);
      }
      var _svTeamN = [], _svTeamT = {};
      for (var _q2 = 0; _q2 < (at2.team || []).length; _q2++) {
        _svTeamN.push(at2.team[_q2] + 1);
        _svTeamT[at2.team[_q2] + 1] = playerLabel(at2.team[_q2]);
      }
      var _svSwB = (ex && b === attempts.length - 1 && ex.holder !== null && ex.holder !== undefined && ex.holder >= 0)
        ? { text: '剑' + (ex.holder + 1), tip: '王者之剑 · ' + playerLabel(ex.holder) } : null;
      h += '<div class="sv-block" style="margin-top:4px">';
      h += svTeamRowHTML({
        leaderNum: (at2.leader !== null && at2.leader !== undefined && at2.leader >= 0) ? (at2.leader + 1) : null,
        leaderTip: (at2.leader !== null && at2.leader !== undefined && at2.leader >= 0) ? ('队长 ' + playerLabel(at2.leader)) : '',
        teamNums: _svTeamN,
        teamTips: _svTeamT,
        sword: _svSwB,
        fate: (launchedB === null) ? null : (launchedB ? 'pass' : 'fail')
      });
      h += svVoteRowHTML({ pc: pc, votes: _svV, tips: _svT });
      /* v257：最后一次组队下方挂任务牌组 */
      if (b === attempts.length - 1) h += svMissionTilesHTML(m, _svTeamN, { excalRound: r });
      h += '</div>';
      h += '</div></div>';
    }
  }
  h += '</div>';

  /* ---------- 3. 投票明细 ---------- */
  h += '<div class="rm-sec"><div class="rm-sec-t">投票明细</div>';
  if (!attempts.length) {
    h += '<div class="rm-empty">本回合暂无投票记录</div>';
  } else {
    for (var c = 0; c < attempts.length; c++) {
      var at3 = attempts[c];
      var sp3 = rmVoteSplit(at3.votes, pc);
      if (!sp3.approve.length && !sp3.reject.length && !sp3.pending.length) continue;
      h += '<div class="rm-tl-item"><span class="rm-tl-dot"></span><div class="rm-tl-body">';
      h += '<b>第 ' + (c + 1) + ' 次组队投票</b>';
      h += '<div class="vote-seq">';
      h += voteSeqRow('approve', '赞成（' + sp3.approve.length + '人）：', sp3.approve.map(function (i) { return playerLabel(i); }), 'vote-player-name');
      h += voteSeqRow('reject', '不同意（' + sp3.reject.length + '人）：', sp3.reject.map(function (i) { return playerLabel(i); }), 'vote-player-name');
      if (sp3.pending.length) {
        h += voteSeqRow('pending', '未投（' + sp3.pending.length + '人）：', sp3.pending.map(function (i) { return playerLabel(i); }), 'vote-player-name');
      }
      h += '</div></div></div>';
    }
  }
  h += '</div>';

  /* ---------- 4. 任务票结果 ---------- */
  h += '<div class="rm-sec"><div class="rm-sec-t">任务票结果</div>';
  if (!m.result) {
    h += '<div class="rm-empty">任务尚未结算</div>';
  } else {
    h += '<div class="rm-tl-item"><span class="rm-tl-dot ' + (missionFinalSuccess(m) ? 'ok' : 'no') + '"></span><div class="rm-tl-body">';
    h += svMissionTilesHTML(m, m.team, { idx: true, excalRound: r });
    h += '结果：<b>' + (missionFinalSuccess(m) ? '任务成功' : '任务失败') + '</b>';
    /* v270/v272：失败票一律取净数（新记录结算已扣减，旧记录由 missionEffectiveFailCount 扣，避免二次扣减） */
    var _rmNet2 = missionEffectiveFailCount(m);
    h += '；失败票 <b>' + _rmNet2 + '</b> 张';
    /* v272：剑的过程说明只在牌组后括号里出现一次，结果行不再重复 */
    h += '<br>队伍：' + rmNames(m.team);
    h += '</div></div>';
    if (!missionFinalSuccess(m) || _rmNet2 > 0) {
      h += '<div class="rm-tl-item"><span class="rm-tl-dot ' + (missionFinalSuccess(m) ? '' : 'no') + '"></span><div class="rm-tl-body">';
      h += '失败票归属：' + failVotersInnerHTML(m);
      h += '</div></div>';
    }
  }
  h += '</div>';

  /* ---------- 5. 湖中女神（脱敏） ---------- */
  h += '<div class="rm-sec"><div class="rm-sec-t">湖中女神验人</div>';
  if (!ladyRecords.length) {
    h += '<div class="rm-empty">本回合无湖中女神记录</div>';
  } else {
    for (var d = 0; d < ladyRecords.length; d++) {
      var lr = ladyRecords[d];
      h += '<div class="rm-tl-item"><span class="rm-tl-dot"></span><div class="rm-tl-body">';
      h += ((lr.holder >= 0 ? (lr.holder + 1) + '号' : '?号')) + ' 验证 ' + ((lr.target >= 0 ? (lr.target + 1) + '号' : '?号')) + '：<b>' + escAttr(ladyClaimLabel(lr.result)) + '</b>';
      if (lr.recordedAtRound !== undefined && lr.recordedAtRound !== null && lr.recordedAtRound !== r) {
        h += '　<span class="rm-tl-when">第 ' + (lr.recordedAtRound + 1) + ' 轮发言记录</span>';
      }
      if (lr.recordedAtSpeaker !== undefined && lr.recordedAtSpeaker !== null) {
        h += '　<span class="rm-tl-when">发言人 ' + escAttr(playerLabel(lr.recordedAtSpeaker)) + '</span>';
      }
      if (lr.note) h += '<br>备注：' + escAttr(lr.note);
      h += '</div></div>';
    }
  }
  h += '</div>';

  /* ---------- 6. 王者之剑（脱敏） ---------- */
  h += '<div class="rm-sec"><div class="rm-sec-t">王者之剑</div>';
  if (!ex) {
    h += '<div class="rm-empty">本回合无王者之剑记录</div>';
  } else {
    h += '<div class="rm-tl-item"><span class="rm-tl-dot"></span><div class="rm-tl-body">';
    h += '持剑者：<b>' + (ex.holder >= 0 ? escAttr(playerLabel(ex.holder)) : '未指定') + '</b>';
    if (ex.used === false) {
      h += '；本轮确认<b>不使用</b>';
    } else if (ex.used === true) {
      var _rmExTgt = (ex.target !== null && ex.target !== undefined && typeof ex.target === 'number' && ex.target >= 0) ? playerLabel(ex.target) : (ex.targetName || '未选择目标');
      h += '；对 <b>' + escAttr(_rmExTgt) + '</b> 使用';
      /* v272：改票结果只在任务牌组后的括号里出现一次，这里不再重复张数，避免同一轮有的显示有的不显示 */
      if (ex.feedbackRecorded) {
        h += '<br>口述改变：<b>' + escAttr(excaliburDirectionLabel(ex.claimedDirection)) + '</b>';
        if (ex.feedbackRound !== null && ex.feedbackRound !== undefined) {
          h += '　<span class="rm-tl-when">第 ' + (ex.feedbackRound + 1) + ' 轮发言记录</span>';
        }
        if (ex.feedbackSpeaker !== null && ex.feedbackSpeaker !== undefined) {
          h += '　<span class="rm-tl-when">发言人 ' + escAttr(playerLabel(ex.feedbackSpeaker)) + '</span>';
        }
      } else if (m && m.result) {
        h += '<br><span class="rm-tl-when">本轮未记录口述改变方向</span>';
      } else {
        h += '<br><span style="color:var(--r3-orange)">待持剑者反馈改变方向</span>';
      }
    } else {
      h += '；<span style="color:var(--r3-orange)">待持剑者确认是否使用</span>';
    }
    if (ex.note) h += '<br>备注：' + escAttr(ex.note);
    h += '</div></div>';
  }
  h += '</div>';

  /* ---------- 6.5 兰斯洛特反转（v268 新增：回合回放此前缺本段，看不到反转记录） ---------- */
  var _ldrR = state.lancelotDrawResults || [];
  var _hasDrawR = (state.lancelotDrawRounds || []).indexOf(r) >= 0;
  if (!_hasDrawR && r > 0 && r < _ldrR.length && _ldrR[r] !== null && _ldrR[r] !== undefined) _hasDrawR = true;
  h += '<div class="rm-sec"><div class="rm-sec-t">兰斯洛特</div>';
  if (!_hasDrawR) {
    h += '<div class="rm-empty">本回合无抽牌记录</div>';
  } else {
    var _flipR = !!(state.lancelotRoundFlips && state.lancelotRoundFlips[r]);
    h += '<div class="rm-tl-item"><span class="rm-tl-dot"></span><div class="rm-tl-body">第 ' + (r + 1) + ' 轮任务结束后抽牌：<b>'
      + (_flipR ? '反转（阵营互换）' : '未反转（无变化）') + '</b></div></div>';
  }
  h += '</div>';

  /* ---------- 7. 票型汇总（原「票型看板」内容并入此处） ---------- */
  h += '<div class="rm-sec"><div class="rm-sec-t">票型汇总</div>';
  if (!attempts.length) {
    h += '<div class="rm-empty">本回合还没有投票记录</div>';
  } else {
    h += '<table class="rm-table"><thead><tr>'
      + '<th>组队</th><th>队长</th><th>赞成</th><th>反对</th><th>未投</th><th>结论</th>'
      + '</tr></thead><tbody>';
    for (var e = 0; e < attempts.length; e++) {
      var at4 = attempts[e];
      var sp4 = rmVoteSplit(at4.votes, pc);
      var ok4 = sp4.approve.length > Math.floor(pc / 2);
      h += '<tr>'
        + '<td>第' + (e + 1) + '次</td>'
        + '<td class="rm-name">' + (at4.leader !== null && at4.leader !== undefined ? escAttr(playerLabel(at4.leader)) : '—') + '</td>'
        + '<td class="ok">' + sp4.approve.length + '</td>'
        + '<td class="bad">' + sp4.reject.length + '</td>'
        + '<td>' + sp4.pending.length + '</td>'
        + '<td class="' + (at4.pending ? '' : (ok4 ? 'ok' : 'bad')) + '">'
        + (at4.pending ? '待确认' : (ok4 ? '通过' : '未通过')) + '</td>'
        + '</tr>';
    }
    h += '</tbody></table>';
    if (m.result) {
      var _rmFin3 = missionFinalSuccess(m);
      h += '<div class="rm-tl-item" style="margin-top:6px"><span class="rm-tl-dot ' + (_rmFin3 ? 'ok' : 'no') + '"></span><div class="rm-tl-body">';
      /* v270/v272：失败票一律取剑改完后的净数（新记录结算已扣减，旧记录由 missionEffectiveFailCount 扣，避免二次扣减） */
      var _rmNet3 = missionEffectiveFailCount(m);
      h += '任务票：<b>' + (_rmFin3 ? '成功' : '失败') + '</b>（失败票 ' + _rmNet3 + ' 张）';
      /* v272：剑说明一句话，跟在结果括号后；v276：发车带剑没使用也要标出来 */
      var _rmEx3 = excalNoteText(m, r);
      if (!_rmEx3) _rmEx3 = excalUnusedText(m, r);
      if (_rmEx3) h += '<span class="sv-tiles-excal">（' + escAttr(_rmEx3) + '）</span>';
      if (_rmNet3 > 0) h += '<br>失败票：' + failVotersInnerHTML(m);
      h += '</div></div>';
    }
  }
  h += '</div>';

  return h;
}

function buildReplayTimeline() {
  var container = document.getElementById('replay-timeline');
  if (!container) return;

  var pc = state.playerCount;
  var h = '';

  // 遍历所有轮次和事件
  for (var r = 0; r <= state.currentRound; r++) {
    var m = state.missions[r];
    if (!m) continue;

    // 组队尝试
    var attempts = m.launchAttempts || [];
    for (var a = 0; a < attempts.length; a++) {
      var att = attempts[a];
      var attApproves = 0;
      for (var k = 0; k < pc; k++) { if (att.votes[k] === 'approve') attApproves++; }
      var launched = attApproves > Math.floor(pc / 2);
      var approveList = [], rejectList = [];
      for (var k = 0; k < pc; k++) {
        if (att.votes[k] === 'approve') approveList.push(playerLabel(k));
        else rejectList.push(playerLabel(k));
      }

      h += '<div class="replay-event-card round-event' + (launched ? ' att-passed' : '') + '">';
      h += '<div class="replay-event-header">';
      h += '<span class="replay-event-title">第' + (r + 1) + '轮 · 第' + (a + 1) + '次组队</span>';
      h += '<span class="replay-event-time">队长：' + playerLabel(m.leader) + '</span>';
      h += '</div>';
      h += '<div class="replay-event-body">';
      h += '<p>队伍：' + (m.team || []).map(function(i) { return playerLabel(i); }).join('、') + '</p>';
      h += '<p>投票结果：' + (launched ? '<span style="color:var(--green-bright)">组队成功</span>' : '<span style="color:var(--red-bright)">组队未通过</span>') + '（赞成 ' + attApproves + ' / 反对 ' + (pc - attApproves) + '）</p>';
      // v253-本地：每一次组队都显示该次持剑者；被否决/未发车也要体现
      if (att.ex && att.ex.holderName) {
        var _rxTxt = '剑 ' + (numLabelOf(att.ex.holderName) || att.ex.holderName);
        if (launched) {
          if (att.ex.used === true) _rxTxt += ' → ' + (numLabelOf(att.ex.targetName) || '?号') + ' 已用';
          /* v277：组队段不再写「未用」；发车带剑没使用改由任务牌组后的括号标注 */
        }
        /* v261：未发车不再追加任何文字 */
        h += '<p>持剑：<strong>' + escapeHtml(_rxTxt) + '</strong></p>';
      }

      h += '<div class="vote-seq">';
      h += voteSeqRow('approve', '赞成(' + approveList.length + '人)', approveList, 'replay-vote-name');
      h += voteSeqRow('reject', '反对(' + rejectList.length + '人)', rejectList, 'replay-vote-name');
      h += '</div>';
      h += '</div></div>';
    }

    // 任务结果
    if (m.result) {
      h += '<div class="replay-event-card round-event">';
      h += '<div class="replay-event-header">';
        h += '<span class="replay-event-time">第' + (r + 1) + '轮</span>';
      h += '<span class="replay-event-time">队长：' + playerLabel(m.leader) + '</span>';
      h += '</div>';
      h += '<div class="replay-event-body">';
      h += '<p>队伍：' + (m.team || []).map(function(i) { return playerLabel(i); }).join('、') + '</p>';
      var _rplFin = missionFinalSuccess(m);
      var resultColor = _rplFin ? 'var(--green-bright)' : 'var(--red-bright)';
      var resultText = _rplFin ? '成功' : missionFailLabel(m);
      h += '<p>结果：<strong style="color:' + resultColor + '">' + resultText + '</strong>';
      /* v272：结果行只写王者之剑改完后的最终结果；剑说明以括号形式跟在结果后面
         v276：发车带剑没使用 → 同一括号补「剑在N号：未使用」（不影响「全票通过」判定） */
      var _rplNet = missionEffectiveFailCount(m);
      var _rplExcal = excalNoteText(m, r);
      var _rplIdle = _rplExcal ? '' : excalUnusedText(m, r);
      if (_rplFin && _rplNet > 0) {
        h += '（含' + _rplNet + '张失败票）';
      } else if (_rplFin && !_rplExcal) {
        h += '（全票通过）';
      }
      if (_rplExcal) h += '<span class="sv-tiles-excal">（' + escAttr(_rplExcal) + '）</span>';
      else if (_rplIdle) h += '<span class="sv-tiles-excal">（' + escAttr(_rplIdle) + '）</span>';
      h += '</p>';
      h += '</div></div>';
    }

    // 湖中女神事件
    // v266：湖女按「第几次查验」固定归属
    var ladyRecords = [];
    for (var _lri = 0; _lri < (state.ladyCheckHistory || []).length; _lri++) {
      var _lrr = state.ladyCheckHistory[_lri];
      if (_lrr && ladyRoundIdxBySeq(_lri) === r) ladyRecords.push(_lrr);
    }
    if (ladyRecords.length > 0) {
      for (var li = 0; li < ladyRecords.length; li++) {
        var lr = ladyRecords[li];
        h += '<div class="replay-event-card lady-event">';
        h += '<div class="replay-event-header">';
        h += '<span class="replay-event-title">湖中女神验人</span>';
      h += '<span class="replay-event-time">第' + (r + 1) + '轮</span>';
        h += '</div>';
        h += '<div class="replay-event-body">';
        h += '<p>' + playerLabel(lr.holder) + ' 查看了 ' + playerLabel(lr.target) + ' 的身份牌</p>';
        h += '<p>结果声明：<strong>' + ladyClaimLabel(lr.result) + '</strong></p>';
        if (lr.note) h += '<p style="color:var(--text-dim);font-size:12px">备注：' + escapeHtml(lr.note) + '</p>';
        h += '</div></div>';
      }
    }

    // 兰斯洛特翻转
    var exRec = getExcaliburRecord(r);
    if (exRec && (exRec.used === true || exRec.used === false)) {
      h += '<div class="replay-event-card excalibur-event">';
      h += '<div class="replay-event-header">';
        h += '<span class="replay-event-title">兰斯洛特翻转</span>';
        h += '<span class="replay-event-time">第' + (r) + '轮后抽取</span>';
      h += '</div>';
      h += '<div class="replay-event-body">';
      h += '<p>持剑者：' + playerLabel(exRec.holder) + '</p>';
      if (exRec.used) {
        h += '<p>对 <strong>' + playerLabel(exRec.target) + '</strong> 使用</p>';
        if (exRec.claimedDirection) h += '<p>声称改变方向：' + excaliburDirectionLabel(exRec.claimedDirection) + '</p>';
      } else {
        h += '<p>未使用</p>';
      }
      h += '</div></div>';
    }

    // 兰斯洛特翻转
    if (r > 0 && r < (state.lancelotDrawResults || []).length) {
      var drew = state.lancelotDrawResults[r];
      if (drew !== null && drew !== undefined) {
        h += '<div class="replay-event-card flip-event">';
        h += '<div class="replay-event-header">';
        h += '<span class="replay-event-title">兰斯洛特翻转</span>';
        h += '<span class="replay-event-time">第' + (r) + '轮后抽取</span>';
        h += '</div>';
        h += '<div class="replay-event-body">';
        h += '<p>结果：<strong style="color:' + (drew ? 'var(--orange)' : 'var(--text-dim)') + '">' + (drew ? '反转' : '未反转') + '</strong></p>';
        h += '</div></div>';
      }
    }
  }

  // 刺客刺杀
  if (state.assassinTarget !== null) {
    h += '<div class="replay-event-card assassin-event">';
    h += '<div class="replay-event-header">';
    h += '<span class="replay-event-title">刺客刺杀</span>';
    h += '</div>';
    h += '<div class="replay-event-body">';
    h += '<p>刺杀目标：<strong>' + playerLabel(state.assassinTarget) + '</strong></p>';
    if (state.winner === 'evil') {
      h += '<p style="color:var(--red-bright)">刺杀成功，反方获胜</p>';
    } else if (state.winner === 'good') {
      h += '<p style="color:var(--green-bright)">刺杀失败，好人方获胜</p>';
    }
    h += '</div></div>';
  }

  container.innerHTML = h || '<p style="color:var(--text-dim);text-align:center;padding:20px">暂无复盘数据</p>';
}

// 尝试获取玩家阵容，优先从结束页 DOM 读取，其次从 knownIdentities
function getPlayerFaction(idx) {
  // 方法1：从结束页身份选择下拉框读取
  var sel = document.getElementById('end-role-' + idx);
  if (sel && sel.value) {
    var role = sel.value;
    if (ROLE_CATEGORY[role] === 'good') return 'good';
    if (ROLE_CATEGORY[role] === 'evil') return 'evil';
    return 'neutral';
  }
  // 方法2：从 knownIdentities 读取
  var known = state.knownIdentities && state.knownIdentities[idx];
  if (known) {
    if (ROLE_CATEGORY[known] === 'good') return 'good';
    if (ROLE_CATEGORY[known] === 'evil') return 'evil';
    return 'neutral';
  }
  return 'unknown';
}

function getFactionColor(faction) {
  if (faction === 'good')  return { fill: '#4a90d9', bg: 'rgba(74,144,217,0.15)', text: '#2d6eb0' };
  if (faction === 'evil')  return { fill: '#c44a4a', bg: 'rgba(196,74,74,0.15)', text: '#9e2e2e' };
  if (faction === 'neutral') return { fill: '#8a8070', bg: 'rgba(138,128,112,0.12)', text: '#5a5246' };
  return { fill: '#8a8070', bg: 'rgba(138,128,112,0.08)', text: '#5a5246' };
}

/* v247：旧全局「复盘回放」弹窗 DOM 已移除（改为点击顶部回合数字的回合详情弹窗）。
   本函数保留但不再被调用，仅做双重点防护，避免历史调用链引用已删除 DOM 时抛错。 */
function drawReplayChart() {
  var canvas = document.getElementById('replay-chart-canvas');
  var wrap = document.getElementById('replay-chart-container');
  if (!canvas || !wrap) return;

  var rt = state.roundTendencies || [];
  if (rt.length === 0) {
    document.getElementById('replay-chart-container').style.display = 'none';
    return;
  }

  document.getElementById('replay-chart-container').style.display = 'block';
  var pc = state.playerCount;

  // 构建轮次标签（去重合并）
  var rounds = [];
  var seenLabels = {};
  for (var i = 0; i < rt.length; i++) {
    var snap = rt[i];
    var r = (snap.r !== undefined) ? snap.r : i;
    var a = (snap.a !== undefined && snap.a > 0) ? snap.a : 0;
    var label = a > 0 ? 'R' + (r + 1) + '-' + a : 'R' + (r + 1);
    var key = 'r' + r + 'a' + a;
    if (!seenLabels[key]) {
      seenLabels[key] = true;
      rounds.push({ label: label, r: r, a: a, idx: i });
    }
  }
  var numRounds = rounds.length;

  // 大尺寸 Canvas
  var ROW_H = 62;
  var LEFT_MARGIN = 100;
  var RIGHT_MARGIN = 24;
  var TOP_MARGIN = 44;
  var BOTTOM_MARGIN = 36;
  var COL_GAP = 12;

  var chartW = Math.max(700, numRounds * 100);
  var chartH = TOP_MARGIN + pc * ROW_H + BOTTOM_MARGIN;

  canvas.width = (LEFT_MARGIN + chartW + RIGHT_MARGIN) * 2;
  canvas.height = chartH * 2;
  canvas.style.width = (LEFT_MARGIN + chartW + RIGHT_MARGIN) + 'px';
  canvas.style.height = chartH + 'px';

  var ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // 白色背景
  ctx.fillStyle = '#faf8f2';
  ctx.fillRect(0, 0, LEFT_MARGIN + chartW + RIGHT_MARGIN, chartH);

  // 标题
  ctx.fillStyle = '#333';
  ctx.font = 'bold 15px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText('玩家倾向值变化', (LEFT_MARGIN + chartW) / 2, 28);

  // 辅助：每列中心 X
  var colW = (chartW - COL_GAP * (numRounds - 1)) / numRounds;
  function colX(ci) { return LEFT_MARGIN + ci * (colW + COL_GAP) + colW / 2; }

  // 列头（轮次标签）
  ctx.fillStyle = '#666';
  ctx.font = '12px system-ui';
  ctx.textAlign = 'center';
  for (var ci = 0; ci < numRounds; ci++) {
    ctx.fillText(rounds[ci].label, colX(ci), TOP_MARGIN - 8);
  }

  // 每行玩家
  for (var p = 0; p < pc; p++) {
    var rowY = TOP_MARGIN + p * ROW_H;
    var faction = getPlayerFaction(p);
    var fc = getFactionColor(faction);

    // 玩家名（左标签）
    if (p % 2 === 0) {
      ctx.fillStyle = 'rgba(0,0,0,0.02)';
      ctx.fillRect(LEFT_MARGIN, rowY, chartW, ROW_H);
    }

    // 玩家名（左标签）
    ctx.fillStyle = fc.text;
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'right';
    var name = state.playerNames[p] || ('P' + (p + 1));
    // 截断过长名字
    if (name.length > 6) name = name.substring(0, 5) + '..';
    ctx.fillText(name, LEFT_MARGIN - 10, rowY + ROW_H / 2 + 4);

    // 每列绘制条形 + 数值
    for (var ci = 0; ci < numRounds; ci++) {
      var rIdx = rounds[ci].idx;
      var snap = rt[rIdx];
      var v = snap.v || snap;
      var score = (typeof v === 'object' && v[p] !== undefined) ? v[p] : 50;
      var cx = colX(ci);

      // 背景条（浅灰底）
      var barMaxW = colW - 8;
      var barH = 18;
      var barY = rowY + ROW_H / 2 - barH / 2;
      var barX = cx - barMaxW / 2;

      ctx.fillStyle = '#e8e4da';
      ctx.beginPath();
      roundRect(ctx, barX, barY, barMaxW, barH, 4);
      ctx.fill();

      // 倾向值填充条
      var fillW = Math.max(4, (score / 100) * barMaxW);
      ctx.fillStyle = fc.fill;
      ctx.beginPath();
      roundRect(ctx, barX, barY, fillW, barH, 4);
      ctx.fill();

        // 数值显示在条内右侧
      ctx.fillStyle = fc.text;
      ctx.font = 'bold 11px system-ui';
      ctx.textAlign = 'center';
      var numX = barX + fillW + 4;
      if (fillW > barMaxW * 0.6) {
        // 数值显示在条内右侧
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'right';
        numX = barX + fillW - 5;
      }
      ctx.fillText(String(score), numX, barY + barH / 2 + 4);

      // 如果是有多次尝试的轮次（连续拒绝），在条上方加小圆点标记区别
      if (rounds[ci].a > 1) {
        ctx.fillStyle = '#999';
        ctx.beginPath();
        ctx.arc(cx, barY - 6, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 行底部分隔线
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(LEFT_MARGIN, rowY + ROW_H);
    ctx.lineTo(LEFT_MARGIN + chartW, rowY + ROW_H);
    ctx.stroke();
  }

  // 底部图例
  var legendY = TOP_MARGIN + pc * ROW_H + 16;
  var legends = [
    { label: '好人方', color: '#4a90d9' },
    { label: '反派方', color: '#c44a4a' },
    { label: '中立/未知', color: '#8a8070' }
  ];
  ctx.font = '11px system-ui';
  var legendX = LEFT_MARGIN;
  for (var li = 0; li < legends.length; li++) {
    ctx.fillStyle = legends[li].color;
    ctx.beginPath();
    ctx.arc(legendX + 5, legendY - 3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#666';
    ctx.textAlign = 'left';
    ctx.fillText(legends[li].label, legendX + 16, legendY);
    legendX += 90;
  }
}

// 圆角矩形辅助函数
function roundRect(ctx, x, y, w, h, r) {
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

/* ==================== HISTORY DETAIL MODAL ==================== */
function getPlayerFaction(role) {
  if (GOOD_ROLES.indexOf(role) !== -1) return 'good';
  if (EVIL_ROLES.indexOf(role) !== -1) return 'evil';
  if (NEUTRAL_ROLES.indexOf(role) !== -1) return 'neutral';
  return 'neutral';
}

function closeHistoryModal() {
  var overlay = document.getElementById('hci-modal-overlay');
  if (overlay) overlay.remove();
}

/* v263：历史详情 HTML 构建抽成独立函数——历史详情弹窗、历史截图、游戏中途截图三处共用同一份 DOM/CSS，
   图片不再是手绘 canvas 的另一套口径，真正做到「截图和记录一模一样」。
   opts.hideIdentities：进行中对局不展示身份；opts.forImage：出图时去掉删除/关闭/底部按钮；
   opts.liveBadge：顶部加「进行中」徽标。 */
/* v280：对局记录「身份」区前面加一枚简易的 5 轮任务结果标志（方案 C · 圆点勾叉）
   绿勾 = 该轮成功、红叉 = 该轮失败、灰虚圆 = 该轮未进行（本轮只打到第 N 轮就结束）。
   结果口径与「任务回顾」完全一致，取 missionFinalSuccess（即王者之剑改完后的最终结果）。 */
function historyRoundDotsHTML(rec) {
  if (!rec) return '';
  var ms = rec.missions || [];
  var cap = recEnteredRoundLimit(rec);
  var okN = 0, badN = 0, dots = '';
  for (var i = 0; i < 5; i++) {
    var m = ms[i] || null;
    var entered = (cap >= 0 && i <= cap);
    if (entered && m && m.result) {
      if (missionFinalSuccess(m, rec)) {
        okN++;
        dots += '<span class="rd ok" title="第' + (i + 1) + '轮 · 成功">&#10003;</span>';
      } else {
        badN++;
        dots += '<span class="rd bad" title="第' + (i + 1) + '轮 · 失败">&#10007;</span>';
      }
    } else {
      dots += '<span class="rd na" title="第' + (i + 1) + '轮 · 未进行">' + (i + 1) + '</span>';
    }
  }
  return '<div class="hci-round-dots">' + dots + '</div>';
}

/* v280b：胜负汇总文案「3 成 1 败」，与「好人方胜」同排显示 */
function historyRoundSummaryHTML(rec) {
  if (!rec) return '';
  var ms = rec.missions || [];
  var cap = recEnteredRoundLimit(rec);
  var okN = 0, badN = 0;
  for (var i = 0; i < 5; i++) {
    var m = ms[i] || null;
    if (cap >= 0 && i <= cap && m && m.result) {
      if (missionFinalSuccess(m, rec)) okN++; else badN++;
    }
  }
  if (!okN && !badN) return '';
  var parts = [];
  if (okN) parts.push(okN + ' 成');
  if (badN) parts.push(badN + ' 败');
  return '<span class="hci-round-sum">' + parts.join(' ') + '</span>';
}

function buildHistoryModalHtml(rec, hKey, opts) {
  opts = opts || {};
  /* v277：游戏进行中的截图（hideIdentities / liveBadge）不标任务成功失败牌的座位号 */
  var _liveNoSeat = !!(opts.hideIdentities || opts.liveBadge);
  var _hKey = (hKey === null || hKey === undefined) ? '' : String(hKey);
  var winnerColor = rec.winner === 'good' ? 'good' : 'evil';
  /* v263：进行中（未决出胜负）不显示胜负徽标，改由顶部「进行中」标记表达 */
  var winnerLabel = rec.winner === 'good' ? '好人方胜' : (rec.winner === 'evil' ? '反方胜' : '');

  // Build duration
  var durStr = '';
  if (rec.startTime && rec.endTime) {
    var durMin = Math.round((new Date(rec.endTime.replace(' ', 'T')) - new Date(rec.startTime.replace(' ', 'T'))) / 60000);
    if (durMin > 0) durStr = durMin + '分钟';
  }

  var h = '';
  h += '<div class="hci-modal">';

  /* v280：顶部大标题「阿瓦隆对局复盘」（参考截图样式；截图/历史详情一致） */
  /* v280e：标题条改为「标题 + 右上胜负徽标 + 操作按钮」同排；基础信息移入下方 2×2 标签网格 */
  h += '<div class="hci-modal-title-bar">';
  h += '<span class="hci-modal-title-text">阿瓦隆对局复盘</span>';
  if (winnerLabel) h += '<span class="hci-modal-title-badge ' + winnerColor + '">' + (rec.winner === 'good' ? '好人方胜利' : '反方胜利') + '</span>';
  if (opts.liveBadge) h += '<span class="hci-modal-title-badge live">进行中</span>';
  /* v289：进行中截图的局次——只按历史记录推算（今日已保存局数 + 1），不再依赖开局自增计数 */
  if (opts.liveBadge) {
    var _gtText = liveTodayGameText();
    if (_gtText) h += '<span class="hci-modal-title-badge game-no">' + _gtText + '</span>';
  }
  if (!opts.forImage) {
    h += '<div class="hci-modal-title-ops">';
    h += '<button class="hci-modal-del-btn" onclick="deleteGameRecord(\'' + _hKey + '\')" title="删除">删除</button>';
    h += '<button class="hci-modal-close panel-close" onclick="closeHistoryModal()">&times;</button>';
    h += '</div>';
  }
  h += '</div>';

  /* v291：历史对局截图在「阿瓦隆对局复盘」下一行显示该局所属日期的局次
     （今日第X局 / 当日第X局），字体与标题一致；进行中截图仍用标题栏内的徽标，不重复显示 */
  if (opts.forImage && !opts.liveBadge) {
    var _hgnText = historyGameNoText(rec);
    if (_hgnText) h += '<div class="hci-modal-title-sub">' + _hgnText + '</div>';
  }

  /* v280e：基础信息改为参考截图的 2×2 带标签网格（时间 / 人数 / 时长 / 结果） */
  var _timeText = (rec.date || '--') + (rec.startTime ? ' ' + rec.startTime.slice(11, 16) : '');
  var _resultText = winnerLabel || (opts.liveBadge ? '进行中' : '--');
  h += '<div class="hci-kv-grid">';
  h += '<div class="hci-kv"><span class="hci-kv-k">时间</span><span class="hci-kv-v">' + _timeText + '</span></div>';
  h += '<div class="hci-kv"><span class="hci-kv-k">人数</span><span class="hci-kv-v">' + (rec.playerCount || '?') + ' 人</span></div>';
  h += '<div class="hci-kv"><span class="hci-kv-k">时长</span><span class="hci-kv-v">' + (durStr || '--') + '</span></div>';
  h += '<div class="hci-kv"><span class="hci-kv-k">结果</span><span class="hci-kv-v' + (winnerLabel ? ' ' + winnerColor : '') + '">' + _resultText + '</span></div>';
  h += '</div>';

  /* v280f：5 轮圆点 + 「N 成 N 败」回到「身份」标题行内联（方案 C 原型 .pv-sec 结构），不再独占一行 */
  var _sumHtml = (opts.hideIdentities || opts.liveBadge) ? '' : historyRoundSummaryHTML(rec);
  var _dotsHtml = (opts.hideIdentities || opts.liveBadge) ? '' : historyRoundDotsHTML(rec);

  // --- Body ---
  h += '<div class="hci-modal-body">';

  // a) Basic info —— v280e：已上移到顶部 2×2 标签网格，body 不再重复渲染

  // b) Identity panel
  if (!opts.hideIdentities && rec.identities && rec.identities.length > 0) {
    h += '<div>';
    /* v280f：身份标题行内联 5 枚圆点 + 汇总（与方案 C 一致：身份 ▸ ✓✓✗✓5  3 成 1 败） */
    if (_dotsHtml || _sumHtml) {
      h += '<div class="hci-marks-row">';
      h += _dotsHtml;
      h += _sumHtml;
      h += '</div>';
    }
    h += '<div class="hci-modal-section-title hci-sec-title-line">身份</div>';
    /* v280f：身份卡按「一行 3 个」排列，卡内竖向两行（姓名 / 角色），保证窄屏不挤 */
    h += '<div class="hci-id-grid">';
    for (var j = 0; j < rec.identities.length; j++) {
      var id = rec.identities[j];
      var faction = getPlayerFaction(id.role || '');
      // v252：身份卡不再挂「变节」浮标，变节信息统一落到「任务回顾」对应回合
      var roleText = id.role || '--';
      h += '<div class="hci-id-card ' + faction + '">';
      h += '<span class="hci-id-no">' + (id.index != null ? (id.index + 1) : (j + 1)) + '</span>';
      h += '<span class="hci-id-main">';
      h += '<span class="hci-id-name">' + id.name + '</span>';
      h += '<span class="hci-id-role">' + roleText + '</span>';
      h += '</span>';
      h += '</div>';
    }
    h += '</div></div>';
  }

  // c) Mission review（湖中女神 / 王者之剑 / 挡刀统一按回合集中在任务卡内展示）
  var _evChips = roundEventChips(rec);
  var _evLegacyHtml = '';
  if (_evChips.legacy.length > 0) {
    /* v262-本地：旧记录（无逐轮事件数据）里的剑 / 反转，改用与新局尾部事件完全相同的分组行渲染
       （剑行 → 反转行），去掉原先橙底虚线「旧记录」提示框，让 12月6日等旧局与新局视觉一致。
       湖女仍不在此处渲染（无回合归属的湖女由下方「湖中女神」段落统一展示，避免重复）。
       仍然不伪造轮次归属。 */
    var _lgSword = [], _lgFlip = [];
    for (var _lgi = 0; _lgi < _evChips.legacy.length; _lgi++) {
      var _lgt = _evChips.legacy[_lgi] || {};
      if (_lgt.kind === 'sword') _lgSword.push(_lgt);
      else if (_lgt.kind === 'flip') _lgFlip.push(_lgt);
    }
    var _lgRows = '';
    /* v329：旧记录里那条「王者之剑」行不再渲染（用剑情况只看组队行上的剑标记与牌组后括号），
       反转行保留，不再有剑行压在它上面。 */
    if (_lgFlip.length) {
      _lgRows += '<div class="hci-ev-row hci-ev-row-flip">';
      for (var _lf2 = 0; _lf2 < _lgFlip.length; _lf2++) _lgRows += evChipHTML(_lgFlip[_lf2], _hKey);
      _lgRows += '</div>';
    }
    if (_lgRows) _evLegacyHtml = '<div class="hci-mission-events">' + _lgRows + '</div>';
  }
  if (rec.missions && rec.missions.length > 0) {
    h += '<div>';
    h += '<div class="hci-modal-section-title">任务回顾</div>';
    h += _evLegacyHtml;
    h += '<div class="hci-mission-list">';
    // v267：只显示本局真正进入过的轮次（例如只打到第3轮，就不再显示第4-5轮）
    var _capMi = recEnteredRoundLimit(rec);
    // v267：拍刀（反方刺杀）发生的轮次，需要在「任务回顾」里明确标注
    var _aszRound = (rec.assassinFromMission === true && rec.assassinAfterRound != null)
      ? parseInt(rec.assassinAfterRound, 10) : -1;
    if (isNaN(_aszRound)) _aszRound = -1;
    // v289：进行中记录/截图要把「当前正在进行的这一轮」也渲染出来（未结算轮出待定牌组），
    // 否则当轮整段消失，看起来就像「卡牌没显示颜色」。
    var _liveCurMi = (opts.liveBadge && rec.currentRound !== undefined && rec.currentRound !== null)
      ? parseInt(rec.currentRound, 10) : -1;
    if (isNaN(_liveCurMi)) _liveCurMi = -1;
    for (var mi = 0; mi < rec.missions.length; mi++) {
      if (_capMi >= 0 && mi > _capMi) break;   // v267：未进入的轮次不显示
      var m = rec.missions[mi];
      var _fRound = evMissionRoundKey(m, mi);
      var _mChips = _evChips.byRound[_fRound] || null;
      var _isCutRound = (_aszRound === mi);
      if (!m.result && (!m.launchAttempts || m.launchAttempts.length === 0) && !(_mChips && _mChips.length) && !_isCutRound && !(_liveCurMi === mi && m.team && m.team.length)) continue;
      // v254-本地：剑 → 各自组队行后面；湖中女神 / 挡刀 → 本轮内容之后（挡刀排在湖女后面）
      // v255-本地：分组顺序固定为 剑（无组队归属的兜底）→ 湖中女神 → 反转（反转独占一行）
      var _swChips = [], _tailSword = [], _tailLady = [], _tailFlip = [], _allSwChips = [];
      if (_mChips && _mChips.length) {
        for (var _ci = 0; _ci < _mChips.length; _ci++) {
          var _ck = _mChips[_ci];
          if (_ck.kind === 'sword') _allSwChips.push(_ck);   // v259：含无组队归属的兜底剑，供「（剑对❶使用）」取值
          if (_ck.kind === 'sword' && _ck.attempt !== undefined && _ck.attempt !== null) _swChips.push(_ck);
          else if (_ck.kind === 'sword') _tailSword.push(_ck);
          else if (_ck.kind === 'lady') _tailLady.push(_ck);
          else _tailFlip.push(_ck);
        }
      }
      h += '<div class="hci-mission-card">';
      h += '<div class="hci-mission-round">';
      h += '第' + (mi + 1) + '轮';
      /* v257：轮次标题只留纯文字结果（绿色成功 / 红色失败），任务牌组移到该轮最后一次组队行下方 */
      /* v272：轮次标题只留「用剑之后」的最终结果，剑说明统一在任务牌组后的括号里 */
      if (missionFinalSuccess(m, rec)) {
        var _hciNetT = missionEffectiveFailCount(m, rec);
        h += ' <span style="color:var(--green-bright)">成功</span>';
        if (_hciNetT > 0) h += ' <span style="color:var(--text-dim)">（含' + _hciNetT + '张失败票）</span>';
      } else if (!m.result) {
        /* v289：进行中的当轮——结果还没出，不再误标「失败」，只标注进行中 */
        h += ' <span style="color:var(--text-dim)">进行中</span>';
      } else {
        h += ' <span style="color:var(--red-bright)">失败</span>';
        var _hciNetF = missionEffectiveFailCount(m, rec);
        if (_hciNetF > 0) h += ' <span style="color:var(--text-dim)">×' + _hciNetF + '</span>';
      }
      h += '</div>';
      if (m.launchAttempts && m.launchAttempts.length > 0) {
        for (var la = 0; la < m.launchAttempts.length; la++) {
          var att = m.launchAttempts[la];
          var isLast = (la === m.launchAttempts.length - 1);
          var appCnt = 0, rejCnt = 0;
          var approveVoters = [], rejectVoters = [];
          for (var vk in att.votes) {
            var voterIdx = resolvePlayerIdx(vk, rec.identities);
            if (voterIdx < 0) continue;
            if (att.votes[vk] === 'approve') { appCnt++; approveVoters.push(voterIdx); }
            else { rejCnt++; rejectVoters.push(voterIdx); }
          }
          // Build voter name lists
          var approveNames = approveVoters.map(function(vi) {
            for (var vti = 0; vti < rec.identities.length; vti++) {
              if (rec.identities[vti].index === vi) return (vi + 1) + '号';
            }
            return (vi + 1) + '号';
          });
          var rejectNames = rejectVoters.map(function(vi) {
            for (var vti = 0; vti < rec.identities.length; vti++) {
              if (rec.identities[vti].index === vi) return (vi + 1) + '号';
            }
            return (vi + 1) + '号';
          });
          var resIcon = '';
          if (isLast && m.result && missionFinalSuccess(m, rec)) resIcon = ' <span style="color:var(--green-bright)">&#10003;</span>';
          else if (isLast && m.result) resIcon = ' <span style="color:var(--red-bright)">&#10007;</span>';
          // v256：队长 → 队伍（座位号）/ 投票颜色 / 剑归属 / 发车与否，参考战报样式
          var leaderIdx = resolvePlayerIdx(att.leader, rec.identities);
          var leaderNum = (leaderIdx >= 0) ? (((rec.identities[leaderIdx].index != null ? rec.identities[leaderIdx].index : leaderIdx)) + 1) : null;
          var leaderLabel = (leaderIdx >= 0) ? (leaderNum + '号 ' + rec.identities[leaderIdx].name) : (att.leader || '');
          var _teamNums = [], _teamTips = {}, _voteMap = {}, _voteTips = {};
          var _allIdent = rec.identities || [];
          for (var _ti2 = 0; _ti2 < (att.team || []).length; _ti2++) {
            var _tx = resolvePlayerIdx(att.team[_ti2], rec.identities);
            if (_tx < 0) continue;
            var _tn = ((rec.identities[_tx].index != null ? rec.identities[_tx].index : _tx)) + 1;
            _teamNums.push(_tn);
            _teamTips[_tn] = _tn + '号 ' + rec.identities[_tx].name;
          }
          var _pcAll = parseInt(rec.playerCount, 10) || _allIdent.length;
          var _markVote = function (arr, val) {
            for (var _k = 0; _k < arr.length; _k++) {
              var _idx = arr[_k];
              var _idn = _allIdent[_idx] || {};
              var _num = ((_idn.index != null ? _idn.index : _idx)) + 1;
              _voteMap[_num] = val;
              _voteTips[_num] = _num + '号 ' + (_idn.name || '');
            }
          };
          _markVote(approveVoters, 'approve');
          _markVote(rejectVoters, 'reject');
          // 本次组队归属的王者之剑：挂在队伍行末尾
          var _swObj = null;
          for (var _swi = 0; _swi < _swChips.length; _swi++) {
            if (_swChips[_swi].attempt !== la) continue;
            var _swTxt = String(_swChips[_swi].text || '');
            /* v261：直接沿用 12-07 剑文案（「剑 3号 → 5号 已用」「剑 3号 未用」「剑 3号」），不再二次裁剪；
               未发车的剑只靠 noLaunch 标记做软态弱化，文本里不再出现「未发车」 */
            _swObj = {
              text: _swTxt,
              tip: _swTxt + (_swChips[_swi].tip ? '｜' + _swChips[_swi].tip : ''),
              soft: !!_swChips[_swi].noLaunch || /未发车/.test(_swTxt)
            };
            break;
          }
          var _passed = (appCnt > rejCnt);
          h += '<div class="hci-mission-attempt' + (_passed ? ' att-passed' : '') + '">';
          h += '<div class="sv-block">';
          h += svTeamRowHTML({
            turn: '第' + (la + 1) + '次',
            leaderNum: leaderNum,
            leaderTip: leaderLabel ? ('队长 ' + leaderLabel) : '',
            teamNums: _teamNums,
            teamTips: _teamTips,
            sword: _swObj,
            fate: _passed ? 'pass' : 'fail'
          });
          h += svVoteRowHTML({ pc: _pcAll, votes: _voteMap, tips: _voteTips });
          /* v257：去掉「投票 X赞成:Y反对」计数与展开名单——整排座位已用蓝/红表达投票 */
          if (isLast) {
            /* v272：用剑说明统一挂在牌组后的括号里（按本轮历史剑记录取，不串当前对局） */
            h += svMissionTilesHTML(m, _teamNums, { excalRound: mi, rec: rec, noSeat: _liveNoSeat });
          }
          h += '</div>';
          h += '</div>';
        }
      } else {
        h += '<div class="hci-mission-attempt">';
        h += svMissionTilesHTML(m, m.team, { idx: true, excalRound: mi, rec: rec, noSeat: _liveNoSeat });
        h += '</div>';
      }
      // v192：失败轮展示「谁打的失败」，格式「3号 鹭文、5号 阿弟」；旧记录未录入显示「—」
      // v194：保护轮等「成功但含失败票」的轮次单独用「保护轮 N 张失败票：…（未致失败）」展示，不与失败轮混淆
      // v259：票数已在任务牌上表达；只有确实记录了失败票归属时才展示名单，避免出现「失败票：—」
      /* v259：不再输出「失败票：…」文本行（用户口径：失败票不用显示）。
         失败票座位已由任务牌组里的红牌直接表达，名单信息不再重复成文字。 */
      /* v272：剑说明已并入任务牌组后的括号，这里不再单独占一行；只有在没用到剑时才补「失败卡」 */
      var _hciHasSword = !!excalNoteText(m, mi, rec);
      if (!_hciHasSword && missionFinalSuccess(m, rec) && (parseInt(m.shieldedFails, 10) || 0) > 0) {
        var lastAtt = m.launchAttempts && m.launchAttempts.length > 0 ? m.launchAttempts[m.launchAttempts.length - 1] : null;
        var evilNames = [];
        if (lastAtt && lastAtt.team && rec.identities) {
          var tArr = lastAtt.team.map(function(x) { return resolvePlayerIdx(x, rec.identities); }).filter(function(x) { return x >= 0; });
          for (var ei = 0; ei < tArr.length; ei++) {
            if (getPlayerFaction(rec.identities[tArr[ei]].role) === 'evil') evilNames.push(rec.identities[tArr[ei]].name);
          }
        }
        if (evilNames.length > 0) {
          h += '<div style="color:var(--red-bright);font-weight:600;margin-top:4px">失败卡：' + missionEffectiveFailCount(m, rec) + '张（' + evilNames.join('、') + '）</div>';
        }
      }
      // v329：剑行不再单列（用剑情况跟在组队行上），这里只剩湖中女神 → 反转
      if (_tailLady.length || _tailFlip.length) {
        h += '<div class="hci-mission-events">';
        if (_tailLady.length) {
          h += '<div class="hci-ev-row hci-ev-row-lady">';
          for (var _tl = 0; _tl < _tailLady.length; _tl++) h += evChipHTML(_tailLady[_tl], _hKey);
          h += '</div>';
        }
        if (_tailFlip.length) {
          h += '<div class="hci-ev-row hci-ev-row-flip">';
          for (var _tf = 0; _tf < _tailFlip.length; _tf++) h += evChipHTML(_tailFlip[_tf], _hKey);
          h += '</div>';
        }
        h += '</div>';
      }
      /* v267：拍刀轮明确写出「反方拍刀 · 本局在此终止」+「刺杀 N号 命中/未命中」，
         并说明后续轮次未进行；拍刀之前的游戏内容仍完整保留在上方各轮 */
      if (_isCutRound) {
        var _asTxt = '刺杀';
        var _asSeat = '';
        try {
          var _asIdx = (rec.assassinTarget != null && rec.assassinTarget !== '') ? resolvePlayerIdx(rec.assassinTarget, rec.identities) : -1;
          if (_asIdx >= 0) _asSeat = seatCrownNum(_asIdx + 1);
        } catch (e) { _asSeat = ''; }
        if (_asSeat) _asTxt += ' ' + _asSeat;
        if (rec.assassinSuccess === true) _asTxt += ' 命中';
        else if (rec.assassinSuccess === false) {
          _asTxt += ' 未命中';
          /* v275：未命中说明刺杀目标不是梅林，括号补出梅林座位号；进行中截图（hideIdentities）不剧透 */
          var _asMerlinSeat = opts.hideIdentities ? null : merlinSeatNumOf(rec);
          if (_asMerlinSeat) _asTxt += '（梅林 ' + seatCrownNum(_asMerlinSeat) + '）';
        }
        /* v267：任务回顾内同时明确「拍刀」与「刺杀」两个结论（刺杀另在下方段落保留完整说明） */
        h += '<div class="hci-mission-events"><div class="hci-ev-row hci-ev-row-flip">'
          + ('<span class="hci-flip-chip hci-ev-flip" style="background:#8B1D1D;color:#fff;font-weight:700"'
            + ' title="' + escAttr('反方在第' + (mi + 1) + '轮任务结束后拍刀，本局在此终止，后续轮次未进行') + '">'
            + '反方拍刀 · 本局在此终止</span>')
          + (_asSeat
            ? (' <span class="hci-flip-chip hci-ev-flip" style="background:#B3261E;color:#fff;font-weight:700"'
              + ' title="' + escAttr('拍刀刺杀结果') + '">' + escAttr(_asTxt) + '</span>')
            : '')
          + '</div></div>';
      }
      h += '</div>';
    }
    h += '</div></div>';
  }

  // d) 湖中女神：v266 起全部按「第几次查验」归入对应回合卡；仅当该局完全没有任务卡可挂时才降级成独立段落
  var _orphanLady = [];
  var _hasMissionCards = !!(rec.missions && rec.missions.length);
  if (!_hasMissionCards && rec.ladyCheckHistory) {
    for (var li = 0; li < rec.ladyCheckHistory.length; li++) {
      var _lc = rec.ladyCheckHistory[li];
      if (!_lc) continue;
      _orphanLady.push(_lc);
    }
  }
  if (_orphanLady.length > 0) {
    h += '<div>';
    h += '<div class="hci-modal-section-title">湖中女神验人</div>';
    for (var li2 = 0; li2 < _orphanLady.length; li2++) {
      var lc = _orphanLady[li2];
      var holderNum = (lc.holder != null) ? (lc.holder + 1) + '号 ' : '';
      var targetNum = (lc.target != null) ? (lc.target + 1) + '号 ' : '';
      var resultLabel = lc.result === 'good' ? '好人' : lc.result === 'evil' ? '反方' : (lc.result === 'skip' ? '不报' : (lc.result || '?'));
      var _orphanFixIdx = (rec.ladyCheckHistory && rec.ladyCheckHistory.indexOf) ? rec.ladyCheckHistory.indexOf(lc) : li2;
      h += '<div class="hci-detail-row">' + (holderNum || (numLabelOf(lc.holderName) + ' ')) + '查验 ' + (targetNum || (numLabelOf(lc.targetName) + ' ')) + '&#8594; <strong>' + resultLabel + '</strong>（旧记录未记录回合）'
        + '</div>';
    }
    h += '</div>';
  }

  // e) Identity marks
  if (rec.identityMarks && rec.identityMarks.length > 0) {
    h += '<div>';
    h += '<div class="hci-modal-section-title">身份标记</div>';
    for (var mkIdx = 0; mkIdx < rec.identityMarks.length; mkIdx++) {
      var mk = rec.identityMarks[mkIdx];
      var lvlLabel = mk.level === 'high' ? '高' : mk.level === 'mid' ? '中' : '低';
      h += '<div class="hci-detail-row">' + (mk.targetName || mk.target) + ' [' + lvlLabel + ']</div>';
    }
    h += '</div>';
  }

  // f) 王者之剑：已并入「任务回顾」各回合（chip，含未发车持剑者）；
  //    无法归到任务卡的记录走 _evLegacyHtml 降级展示，此处不再单独成段

  // g) 挡刀（阵营反转）不再单独成段，已随 roundEventChips 移入「任务回顾」对应回合
  if ((!rec.missions || rec.missions.length === 0) && _evLegacyHtml) {
    h += '<div>';
    h += '<div class="hci-modal-section-title">回合事件</div>';
    h += _evLegacyHtml;
    h += '</div>';
  }

  // h) Assassin
  if (rec.assassinTarget !== null && rec.assassinTarget !== undefined && rec.assassinTarget !== '') {
    /* v261：刺杀只显示座位号码（❶…），与新局任务牌/身份卡号码完全同口径；名字、第几轮只进 title */
    var _asTargetRaw = rec.assassinTarget;
    var _asNum = svSeatNumOf(_asTargetRaw, true);
    if (_asNum === null || isNaN(_asNum)) {
      var _asIdx = resolvePlayerIdx(_asTargetRaw, rec.identities);
      _asNum = (typeof _asIdx === 'number' && _asIdx >= 0) ? (_asIdx + 1) : null;
    }
    var _asSeatTxt = _asNum ? seatCrownNum(_asNum) : '—';
    /* v275：未命中时补出梅林座位号（只给号码，不给姓名）；进行中截图 hideIdentities 时不剧透 */
    var _asMerlinSeat2 = (rec.assassinSuccess !== true && !opts.hideIdentities) ? merlinSeatNumOf(rec) : null;
    var _asTip = '刺杀目标：' + _asTargetRaw
      + (rec.assassinAfterRound !== null && rec.assassinAfterRound !== undefined ? ('（第' + (rec.assassinAfterRound + 1) + '轮任务后）') : '')
      + (rec.assassinSuccess ? '，命中' : '，未命中')
      + (_asMerlinSeat2 ? ('，本局梅林为' + _asMerlinSeat2 + '号') : '');
    h += '<div>';
    h += '<div class="hci-modal-section-title">刺杀</div>';
    h += '<div class="hci-detail-row"><span class="hci-assassin-line" title="' + escAttr(_asTip) + '">刺杀　'
      + _asSeatTxt + '　'
      + (rec.assassinSuccess ? '<span style="color:var(--red-bright);font-weight:700">命中</span>' : '<span style="color:var(--green-bright);font-weight:700">未命中</span>')
      + (_asMerlinSeat2 ? '<span class="hci-assassin-merlin" style="color:var(--gold-light);font-weight:700">（梅林 ' + seatCrownNum(_asMerlinSeat2) + '）</span>' : '')
      + '</span></div></div>';
  }

  // Force ended info
  if (rec.forceEnded) {
    h += '<div>';
    h += '<div class="hci-modal-section-title">强制结束</div>';
    h += '<div class="hci-detail-row" style="color:var(--orange)">' + (rec.forceEndReason || '未知原因') + '</div>';
    h += '</div>';
  }

  h += '</div>'; // body

  // --- Footer ---
  if (!opts.forImage) {
  h += '<div class="hci-modal-footer">';
  h += '<button class="btn small primary" id="hci-screenshot-btn">生成截图</button>';
  // v245 本地：多人互评入口（生成截图右侧）
  h += '<button class="btn small" id="hci-rating-btn">评分</button>';
  h += '<button class="btn small" onclick="openHistoryEdit(\'' + _hKey + '\')">编辑记录</button>';
  h += '</div>';
  }

  h += '</div>'; // modal
  return h;
}

function openHistoryModal(ref) {
  var history = loadHistory();
  var idx = resolveHistoryIdx(ref, history);
  if (idx < 0) { toast('\u672a\u627e\u5230\u8be5\u6761\u8bb0\u5f55\uff08\u53ef\u80fd\u5df2\u88ab\u5220\u9664\uff09', 'warn'); return; }
  var recRaw = history[idx];
  var rec = normalizeRecord(recRaw);
  if (!rec) return;
  // v196：本条记录的唯一标识，供删除/编辑/截图等操作定位，不再依赖下标
  var _hKey = recKeyOf(recRaw) || String(idx);

  // v196：先移除已存在的同 id 弹窗（编辑器/详情共用 overlay），避免叠加后
  // getElementById 取到旧节点，导致保存后仍显示编辑器、关闭只关掉一层
  var _oldOv = document.getElementById('hci-modal-overlay');
  if (_oldOv && _oldOv.parentNode) _oldOv.parentNode.removeChild(_oldOv);

  var overlay = document.createElement('div');
  overlay.className = 'hci-modal-overlay';
  overlay.id = 'hci-modal-overlay';
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeHistoryModal();
  });

  var h = buildHistoryModalHtml(rec, _hKey);

  overlay.innerHTML = h;
  document.body.appendChild(overlay);

  // 截图按钮使用程序化事件绑定，避免内联 onclick 作用域问题
  var ssBtn = document.getElementById('hci-screenshot-btn');
  if (ssBtn) {
    ssBtn.addEventListener('click', function() {
      generateGameScreenshot(_hKey);
    });
  }
  var prBtn = document.getElementById('hci-rating-btn');
  if (prBtn) {
    prBtn.addEventListener('click', function() {
      openPeerRatingPanel(_hKey);
    });
  }
}

/* ==================== v245 本地：历史对局多人互评 START ==================== */
/* 数据结构：{ [recKeyOf(rec)]: { date, playerCount, players:[{idx,name}], scores:{ [评审人编号]: { [被评玩家编号]: number } } } }
   编号统一用 1-based（1号=第一位玩家），评审人与被评玩家共用同一套编号。 */
var PEER_RATINGS_KEY = 'peer_ratings_v1';
// reviewer=0 表示「尚未选择评审人」（整位清零后回到该状态），clearArm 记录已进入二次确认态的评审人编号
var _prState = { key: '', rec: null, entry: null, reviewer: 1, clearArm: 0 };

function prLoadAll() {
  try {
    var raw = localStorage.getItem(PEER_RATINGS_KEY);
    if (!raw) return {};
    var obj = JSON.parse(raw);
    return (obj && typeof obj === 'object') ? obj : {};
  } catch (e) { return {}; }
}

function prSaveAll(all) {
  try {
    localStorage.setItem(PEER_RATINGS_KEY, JSON.stringify(all || {}));
    return true;
  } catch (e) {
    try { toast('评分保存失败：本地存储不可用', 'error'); } catch (e2) { /* ignore */ }
    return false;
  }
}

function prPlayerCountOf(rec) {
  var n = 0;
  if (rec && rec.identities && rec.identities.length) n = rec.identities.length;
  if (!n && rec && rec.playerCount) n = parseInt(rec.playerCount, 10) || 0;
  if (!n) n = 10;
  if (n < 1) n = 1;
  if (n > 20) n = 20;
  return n;
}

function prPlayersOf(rec) {
  var list = [];
  if (rec && rec.identities && rec.identities.length) {
    for (var i = 0; i < rec.identities.length; i++) {
      var id = rec.identities[i] || {};
      var idx = (id.index !== null && id.index !== undefined && id.index !== '') ? (parseInt(id.index, 10) + 1) : (i + 1);
      list.push({ idx: idx, name: id.name || ('玩家' + idx) });
    }
    list.sort(function(a, b) { return a.idx - b.idx; });
  } else {
    var n = prPlayerCountOf(rec);
    for (var j = 1; j <= n; j++) list.push({ idx: j, name: '玩家' + j });
  }
  return list;
}

/* v252 修复：互评条目与历史记录身份绑定（健壮键）
   Bug：评审记录以 recKeyOf(rec) 为键写入，而该键会漂移——
        离线/未同步的记录是 u|<uuid> 或 f|<指纹>，云端同步回填 _sid 后变成 s|<sid>；
        云端合并还会给缺 _uuid 的旧记录随机生成 uuid（f|<指纹> → u|<uuid>）。
        键一变，旧键下的评分就读不到，面板显示「已录 0/N」+ 全「—」，用户即认为评分丢失。
   修复：条目内冗余存 _rec{sid,uuid,fp}；读取时先按当前键命中，未命中则按 uuid→sid→指纹
        反查旧条目，命中后迁移（并合并）到当前键，实现自动自愈。 */
function prRecordIds(rec) {
  var sid = '', uuid = '', fp = '';
  if (rec) {
    if (rec._sid !== undefined && rec._sid !== null && rec._sid !== '') sid = String(rec._sid);
    if (!sid && rec._supabaseId !== undefined && rec._supabaseId !== null && rec._supabaseId !== '') sid = String(rec._supabaseId);
    if (rec._uuid) uuid = String(rec._uuid);
  }
  try { fp = makeRecordKey(rec) || ''; } catch (e) { fp = ''; }
  return { sid: sid, uuid: uuid, fp: fp };
}

// 在全部条目里按记录身份反查旧键（仅在按当前键直接命中失败时调用）
function prFindEntryKeyByName(all, ids) {
  if (!all || !ids) return '';
  var ks = Object.keys(all), i, e, rid;
  if (ids.uuid) {
    for (i = 0; i < ks.length; i++) {
      e = all[ks[i]];
      if (!e || typeof e !== 'object') continue;
      rid = e._rec || {};
      if (rid.uuid && String(rid.uuid) === ids.uuid) return ks[i];
    }
  }
  if (ids.sid) {
    for (i = 0; i < ks.length; i++) {
      e = all[ks[i]];
      if (!e || typeof e !== 'object') continue;
      rid = e._rec || {};
      if (rid.sid && String(rid.sid) === ids.sid) return ks[i];
    }
  }
  // 指纹兜底：仅当两边都没有 sid/uuid 时才用（避免同日期同配置的不同对局被误合并）
  if (!ids.sid && !ids.uuid && ids.fp) {
    for (i = 0; i < ks.length; i++) {
      e = all[ks[i]];
      if (!e || typeof e !== 'object') continue;
      rid = e._rec || {};
      if (!rid.sid && !rid.uuid && rid.fp && String(rid.fp) === ids.fp) return ks[i];
    }
  }
  // 兼容旧版本写入的条目（无 _rec 字段）：键本身形如 u|<uuid> / s|<sid> / f|<指纹>，直接按键串反查
  if (ids.uuid) {
    for (i = 0; i < ks.length; i++) { if (ks[i] === 'u|' + ids.uuid) return ks[i]; }
  }
  if (ids.sid) {
    for (i = 0; i < ks.length; i++) { if (ks[i] === 's|' + ids.sid) return ks[i]; }
  }
  if (!ids.sid && !ids.uuid && ids.fp) {
    for (i = 0; i < ks.length; i++) { if (ks[i] === 'f|' + ids.fp) return ks[i]; }
  }
  return '';
}

// 同一条记录出现两个键时合并：分数逐玩家补空缺，确认标记取并集
function prMergeEntry(base, extra) {
  if (!extra || typeof extra !== 'object') return base;
  var out = base || {};
  if (!out.scores || typeof out.scores !== 'object') out.scores = {};
  var es = extra.scores || {};
  Object.keys(es).forEach(function(r) {
    var a = out.scores[r], b = es[r] || {};
    if (!a || typeof a !== 'object') { out.scores[r] = b; return; }
    Object.keys(b).forEach(function(pidx) {
      var va = a[pidx];
      var hasA = !(va === null || va === undefined || va === '');
      if (!hasA) a[pidx] = b[pidx];
    });
  });
  if (extra.confirmed && typeof extra.confirmed === 'object') {
    if (!out.confirmed || typeof out.confirmed !== 'object') out.confirmed = {};
    Object.keys(extra.confirmed).forEach(function(r) {
      if (extra.confirmed[r] === true) out.confirmed[r] = true;
    });
  }
  if (extra.lastRev && !out.lastRev) out.lastRev = extra.lastRev;
  if (!out.date && extra.date) out.date = extra.date;
  if (!out.playerCount && extra.playerCount) out.playerCount = extra.playerCount;
  if ((!out.players || !out.players.length) && extra.players && extra.players.length) out.players = extra.players;
  return out;
}

// 读取或补齐某局的互评条目（不落盘，由 prPersist 统一写入）
function prEntryOf(key, rec) {
  var all = prLoadAll();
  var ids = prRecordIds(rec);
  var e = all ? all[key] : null;
  var players = prPlayersOf(rec);
  var n = prPlayerCountOf(rec);
  if (!e || typeof e !== 'object') {
    // 键漂移自愈：按 uuid / sid / 指纹找回旧键下的评分，合并后迁到当前键
    var oldKey = prFindEntryKeyByName(all, ids);
    if (oldKey && oldKey !== key) {
      e = prMergeEntry(all[oldKey], all[key]);
      try { delete all[oldKey]; } catch (e0) { /* ignore */ }
      all[key] = e;
      prSaveAll(all);
    }
  }
  if (!e || typeof e !== 'object') e = {};
  // 始终把条目绑定到记录当前身份，供日后键再次变化时反查
  e._rec = { sid: ids.sid, uuid: ids.uuid, fp: ids.fp };
  if (!e.date) e.date = (rec && rec.date) ? rec.date : '';
  if (!e.playerCount) e.playerCount = n;
  if (!e.players || !e.players.length) e.players = players;
  if (!e.scores || typeof e.scores !== 'object') e.scores = {};
  prMigrateConfirmed(e);
  return e;
}

// 单个评审人的分数是否已经录满（对全部玩家都有有效分数）—— 仅作「能否确认」的前置条件
function prIsFilled(entry, reviewerIdx) {
  if (!entry || !entry.scores) return false;
  var sc = entry.scores[String(reviewerIdx)];
  if (!sc) return false;
  var ps = entry.players || [];
  if (!ps.length) return false;
  for (var i = 0; i < ps.length; i++) {
    var v = sc[String(ps[i].idx)];
    if (v === null || v === undefined || v === '') return false;
    if (isNaN(parseFloat(v))) return false;
  }
  return true;
}

// 旧数据兼容：条目没有 confirmed 字段时，按「老口径=已录满即已完成」迁移出确认标记（只改内存，随 prPersist 落盘）
function prMigrateConfirmed(entry) {
  if (!entry || typeof entry !== 'object') return entry;
  if (entry.confirmed && typeof entry.confirmed === 'object') return entry;
  var cf = {};
  var n = entry.playerCount || (entry.players || []).length;
  for (var r = 1; r <= n; r++) if (prIsFilled(entry, r)) cf[String(r)] = true;
  entry.confirmed = cf;
  return entry;
}

// 已完成 = 显式确认过 + 分数仍然录满（清零任意一位后自动失效，避免统计口径被污染）
function prIsConfirmed(entry, reviewerIdx) {
  if (!entry) return false;
  prMigrateConfirmed(entry);
  if (!entry.confirmed || entry.confirmed[String(reviewerIdx)] !== true) return false;
  return prIsFilled(entry, reviewerIdx);
}

// 兼容历史调用名：面板内外仍以「已完成」为唯一口径
function prIsDone(entry, reviewerIdx) {
  return prIsConfirmed(entry, reviewerIdx);
}

function prDoneList(entry) {
  var out = [];
  if (!entry) return out;
  prMigrateConfirmed(entry);
  var n = entry.playerCount || (entry.players || []).length;
  for (var r = 1; r <= n; r++) if (prIsConfirmed(entry, r)) out.push(r);
  return out;
}

// 待评分 = 尚未确认完成的评审人（保持原有编号顺序）
function prPendingList(entry) {
  var out = [];
  if (!entry) return out;
  var n = entry.playerCount || (entry.players || []).length;
  var done = prDoneList(entry);
  for (var r = 1; r <= n; r++) if (done.indexOf(r) < 0) out.push(r);
  return out;
}

// 当前评审人还差几位没打分（返回缺分玩家编号数组）
function prMissingIdx(entry, reviewerIdx) {
  var miss = [];
  if (!entry) return miss;
  var sc = (entry.scores && entry.scores[String(reviewerIdx)]) || {};
  var ps = entry.players || [];
  for (var i = 0; i < ps.length; i++) {
    var v = sc[String(ps[i].idx)];
    if (v === null || v === undefined || v === '' || isNaN(parseFloat(v))) miss.push(ps[i].idx);
  }
  return miss;
}

// 每个玩家的平均分：只统计「已录完整」的评审人
function prAvgMap(entry) {
  var out = {};
  var ps = (entry && entry.players) || [];
  var subs = prDoneList(entry);
  for (var i = 0; i < ps.length; i++) {
    var idx = ps[i].idx, sum = 0, cnt = 0, parts = [];
    for (var j = 0; j < subs.length; j++) {
      var sc = (entry.scores && entry.scores[String(subs[j])]) || {};
      var v = sc[String(idx)];
      if (v === null || v === undefined || v === '') continue;
      var num = parseFloat(v);
      if (isNaN(num)) continue;
      sum += num; cnt++;
      parts.push(subs[j] + '号:' + prNumText(num));
    }
    out[idx] = { avg: cnt ? (Math.round(sum / cnt * 10) / 10) : null, count: cnt, detail: parts.join(';') };
  }
  return out;
}

// 分值显示：整数不带小数，否则保留 1 位
function prNumText(v) {
  var n = parseFloat(v);
  if (isNaN(n)) return '—';
  return (Math.round(n * 10) % 10 === 0) ? String(Math.round(n)) : n.toFixed(1);
}

function prStamp() {
  var d = new Date();
  function p2(x) { return (x < 10 ? '0' : '') + x; }
  return '' + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + '-' + p2(d.getHours()) + p2(d.getMinutes());
}

function prShortKey(k) {
  var s = String(k || '');
  return s.length > 20 ? (s.slice(0, 8) + '…' + s.slice(-8)) : s;
}

function prSortedKeys(all) {
  var ks = Object.keys(all || {});
  ks.sort(function(a, b) {
    var da = (all[a] && all[a].date) || '';
    var db = (all[b] && all[b].date) || '';
    if (da === db) return a < b ? -1 : (a > b ? 1 : 0);
    return da < db ? 1 : -1;
  });
  return ks;
}

function openPeerRatingPanel(ref) {
  var history = loadHistory();
  var idx = resolveHistoryIdx(ref, history);
  if (idx < 0) { toast('未找到该条记录（可能已被删除）', 'warn'); return; }
  var raw = history[idx];
  var rec = normalizeRecord(raw) || raw || {};
  var key = recKeyOf(raw) || recKeyOf(rec) || String(idx);
  _prState.key = key;
  _prState.rec = rec;
  _prState.entry = prEntryOf(key, rec);

  // v252 修复：优先回到「上次录入/查看的评审人」，把刚保存的评分直接回显出来；
  // 旧逻辑「默认第一个未完成评审人」会在 1 号确认后一重开就跳到 2 号空面板，
  // 已录分数被藏在别的分组里，用户看到全「—」即判定「评分记录丢失」。
  var n = _prState.entry.playerCount || (_prState.entry.players || []).length;
  var lastRev = parseInt(_prState.entry.lastRev, 10) || 0;
  var pick = 0;
  // 仅当该评审人确实留有评分时才回显，避免「上次只是切过去看了空面板」导致重开仍显示空
  if (lastRev >= 1 && lastRev <= n) {
    var lsc = (_prState.entry.scores && _prState.entry.scores[String(lastRev)]) || null;
    if (lsc) {
      for (var lk in lsc) {
        if (Object.prototype.hasOwnProperty.call(lsc, lk)) {
          var lv = lsc[lk];
          if (!(lv === null || lv === undefined || lv === '')) { pick = lastRev; break; }
        }
      }
    }
  }
  // 其次回到任一已确认/已录满的评审人，确保重开后第一眼看到的就是已保存的评分
  if (!pick) {
    for (var rd = 1; rd <= n; rd++) {
      if (prIsDone(_prState.entry, rd)) { pick = rd; break; }
    }
  }
  if (!pick) {
    for (var r = 1; r <= n; r++) {
      if (!prIsDone(_prState.entry, r)) { pick = r; break; }
    }
  }
  _prState.reviewer = pick || 1;
  _prState.clearArm = 0;

  var old = document.getElementById('peer-rating-overlay');
  if (old && old.parentNode) old.parentNode.removeChild(old);

  var ov = document.createElement('div');
  ov.className = 'peer-overlay';
  ov.id = 'peer-rating-overlay';
  ov.addEventListener('click', function(e) {
    if (e.target === ov) closePeerRatingPanel();
  });
  ov.innerHTML = '<div class="peer-panel" id="peer-rating-panel"></div>';
  document.body.appendChild(ov);
  prRenderPanel();
}

function closePeerRatingPanel() {
  var ov = document.getElementById('peer-rating-overlay');
  if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
}

function prSelectReviewer(r) {
  _prState.reviewer = r;
  // 切换评审人即退出「评分清零」的二次确认态，避免误清另一位
  _prState.clearArm = 0;
  // 记住最后查看的评审人，下次打开面板直接回显该评审人的已录评分
  if (_prState.entry && r) {
    _prState.entry.lastRev = r;
    prPersist();
  }
  prRenderPanel();
}

function prStep(playerIdx, delta) {
  var st = _prState;
  if (!st.entry) return;
  var rev = String(st.reviewer);
  if (!st.entry.scores[rev]) st.entry.scores[rev] = {};
  var cur = st.entry.scores[rev][String(playerIdx)];
  var v = (cur === null || cur === undefined || cur === '') ? 6 : parseFloat(cur);
  if (isNaN(v)) v = 6;
  v = v + delta;
  if (v > 10) v = 10;
  if (v < 1) v = 1;
  v = Math.round(v * 2) / 2;
  st.entry.scores[rev][String(playerIdx)] = v;
  prPersist();
  prRenderPanel();
}

function prPersist() {
  if (!_prState.key || !_prState.entry) return;
  // 记录最后一次操作的评审人（整位清零会临时置 0，此时保留原值）
  if (_prState.reviewer) _prState.entry.lastRev = _prState.reviewer;
  var all = prLoadAll();
  all[_prState.key] = _prState.entry;
  prSaveAll(all);
}

// 评审人分组渲染：待评分 / 已完成 各占一行，组内保持原编号顺序，点击仍可进入该评审人
function prReviewerGroupHtml(list, st, kind, label) {
  var h = '';
  h += '<div class="peer-group peer-group-' + kind + '" data-group="' + kind + '" data-count="' + list.length + '">';
  h += '<div class="peer-gtag"><span class="peer-glabel">' + label + '</span><span class="peer-gnum">' + list.length + '</span></div>';
  if (!list.length) {
    h += '<div class="peer-gempty">' + (kind === 'done' ? '暂无（打完分点「确认评分」后会移到这里）' : '全部已确认') + '</div>';
  } else {
    h += '<div class="peer-rgrid">';
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      var cls = 'peer-rbtn';
      if (kind === 'done') cls += ' done';
      if (r === st.reviewer) cls += ' on';
      h += '<button class="' + cls + '" data-rev="' + r + '" onclick="prSelectReviewer(' + r + ')">' + r + '号'
        + (kind === 'done' ? '<span class="peer-dot">&#10003;</span>' : '') + '</button>';
    }
    h += '</div>';
  }
  h += '</div>';
  return h;
}

// 点击分值清零：置回未评分态（不写 0、不留空串），已确认的评审人同时退回「待评分」需重新确认
function prClearScore(playerIdx) {
  var st = _prState;
  if (!st.entry) return;
  var rev = String(st.reviewer);
  var sc = st.entry.scores[rev];
  if (!sc) return;
  var cur = sc[String(playerIdx)];
  if (cur === null || cur === undefined || cur === '') return;
  delete sc[String(playerIdx)];
  var wasConfirmed = !!(st.entry.confirmed && st.entry.confirmed[rev] === true);
  if (wasConfirmed) delete st.entry.confirmed[rev];
  prPersist();
  prRenderPanel();
  if (wasConfirmed) {
    toast(playerIdx + '号分数已清零；' + st.reviewer + '号评审退回「待评分」，需重新确认', 'warn');
  } else {
    toast(playerIdx + '号分数已清零（显示「—」）');
  }
}

// 整位清零（第一步）：进入二次确认态，只改 UI 状态，不动数据
function prClearReviewer() {
  var st = _prState;
  if (!st.entry) return;
  if (!st.reviewer) { toast('请先在上方选择要清零的评审人', 'warn'); return; }
  st.clearArm = st.reviewer;
  prRenderPanel();
  var n = 0, sc = st.entry.scores[String(st.reviewer)] || {}, ps = st.entry.players || [];
  for (var i = 0; i < ps.length; i++) {
    var v = sc[String(ps[i].idx)];
    if (!(v === null || v === undefined || v === '')) n++;
  }
  toast('将清除 ' + st.reviewer + '号评审已录的 ' + n + ' 位玩家评分，且不可恢复；确认请再点一次「确认清零 ' + st.reviewer + '号？」', 'warn');
}

// 整位清零（第二步）：删分数键 + 撤销确认 + 取消当前选中，回到未选择评审人状态
function prClearReviewerDo() {
  var st = _prState;
  if (!st.entry) return;
  var rev = st.reviewer;
  if (!rev) return;
  if (st.clearArm !== rev) { prClearReviewer(); return; }
  var ps = st.entry.players || [];
  var sc = st.entry.scores[String(rev)] || {};
  var hit = [];
  for (var i = 0; i < ps.length; i++) {
    var v = sc[String(ps[i].idx)];
    if (!(v === null || v === undefined || v === '')) hit.push(ps[i].idx);
  }
  var wasConfirmed = !!(st.entry.confirmed && st.entry.confirmed[String(rev)] === true);
  // 逐个删除该评审人的分数键：不写 0、不留空串
  if (st.entry.scores && typeof st.entry.scores === 'object') delete st.entry.scores[String(rev)];
  if (st.entry.confirmed && typeof st.entry.confirmed === 'object') delete st.entry.confirmed[String(rev)];
  st.clearArm = 0;
  st.reviewer = 0;
  prPersist();
  prRenderPanel();
  var msg = rev + '号评审 ' + hit.length + ' 位玩家评分已清零'
    + (hit.length ? '（' + hit.join('、') + '号）' : '')
    + (wasConfirmed ? '，确认已撤销并退回「待评分」' : '，已退回「待评分」')
    + '；已回到未选择评审人状态';
  toast(msg, 'warn');
}

// 显式确认评分：未填满一律拦下，不允许静默确认
function prConfirm() {
  var st = _prState;
  if (!st.entry) return;
  var rev = String(st.reviewer);
  var miss = prMissingIdx(st.entry, st.reviewer);
  if (miss.length) {
    toast('还有 ' + miss.length + ' 位未评分（' + miss.join('、') + '号），无法确认', 'warn');
    return;
  }
  if (!st.entry.confirmed || typeof st.entry.confirmed !== 'object') st.entry.confirmed = {};
  st.entry.confirmed[rev] = true;
  prPersist();
  prRenderPanel();
  var doneN = prDoneList(st.entry).length;
  toast(st.reviewer + '号评审已确认（已录 ' + doneN + '/' + (st.entry.playerCount || 0) + '），已移到「已完成」');
}

// 撤销确认：把该评审人退回「待评分」
function prUnconfirm() {
  var st = _prState;
  if (!st.entry || !st.entry.confirmed) return;
  var rev = String(st.reviewer);
  delete st.entry.confirmed[rev];
  prPersist();
  prRenderPanel();
  toast(st.reviewer + '号评审已撤销确认，退回「待评分」', 'warn');
}

function prRenderPanel() {
  var wrap = document.getElementById('peer-rating-panel');
  if (!wrap) return;
  var st = _prState, entry = st.entry;
  if (!entry) return;
  var players = entry.players || [];
  var n = entry.playerCount || players.length;
  var done = prDoneList(entry);
  // v252：评审过程中不再展示任何平均分（避免干扰评审人独立打分）；均值仅保留在导出 CSV 中
  var sc = entry.scores[String(st.reviewer)] || {};

  var h = '';
  h += '<div class="peer-head">';
  h += '<span class="peer-title">多人互评</span>';
  h += '<span class="peer-progress" id="pr-progress">已录 ' + done.length + '/' + n + ' 位评审</span>';
  h += '<button class="peer-close" onclick="closePeerRatingPanel()" aria-label="关闭">&times;</button>';
  h += '</div>';
  h += '<div class="peer-body" id="peer-body">';
  h += '<div class="peer-meta">' + escAttr(entry.date || '--') + ' · ' + n + ' 人 · 局标识 ' + escAttr(prShortKey(st.key)) + '</div>';

  h += '<div class="peer-sub">选择评审人（支持一人代录多位）</div>';
  h += prReviewerGroupHtml(prPendingList(entry), st, 'pending', '待评分');
  h += prReviewerGroupHtml(done, st, 'done', '已完成');

  h += '<div class="peer-sub">给本场玩家打分（1~10，步进 0.5）</div>';
  // 当前评审人还没有分数、但本局已有确认记录时，明示数据仍在，避免误判为「记录丢失」
  if (st.reviewer && !Object.keys(sc).length && done.length) {
    h += '<div class="peer-tip" id="pr-elsewhere-hint">' + st.reviewer + '号当前尚无评分；本局 ' + done.join('、')
      + '号已确认的评分已保存在上方「已完成」分组，点对应编号即可回看与修改。</div>';
  }
  // reviewer=0：尚未选择评审人（面板初始提示态，整位清零后回到这里），不渲染打分控件
  if (!st.reviewer) {
    h += '<div class="peer-noselect" id="pr-noselect">尚未选择评审人<br>请先在上方「待评分 / 已完成」中点选一位评审人，再给玩家打分</div>';
  }
  for (var i = 0; st.reviewer && i < players.length; i++) {
    var p = players[i];
    var v = sc[String(p.idx)];
    var hasV = !(v === null || v === undefined || v === '');
    h += '<div class="peer-row">';
    h += '<span class="peer-pname">' + p.idx + '号 ' + escAttr(p.name) + '</span>';
    // v252：移除「平均 X」列，评审过程不显示任何均分
    h += '<span class="peer-ctrl">';
    h += '<button class="peer-step" onclick="prStep(' + p.idx + ',-0.5)" aria-label="减分">&minus;</button>';
    h += '<span class="peer-val' + (hasV ? ' tap' : ' empty') + '" id="pr-val-' + p.idx + '" role="button" tabindex="0"'
      + ' title="' + (hasV ? '点击清零该玩家分数' : '未评分，用加减键打分') + '"'
      + ' onclick="prClearScore(' + p.idx + ')"'
      + (hasV ? ' onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();prClearScore(' + p.idx + ')}"' : '')
      + '>'
      + (hasV ? prNumText(v) : '—') + (hasV ? '<i class="peer-clr" aria-hidden="true">&times;</i>' : '') + '</span>';
    h += '<button class="peer-step" onclick="prStep(' + p.idx + ',0.5)" aria-label="加分">+</button>';
    h += '</span>';
    h += '</div>';
  }

  var curConfirmed = st.reviewer ? prIsConfirmed(entry, st.reviewer) : false;
  var missIdx = st.reviewer ? prMissingIdx(entry, st.reviewer) : [];
  h += '<div class="peer-confirm-row">';
  if (!st.reviewer) {
    h += '<button class="peer-confirm-btn is-blocked" id="pr-confirm-btn" aria-disabled="true" onclick="prConfirm()">请先选择评审人，再确认评分</button>';
  } else if (curConfirmed) {
    h += '<button class="peer-confirm-btn is-done" id="pr-confirm-btn" onclick="prUnconfirm()">' + st.reviewer + '号已确认 · 点此撤销</button>';
  } else if (missIdx.length) {
    h += '<button class="peer-confirm-btn is-blocked" id="pr-confirm-btn" aria-disabled="true" onclick="prConfirm()">还有 ' + missIdx.length + ' 位未评分，不能确认</button>';
  } else {
    h += '<button class="peer-confirm-btn" id="pr-confirm-btn" onclick="prConfirm()">确认评分（' + st.reviewer + '号）</button>';
  }
  h += '</div>';

  // 导出三合一：一个「导出全部」只产出一份 CSV；「评分清零」清当前评审人整位数据（两步确认）
  h += '<div class="peer-acts">';
  h += '<button class="btn small primary" id="pr-export-all-btn" onclick="prExportAllCSV()">导出全部</button>';
  if (!st.reviewer) {
    h += '<button class="btn small" id="pr-clearrev-btn" disabled aria-disabled="true" title="请先选择评审人">评分清零</button>';
  } else if (st.clearArm === st.reviewer) {
    h += '<button class="btn small is-armed" id="pr-clearrev-btn" onclick="prClearReviewerDo()">确认清零 ' + st.reviewer + '号？</button>';
  } else {
    h += '<button class="btn small" id="pr-clearrev-btn" onclick="prClearReviewer()">评分清零</button>';
  }
  h += '</div>';
  h += '<div class="peer-tip">当前评审人：' + (st.reviewer ? st.reviewer + '号' : '未选择') + ' · 打完分后点「确认评分」才计入「已录」；点分数数值本身可清零单个玩家；「评分清零」清空当前评审人的全部评分并回到未选择状态（两步确认，不可恢复）；「导出全部」一次导出一份 CSV（明细，只统计已确认评审人）；数据自动保存在本机浏览器。</div>';
  h += '</div>';

  var prevScroll = 0;
  var oldBody = document.getElementById('peer-body');
  if (oldBody) prevScroll = oldBody.scrollTop;
  wrap.innerHTML = h;
  var nb = document.getElementById('peer-body');
  if (nb && prevScroll) nb.scrollTop = prevScroll;
}

// 导出三合一（唯一导出入口）：点一次只产出一份 CSV。
// 上半段明细（沿用原表头 + 「确认状态」列），空一行 + 一行说明，下半段平均分（沿用原表头）。
// 统计口径与面板一致：只算「已确认」的评审人（prDoneList / prAvgMap）。
function prExportAllCSV() {
  var all = prLoadAll();
  var keys = prSortedKeys(all);
  var detRows = [['局标识', '日期', '人数', '评审人', '被评玩家', '分数', '确认状态']];
  var avgRows = [['局标识', '日期', '玩家', '参评人数', '平均分', '各评审分数']];
  for (var i = 0; i < keys.length; i++) {
    var e = all[keys[i]];
    if (!e || !e.scores) continue;
    // 旧条目（无 confirmed）先按历史口径补齐，保证导出与面板读到的「已确认」一致
    prMigrateConfirmed(e);
    var ps = e.players || [];
    var revs = prDoneList(e);
    for (var j = 0; j < revs.length; j++) {
      var rev = revs[j];
      var sc = e.scores[String(rev)] || {};
      for (var k = 0; k < ps.length; k++) {
        var p = ps[k];
        var v = sc[String(p.idx)];
        if (v === null || v === undefined || v === '') continue;
        detRows.push([keys[i], e.date || '', e.playerCount || ps.length, rev + '号', p.idx + '号 ' + p.name, prNumText(v), '已确认']);
      }
    }
    var avg = prAvgMap(e);
    for (var m = 0; m < ps.length; m++) {
      var q = ps[m];
      var a = avg[q.idx];
      if (!a || !a.count) continue;
      avgRows.push([keys[i], e.date || '', q.idx + '号 ' + q.name, a.count, prNumText(a.avg), a.detail]);
    }
  }
  if (detRows.length <= 1 && avgRows.length <= 1) {
    toast('暂无可导出的评分数据（需先打完分并「确认评分」）', 'warn');
    return;
  }
  var csv = '\ufeff';
  for (var x = 0; x < detRows.length; x++) csv += _csvRow(detRows[x]);
  csv += '\r\n';
  csv += _csvRow(['--- 段2/2 各玩家平均分（参评人数=已确认评审人数；各评审分数格式为「评审人号:分数」，只统计已确认评审人）---']);
  for (var y = 0; y < avgRows.length; y++) csv += _csvRow(avgRows[y]);
  var fn = '阿瓦隆互评全部_' + prStamp() + '.csv';
  _downloadText(csv, fn, 'text/csv;charset=utf-8');
  toast('已导出 1 份 CSV：明细 ' + (detRows.length - 1) + ' 行 + 平均分 ' + (avgRows.length - 1) + ' 行');
}
/* ==================== v245 本地：历史对局多人互评 END ==================== */

/* ==================== v208：截图分享（手机端直接调起系统分享 → 微信） ==================== */
var _shotState = { blob: null, name: '', url: '' };

function _shotIsMobile() {
  return /Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent || '');
}
function _shotIsWeChat() {
  return /MicroMessenger/i.test(navigator.userAgent || '');
}
function _shotCanShare(file) {
  try {
    return !!(navigator.share && navigator.canShare && file && navigator.canShare({ files: [file] }));
  } catch (e) { return false; }
}
function _shotFile() {
  if (!_shotState.blob) return null;
  try {
    var f = new File([_shotState.blob], _shotState.name, { type: 'image/png' });
    if (f && f.size) return f;
  } catch (e) { /* 老 WebView 不支持 File 构造，走下面兜底 */ }
  try {
    var b = _shotState.blob.slice ? _shotState.blob.slice(0, _shotState.blob.size, 'image/png') : _shotState.blob;
    try { b.name = _shotState.name; } catch (e2) {}
    return b;
  } catch (e3) { return null; }
}
// 截图统一出口：先给预览，手机可一键分享到微信，电脑可保存
function screenshotPreview(blob, fileName) {
  if (!blob) { toast('截图失败：图片为空', 'error'); return; }
  try { if (_shotState.url) URL.revokeObjectURL(_shotState.url); } catch (e) { /* ignore */ }
  _shotState.blob = blob;
  _shotState.name = fileName || ('avalon-' + _bjFileStamp() + '.png');
  _shotState.url = URL.createObjectURL(blob);
  var inWx = _shotIsWeChat();
  var tip;
  if (inWx) tip = '微信内可长按下方图片 → 保存到相册或直接转发给好友/群；想要一键分享，点右上角「···」→「在浏览器打开」后再点「分享到微信」。';
  else if (_shotIsMobile()) tip = '点「分享到微信」会弹出系统分享面板，选择微信即可直接发给好友或群；也可以「保存图片」后用微信发送。';
  else tip = '电脑端点「保存图片」下载，再用微信发送。';
  var h = '<h2>&#128248; 截图已生成</h2>';
  h += '<div style="max-height:52vh;overflow-y:auto;border-radius:12px;border:1px solid var(--border);background:#000">';
  h += '<img id="shot-preview-img" src="' + _shotState.url + '" style="width:100%;display:block;border-radius:12px" alt="阿瓦隆截图">';
  h += '</div>';
  h += '<p style="font-size:12px;color:var(--text-dim);margin-top:8px;line-height:1.6">' + tip + '</p>';
  h += '<div class="modal-actions" style="flex-wrap:wrap;gap:8px">';
  if (!inWx) h += '<button class="btn primary" onclick="shareShotImage()">分享到微信</button>';
  h += '<button class="btn' + (inWx ? ' primary' : '') + '" onclick="saveShotImage()">保存图片</button>';
  h += '<button class="btn" onclick="closeModal()">关闭</button>';
  h += '</div>';
  showModal(h);
  /* v213：微信内 <img src="blob:"> 长按往往无法保存，改用 dataURL（限制 8MB 以内，避免内存爆）*/
  if (inWx && blob.size && blob.size <= 8 * 1024 * 1024) {
    try {
      var fr = new FileReader();
      fr.onload = function() {
        try {
          var img = document.getElementById('shot-preview-img');
          if (img && fr.result) img.src = fr.result;
        } catch (e4) {}
      };
      fr.readAsDataURL(blob);
    } catch (e5) {}
  }
}
function shareShotImage() {
  var file = _shotFile();
  if (!file) { toast('截图已失效，请重新生成', 'warn'); return; }
  if (!_shotCanShare(file)) {
    // v211：不支持系统分享时不再静默下载，改为明确引导，并保留「保存图片」兜底
    if (_shotIsWeChat()) {
      toast('微信内无法直接分享：点右上角「···」→「在浏览器打开」，再点「分享到微信」；或点「保存图片」后长按发送');
    } else {
      toast('当前浏览器不支持直接分享，请点「保存图片」后用微信发送');
    }
    return;
  }
  navigator.share({ files: [file], title: '阿瓦隆截图' }).catch(function(err) {
    if (err && err.name === 'AbortError') return;
    toast('分享失败：' + ((err && err.message) || '未知错误'), 'error');
  });
}
function saveShotImage() {
  if (!_shotState.url) { toast('请先生成截图', 'warn'); return; }
  try {
    var a = document.createElement('a');
    a.href = _shotState.url;
    a.download = _shotState.name;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast('图片已保存，请到下载目录/相册查看');
  } catch (e) {
    toast('当前环境不支持直接下载，请长按图片保存');
  }
}

/* ==================== SCREENSHOT GENERATION ==================== */

/* ==================== v263：DOM 截图（与「记录」同一份 DOM） ==================== */
/* 把「记录详情」的 HTML/CSS 原样渲染成图片：历史记录截图与游戏中途截图都走这里，
   不再维护第二套手绘 canvas 版式，图片与页面天然一致。 */
function _renderRecordDomToCanvas(rec, opts, maxScale, onDone, filePrefix) {
  var done = (typeof onDone === 'function') ? onDone : function() {};
  opts = opts || {};
  var finished = false;
  function fail(err, scale) {
    if (finished) return;
    finished = true;
    done(null, null, scale || 1, err || new Error('截图失败'));
  }
  if (typeof html2canvas !== 'function') { fail(new Error('图片组件未加载，请刷新后重试')); return; }

  var html = '';
  try {
    html = buildHistoryModalHtml(rec, '', { forImage: true, hideIdentities: !!opts.hideIdentities, liveBadge: !!opts.liveBadge });
  } catch (e) {
    fail(new Error('记录内容渲染异常：' + ((e && e.message) ? e.message : e)));
    return;
  }

  var cs = window.getComputedStyle(document.body);
  var paper = (cs.getPropertyValue('--bg') || '').trim() || '#FFFCF5';
  var cardBg = (cs.getPropertyValue('--bg-card') || '').trim() || paper;

  var host = document.createElement('div');
  host.className = 'shot-dom-host';
  host.style.cssText = 'position:fixed;left:-30000px;top:0;width:520px;padding:12px;box-sizing:border-box;'
    + 'background:' + paper + ';z-index:-1;pointer-events:none;';
  host.innerHTML = html;
  document.body.appendChild(host);

  /* v264（方案 C / 近纸色）：出图专用绿色修正。
     html2canvas 不支持 inset box-shadow，会把「已通过」任务行的 3px 内阴影铺满成深绿块；
     这里只在离屏 host 作用域内改成浅纸色底 + 左侧细浅绿条，页面真实 UI 完全不受影响。 */
  var _shotGreenStyle = document.getElementById('__shot_green_override');
  if (!_shotGreenStyle) {
    _shotGreenStyle = document.createElement('style');
    _shotGreenStyle.id = '__shot_green_override';
    document.head.appendChild(_shotGreenStyle);
  }
  _shotGreenStyle.textContent = ''
    + '.shot-dom-host .att-passed,'
    + '.shot-dom-host .launch-item.att-passed,'
    + '.shot-dom-host .hci-mission-attempt.att-passed,'
    + '.shot-dom-host .nv-vb-att.att-passed{'
    + 'background:#F9FCF4 !important;'
    + 'border-color:#D8EBDD !important;'
    + 'box-shadow:none !important;'
    + 'border-left:4px solid #93CDB0 !important;'
    + 'border-radius:8px !important;'
    + '}'
    + '.shot-dom-host .hci-mission-round span[style*="green"]{color:#04813F !important;}';

  var modal = host.querySelector('.hci-modal');
  if (!modal) { if (host.parentNode) host.parentNode.removeChild(host); fail(new Error('记录内容为空')); return; }
  /* 弹窗里的滚动裁剪 / 动画 / 外阴影不适合出图：出图按完整内容一次性铺开 */
  modal.style.maxHeight = 'none';
  modal.style.overflow = 'visible';
  modal.style.animation = 'none';
  modal.style.boxShadow = 'none';
  var bodyEl = modal.querySelector('.hci-modal-body');
  if (bodyEl) { bodyEl.style.overflow = 'visible'; bodyEl.style.maxHeight = 'none'; bodyEl.style.flex = '0 0 auto'; }
  var footerEl = modal.querySelector('.hci-modal-footer');
  if (footerEl && footerEl.parentNode) footerEl.parentNode.removeChild(footerEl);

  var rect = modal.getBoundingClientRect();
  var w = Math.ceil(rect.width) || 500;
  var h = Math.ceil(rect.height) || 800;
  /* 画布尺寸安全上限：iOS Safari 单画布面积约 16.7M px、单边 8192，超了 toBlob 会直接失败。
     这里先按上限把缩放压到安全区（页面很长时自动降倍），仍失败则由 runScreenshotWithRetry 降倍重试。 */
  /* v284：出图倍率改为全设备固定口径，不再按 16M 面积动态收敛。
     旧逻辑这块记录首轮算出 4.10 倍、画布 2156x7404 ≈ 16.0M，顶在 iOS 画布上限上：
     一端侥幸成功出 2156px，另一端 toBlob 失败后被 runScreenshotWithRetry 腰斩到 0.6 倍，
     只出 1279px，看起来更糊、彩色更淡。现在统一按目标输出宽 1560px 取整数倍率（520 CSS → 3 倍），
     画布约 1560x5400 ≈ 8.4M，任何设备都能一次成功，两端出图尺寸完全一致。 */
  var SHOT_TARGET_W = 1560;
  var SHOT_MAX_AREA = 12000000;
  var SHOT_MAX_SIDE = 8192;
  var scale = Math.round(SHOT_TARGET_W / (w || 520));
  if (!(scale > 0)) scale = 3;
  var scaleCap = (maxScale && maxScale > 0) ? maxScale : 6;
  if (scale > scaleCap) scale = scaleCap;
  if (w * h * scale * scale > SHOT_MAX_AREA) scale = Math.floor(Math.sqrt(SHOT_MAX_AREA / (w * h)) * 10) / 10;
  if (Math.max(w, h) * scale > SHOT_MAX_SIDE) scale = Math.floor((SHOT_MAX_SIDE / Math.max(w, h)) * 10) / 10;
  if (scale < 0.5) scale = 0.5;

  function cleanup() {
    if (host.parentNode) host.parentNode.removeChild(host);
    var _gs = document.getElementById('__shot_green_override');
    if (_gs && _gs.parentNode) _gs.parentNode.removeChild(_gs);
  }

  var promise;
  try {
    promise = html2canvas(modal, {
      scale: scale,
      backgroundColor: cardBg,
      useCORS: true,
      allowTaint: false,
      logging: false,
      width: w,
      height: h,
      windowWidth: Math.max(document.documentElement.clientWidth || 0, 520),
      scrollX: 0,
      scrollY: 0
    });
  } catch (e) {
    cleanup();
    fail(e, scale);
    return;
  }

  Promise.resolve(promise).then(function(canvas) {
    cleanup();
    if (finished) return;
    if (!canvas || !canvas.width || !canvas.height) { fail(new Error('画布生成失败'), scale); return; }
    var dateStr = String(rec.date || 'unknown').replace(/[\/\s:]/g, '-');
    var fileName = (filePrefix || '阿瓦隆') + '_' + dateStr + '.png';
    canvas.toBlob(function(blob) {
      if (finished) return;
      if (!blob) {
        console.error('[Screenshot] canvas.toBlob 返回空, canvas=' + canvas.width + 'x' + canvas.height);
        fail(new Error('图片编码失败'), scale);
        return;
      }
      finished = true;
      console.log('[Screenshot] DOM 截图生成, canvas=' + canvas.width + 'x' + canvas.height + ', scale=' + scale);
      done(blob, canvas, scale, null, fileName);
    }, 'image/png');
  }).catch(function(e) {
    cleanup();
    fail(new Error('图片生成失败：' + ((e && e.message) ? e.message : e)), scale);
  });
}

/* 游戏进行中：用当前 state 生成一份「记录」，走与历史记录完全相同的渲染 */
function _buildLiveRecordForShot() {
  var ids = [];
  for (var i = 0; i < (state.playerCount || 0); i++) {
    ids.push({ name: state.playerNames[i] || ('玩家' + (i + 1)), index: i, role: '' });
  }
  if (!ids.length) return null;
  var record = buildRecordSnapshot(ids);
  record.endTime = '';
  if (!record.winner) record.winner = '';
  var rec = normalizeRecord(toRecordV2(record)) || record;
  if (!rec.identities || !rec.identities.length) rec.identities = ids;
  if (!rec.date) rec.date = _bjDate();
  return rec;
}

/* v263：游戏进行中截图——与记录同一份 DOM，不再手绘 */
function _renderLiveScreenshot(MAX_SCALE, onDone) {
  var done = (typeof onDone === 'function') ? onDone : function() {};
  var rec = null;
  try { rec = _buildLiveRecordForShot(); } catch (e) { console.error('[Screenshot] live record error:', e); }
  if (!rec) { done(null, null, 1, new Error('当前对局数据为空')); return; }
  _renderRecordDomToCanvas(rec, { hideIdentities: true, liveBadge: true }, MAX_SCALE, done, '阿瓦隆_进行中');
}

/* v263：历史对局截图——直接渲染该条记录的详情 DOM */
function _renderGameScreenshot(ref, MAX_SCALE, onDone) {
  var done = (typeof onDone === 'function') ? onDone : function() {};
  try {
    var history = loadHistory();
    var idx = resolveHistoryIdx(ref, history);
    if (idx < 0) { toast('无效记录（可能已被删除）', 'warn'); done(null, null, 1, new Error('无效记录')); return; }
    var rec = normalizeRecord(history[idx]);
    if (!rec) { toast('记录解析失败', 'warn'); done(null, null, 1, new Error('记录解析失败')); return; }
    _renderRecordDomToCanvas(rec, {}, MAX_SCALE, done, '阿瓦隆');
  } catch (e) {
    console.error('[Screenshot] generateGameScreenshot error:', e);
    done(null, null, 1, e);
  }
}


// v211：历史对局截图入口
function generateGameScreenshot(ref) {
  runScreenshotWithRetry(function(maxScale, cb) { _renderGameScreenshot(ref, maxScale, cb); });
}

// v211：历史对局截图渲染（同样按内容高度动态缩放 + 失败降缩放重试）

/* ==================== HISTORY EDIT ==================== */
/* v265：补回 v264 重构历史详情时误删的角色列表定义；编辑记录面板 hceRenderBody 依赖它渲染角色下拉，
   缺失会抛 ReferenceError: HCE_ROLES is not defined，导致面板空白、无法编辑。 */
var HCE_ROLES = ['梅林','派西维尔','忠臣','莫甘娜','刺客','莫德雷德','奥伯伦','爪牙','兰斯洛特(蓝)','兰斯洛特(红)','混子'];

function hceE() { return (window._hce && window._hce.E) ? window._hce.E : null; }
function hceVal(id) { var el = document.getElementById(id); return el ? el.value : null; }
function hceChk(id) { var el = document.getElementById(id); return el ? !!el.checked : false; }
function hceNum(v) { var n = parseInt(v, 10); return isNaN(n) ? 0 : n; }

function hceNameAt(ids, idx) {
  if (!ids || idx == null || idx < 0 || idx >= ids.length) return '';
  return ids[idx].n || '';
}

function hceLabelAt(ids, idx) {
  if (idx == null || idx < 0) return '';
  return (idx + 1) + '号 ' + hceNameAt(ids, idx);
}

function hceIsProtectRound(mi, pc) { return (mi | 0) === 3 && (pc || 0) !== 6; }

// 单次提案的投票统计（同意票 > 人数一半即通过，与对局中判定口径一致）
function hceAttemptStat(att, pc) {
  var ap = 0, rj = 0;
  var n = pc || 0;
  for (var k = 0; k < n; k++) {
    var v = att.votes[k];
    if (v === 'approve') ap++;
    else if (v === 'reject') rj++;
  }
  return { ap: ap, rj: rj, pass: ap > n / 2 };
}

// 失败票归属上限：失败轮 = 失败票数（保护轮最多 2）；成功轮 = 最多 1 张（保护轮或抵消过失败票）
function hceFvLimit(mi, mm, teamLen, pc) {
  if (!mm.res) return 0;
  if (mm.res === 'fail') {
    var fc = hceNum(mm.fc);
    if (fc <= 0) return teamLen > 0 ? teamLen : (pc || 0);
    if (hceIsProtectRound(mi, pc)) return Math.min(fc, 2);
    return fc;
  }
  return 1;
}

function hcePlayerOptions(ids, sel, allowNone) {
  var h = '';
  if (allowNone) h += '<option value="-1"' + (sel < 0 ? ' selected' : '') + '>无</option>';
  for (var i = 0; i < ids.length; i++) {
    h += '<option value="' + i + '"' + (sel === i ? ' selected' : '') + '>' + escAttr((i + 1) + '号 ' + (ids[i].n || '')) + '</option>';
  }
  return h;
}

/* ---------- 打开编辑器 ---------- */
function hceBuildFromRaw(raw) {
  var rec = normalizeRecord(raw);
  if (!rec) return null;
  var ids = [];
  var srcIds = rec.identities || [];
  for (var i = 0; i < srcIds.length; i++) {
    var pi = (srcIds[i].index != null) ? srcIds[i].index : i;
    ids.push({
      i: pi,
      n: srcIds[i].name || '',
      name: srcIds[i].name || '',   // v233：resolvePlayerIdx 依名字匹配时需要 name 字段
      r: srcIds[i].role || '',
      f: !!(rec.lancelotFlips && rec.lancelotFlips[pi])
    });
  }
  var pc = rec.playerCount || ids.length;
  var E = {
    key: recKeyOf(raw),
    date: rec.date || '',
    st: rec.startTime || '',
    et: rec.endTime || '',
    w: (rec.winner === 'evil') ? 'evil' : 'good',
    at: resolvePlayerIdx(rec.assassinTarget, ids),
    as: !!rec.assassinSuccess,
    aar: (rec.assassinAfterRound != null ? rec.assassinAfterRound : 0),
    afm: !!rec.assassinFromMission,
    players: ids,
    pc: pc,
    missions: [],
    lch: [],
    ex: []
  };
  if (E.at < 0) E.at = -1;

  var ms = rec.missions || [];
  for (var mi = 0; mi < ms.length; mi++) {
    var m = ms[mi] || {};
    var mm = {
      res: m.result || '',
      res0: m.result || '',   // v196：原始任务结果，投票由否决切回通过时用于恢复
      fc: (m.failCount || 0),
      ld: resolvePlayerIdx(m.leader, ids),
      team: historyExecutedTeamIdx(rec, mi),
      fv: [],
      attempts: []
    };
    if (mm.ld < 0) mm.ld = 0;
    var fvArr = failVotersArray(m);
    for (var fi = 0; fi < fvArr.length; fi++) {
      var fvi = resolvePlayerIdx(fvArr[fi], ids);
      if (fvi >= 0 && mm.fv.indexOf(fvi) === -1) mm.fv.push(fvi);
    }
    var la = m.launchAttempts || [];
    if (la.length) {
      for (var ai = 0; ai < la.length; ai++) {
        var att = la[ai] || {};
        var na = { ld: resolvePlayerIdx(att.leader, ids), team: [], votes: {} };
        if (na.ld < 0) na.ld = mm.ld;
        var tt = att.team || [];
        for (var ti = 0; ti < tt.length; ti++) {
          var tvi = resolvePlayerIdx(tt[ti], ids);
          if (tvi >= 0 && na.team.indexOf(tvi) === -1) na.team.push(tvi);
        }
        na.team.sort(function(a, b) { return a - b; });
        var vv = att.votes || {};
        for (var vk in vv) {
          var vki = resolvePlayerIdx(vk, ids);
          if (vki >= 0) na.votes[vki] = (vv[vk] === 'approve' ? 'approve' : 'reject');
        }
        mm.attempts.push(na);
      }
    } else {
      var base = { ld: mm.ld, team: mm.team.slice(), votes: {} };
      var v0 = m.votes || {};
      for (var vk2 in v0) {
        var vk2i = resolvePlayerIdx(vk2, ids);
        if (vk2i >= 0) base.votes[vk2i] = (v0[vk2] === 'approve' ? 'approve' : 'reject');
      }
      mm.attempts.push(base);
    }
    E.missions.push(mm);
  }

  var lch = rec.ladyCheckHistory || [];
  for (var li = 0; li < lch.length; li++) {
    var hh = lch[li] || {};
    E.lch.push({
      r: (hh.round != null ? hh.round : li + 1),
      h: resolvePlayerIdx(hh.holder, ids),
      t: resolvePlayerIdx(hh.target, ids),
      res: hh.result || ''
    });
  }

  var ex = rec.excaliburHistory || [];
  for (var ei = 0; ei < ex.length; ei++) {
    var ee = ex[ei] || {};
    E.ex.push({
      r: (ee.round != null ? ee.round : ei + 1),
      ld: resolvePlayerIdx(ee.leader, ids),
      h: resolvePlayerIdx(ee.holder, ids),
      u: !!ee.used,
      t: resolvePlayerIdx(ee.target, ids),
      cd: ee.claimedDirection || ''
    });
  }
  return E;
}

/* ---------- 渲染 ---------- */
function openHistoryEdit(ref) {
  var history = loadHistory();
  var idx = resolveHistoryIdx(ref, history);
  if (idx < 0) { toast('记录已不存在，无法保存', 'warn'); return; }
  var E = hceBuildFromRaw(history[idx]);
  if (!E) { toast('记录解析失败', 'warn'); return; }
  window._hce = { key: E.key, E: E };
  var overlay = document.getElementById('hci-modal-overlay');
  if (!overlay) {   // v196：详情弹窗不存在时自建，保证任何入口都能进入编辑器
    overlay = document.createElement('div');
    overlay.className = 'hci-modal-overlay';
    overlay.id = 'hci-modal-overlay';
    overlay.addEventListener('click', function(e) { if (e.target === overlay) closeHistoryEdit(); });
    document.body.appendChild(overlay);
  }
  var h = '';
  h += '<div class="hci-modal hce-modal">';
  h += '<div class="hci-modal-header">';
  h += '<span class="hci-modal-date">编辑记录 · 全字段</span>';
  h += '<button class="hci-modal-close panel-close" onclick="closeHistoryEdit()">&times;</button>';
  h += '</div>';
  h += '<div class="hci-modal-body" id="hce-body"></div>';
  h += '<div class="hci-modal-footer" style="gap:8px">';
  h += '<button class="btn" onclick="closeHistoryEdit()">取消</button>';
  h += '<button class="btn primary" onclick="saveHistoryEdit()">保存</button>';
  h += '</div>';
  h += '</div>';
  overlay.innerHTML = h;
  hceRenderBody();
}

function closeHistoryEdit() {
  var key = window._hce ? window._hce.key : '';
  window._hce = null;
  if (key) openHistoryModal(key); else closeHistoryModal();
}

/* ---------- 渲染 ---------- */
function hceRenderBody() {
  var E = hceE();
  if (!E) return;
  var body = document.getElementById('hce-body');
  if (!body) return;
  var ids = E.players;
  var pc = E.pc || ids.length;
  var h = '';
  var i, mi, ai, pi;

  // 基本信息
  h += '<div class="hce-sec">';
  h += '<div class="hce-sec-title">基本信息</div>';
  h += '<div class="hce-row"><label>日期</label><input type="date" id="hce-date" value="' + escAttr(E.date) + '" onchange="hceSyncScalars()"></div>';
  h += '<div class="hce-row"><label>开始</label><input type="text" id="hce-st" value="' + escAttr(E.st) + '" placeholder="YYYY-MM-DD HH:MM:SS" onchange="hceSyncScalars()"></div>';
  h += '<div class="hce-row"><label>结束</label><input type="text" id="hce-et" value="' + escAttr(E.et) + '" placeholder="YYYY-MM-DD HH:MM:SS" onchange="hceSyncScalars()"></div>';
  h += '<div class="hce-row"><label>胜负</label><select id="hce-w" onchange="hceSyncScalars()">'
    + '<option value="good"' + (E.w === 'good' ? ' selected' : '') + '>好人方胜</option>'
      + '<option value="evil"' + (E.w === 'evil' ? ' selected' : '') + '>坏人方胜</option></select></div>';
  h += '<div class="hce-row"><label>刺客点名</label><select id="hce-at" onchange="hceSyncScalars()">' + hcePlayerOptions(ids, E.at, true) + '</select></div>';
  h += '<div class="hce-row"><label>刺杀结果</label><select id="hce-as" onchange="hceSyncScalars()">'
    + '<option value="0"' + (!E.as ? ' selected' : '') + '>未刺杀成功</option>'
    + '<option value="1"' + (E.as ? ' selected' : '') + '>刺杀成功</option></select></div>';
  h += '<div class="hce-row"><label>刺杀轮次</label><input type="number" min="0" id="hce-aar" value="' + hceNum(E.aar) + '" onchange="hceSyncScalars()"></div>';
  h += '<div class="hce-row"><label>刺杀源自任务失败</label><select id="hce-afm" onchange="hceSyncScalars()">'
      + '<option value="0"' + (!E.afm ? ' selected' : '') + '>否</option>'
    + '<option value="1"' + (E.afm ? ' selected' : '') + '>是</option></select></div>';
  h += '</div>';

  // 每轮任务
  h += '<div class="hce-sec">';
  h += '<div class="hce-sec-title">玩家与角色</div>';
  for (i = 0; i < ids.length; i++) {
    var roleList = HCE_ROLES.slice();
    if (ids[i].r && roleList.indexOf(ids[i].r) === -1) roleList.push(ids[i].r);
    h += '<div class="hce-prow">';
    h += '<span class="hce-pnum">' + (i + 1) + '号</span>';
    h += '<input type="text" class="hce-pname" id="hce-pn-' + i + '" value="' + escAttr(ids[i].n || '') + '" placeholder="玩家名" onchange="hceSyncScalars()">';
    h += '<select class="hce-prole" id="hce-pr-' + i + '" onchange="hceSyncScalars()">';
    for (var ri = 0; ri < roleList.length; ri++) {
      h += '<option value="' + escAttr(roleList[ri]) + '"' + (roleList[ri] === ids[i].r ? ' selected' : '') + '>' + escAttr(roleList[ri]) + '</option>';
    }
    h += '</select>';
    h += '<label class="hce-flip"><input type="checkbox" id="hce-pf-' + i + '"' + (ids[i].f ? ' checked' : '') + ' onchange="hceSyncScalars()">变节</label>';
    h += '</div>';
  }
  h += '</div>';

  // 每轮任务
  for (mi = 0; mi < E.missions.length; mi++) {
    var mm = E.missions[mi];
    var teamLen = mm.team.length;
    h += '<div class="hce-sec hce-mission">';
    h += '<div class="hce-sec-title">第' + (mi + 1) + '轮任务' + (hceIsProtectRound(mi, pc) ? ' · 保护轮' : '') + '</div>';
    h += '<div class="hce-row"><label>任务结果</label><select id="hce-mres-' + mi + '" onchange="hceSyncScalars()">'
      /* v282：补「未进行」空值项。此前只有「成功/失败」两项，未进行的轮次 res 为空时浏览器默认选中第一项「成功」，
         用户仅改日期后保存就会把该空轮写成 res='success'，导致历史列表多算一轮成功。 */
      + '<option value=""' + (!teamLen ? ' selected' : (!mm.res ? ' selected' : '')) + '>未进行</option>'
      + '<option value="success"' + (teamLen && mm.res === 'success' ? ' selected' : '') + '>成功</option>'
      + '<option value="fail"' + (teamLen && mm.res === 'fail' ? ' selected' : '') + '>失败</option></select></div>';
    h += '<div class="hce-row"><label>任务队长</label><select id="hce-mld-' + mi + '" onchange="hceSyncScalars()">' + hcePlayerOptions(ids, mm.ld, false) + '</select></div>';
    h += '<div class="hce-row"><label>失败票数</label><input type="number" min="0" id="hce-mfc-' + mi + '" value="' + hceNum(mm.fc) + '" onchange="hceSyncScalars()"></div>';

    h += '<div class="hce-sub">执行队伍（点选切换，当前 ' + teamLen + ' 人）</div><div class="hce-chips">';
    for (pi = 0; pi < ids.length; pi++) {
      h += '<button type="button" class="hce-chip' + (mm.team.indexOf(pi) !== -1 ? ' on' : '') + '" data-mi="' + mi + '" data-p="' + pi + '" onclick="hceToggleTeam(this)">'
        + escAttr((pi + 1) + '号 ' + (ids[pi].n || '')) + '</button>';
    }
    h += '</div>';

    h += '<div class="hce-sub">投票过程（共 ' + mm.attempts.length + ' 次提案）</div>';
    for (ai = 0; ai < mm.attempts.length; ai++) {
      var att = mm.attempts[ai];
      var st = hceAttemptStat(att, pc);
      h += '<div class="hce-att">';
      h += '<div class="hce-att-head">';
      h += '<span class="hce-att-name">第 ' + (ai + 1) + ' 次提案</span>';
      h += '<span class="hce-att-stat ' + (st.pass ? 'pass' : 'reject') + '">同意 ' + st.ap + ' : 反对 ' + st.rj + ' · ' + (st.pass ? '通过' : '否决') + '</span>';
      if (mm.attempts.length > 1) {
        h += '<button type="button" class="hce-mini danger" data-mi="' + mi + '" data-ai="' + ai + '" onclick="hceDelAttempt(this)">删除</button>';
      }
      h += '</div>';
      h += '<div class="hce-row"><label>提案队长</label><select id="hce-attld-' + mi + '-' + ai + '" onchange="hceSyncScalars()">' + hcePlayerOptions(ids, att.ld, false) + '</select></div>';
      h += '<div class="hce-chips">';
      for (pi = 0; pi < ids.length; pi++) {
        h += '<button type="button" class="hce-chip small' + (att.team.indexOf(pi) !== -1 ? ' on' : '') + '" data-mi="' + mi + '" data-ai="' + ai + '" data-p="' + pi + '" onclick="hceToggleAttemptTeam(this)">' + (pi + 1) + '号</button>';
      }
      h += '</div>';
      h += '<div class="hce-votes">';
      for (var pk = 0; pk < ids.length; pk++) {
        var v = att.votes[pk];
        h += '<div class="hce-vrow">';
        h += '<span class="hce-vname">' + escAttr((pk + 1) + '号 ' + (ids[pk].n || '')) + '</span>';
        h += '<button type="button" class="hce-vbtn ap' + (v === 'approve' ? ' on' : '') + '" data-mi="' + mi + '" data-ai="' + ai + '" data-p="' + pk + '" data-v="approve" onclick="hceSetVote(this)">同意</button>';
        h += '<button type="button" class="hce-vbtn rj' + (v === 'reject' ? ' on' : '') + '" data-mi="' + mi + '" data-ai="' + ai + '" data-p="' + pk + '" data-v="reject" onclick="hceSetVote(this)">反对</button>';
        h += '</div>';
      }
      h += '</div>';
      h += '</div>';
    }

    h += '<div class="hce-btns">';
    h += '<button type="button" class="btn small" data-mi="' + mi + '" onclick="hceAddAttempt(this)">+ 增加提案</button>';
    h += '<button type="button" class="btn small" data-mi="' + mi + '" onclick="hceRecalcMission(this)">按投票重算本轮</button>';
    h += '</div>';

    // 失败票归属
    var fvLimit = hceFvLimit(mi, mm, teamLen, pc);
    if (fvLimit > 0) {
      var cand = failVoterCandidateIdx(mm.team, mm.fv);
      if (!cand.length) {
        h += '<div class="hce-sub">失败票归属（该轮无执行队伍，无法指定）</div>';
      } else {
        h += '<div class="hce-sub">失败票归属（上限 ' + fvLimit + ' 人，候选仅该轮执行队伍）</div><div class="hce-chips">';
        for (pi = 0; pi < cand.length; pi++) {
          var pn = cand[pi];
          var inTeam = mm.team.indexOf(pn) !== -1;
          var mark = inTeam ? '<span class="hce-team">队</span>' : '<span class="hce-out">非队内</span>';
          h += '<button type="button" class="hce-chip fv' + (mm.fv.indexOf(pn) !== -1 ? ' on' : '') + '" data-mi="' + mi + '" data-p="' + pn + '" onclick="hceToggleFv(this)">'
            + escAttr((pn + 1) + '号 ' + (ids[pn] ? ids[pn].n || '' : '')) + mark + '</button>';
        }
        h += '</div>';
      }
    }
    h += '</div>';
  }

  // 湖中女神
  h += '<div class="hce-sec">';
  h += '<div class="hce-sec-title">湖中女神验证</div>';
  if (!E.lch.length) {
    h += '<div class="hce-empty">无记录</div>';
  }
  for (i = 0; i < E.lch.length; i++) {
    var lc = E.lch[i];
    h += '<div class="hce-line">';
    h += '<span class="hce-lnum">计入第' + (ladyRoundIdxBySeq(i) + 1) + '轮结束前</span>';
    h += '<select id="hce-lh-' + i + '" onchange="hceSyncScalars()">' + hcePlayerOptions(ids, lc.h, true) + '</select>';
    h += '<span class="hce-arrow">给</span>';
    h += '<select id="hce-lt-' + i + '" onchange="hceSyncScalars()">' + hcePlayerOptions(ids, lc.t, true) + '</select>';
    h += '<select id="hce-lres-' + i + '" onchange="hceSyncScalars()">'
      + '<option value="good"' + (lc.res === 'good' ? ' selected' : '') + '>好人</option>'
      + '<option value="evil"' + (lc.res === 'evil' ? ' selected' : '') + '>反方</option>'
      + '<option value="skip"' + (lc.res === 'skip' ? ' selected' : '') + '>不报</option>'
      + '<option value="unknown"' + (lc.res === 'unknown' ? ' selected' : '') + '>未说明</option>'
      + '<option value="refused"' + (lc.res === 'refused' ? ' selected' : '') + '>拒绝说明</option>'
      + '<option value=""' + (!lc.res ? ' selected' : '') + '>待反馈</option></select>';
    h += '<button type="button" class="hce-mini danger" data-li="' + i + '" onclick="hceDelLch(this)">删</button>';
    h += '</div>';
  }
  h += '<div class="hce-btns"><button type="button" class="btn small" onclick="hceAddLch()">+ 增加一条湖中女神</button></div>';
  h += '</div>';

  // 最后一次提案的队伍变化需联动本轮执行队伍
  h += '<div class="hce-sec">';
  h += '<div class="hce-sec-title">王者之剑</div>';
  if (!E.ex.length) {
    h += '<div class="hce-empty">无记录</div>';
  }
  for (i = 0; i < E.ex.length; i++) {
    var exr = E.ex[i];
    h += '<div class="hce-line">';
    h += '<span class="hce-lnum">第</span><input type="number" min="1" class="hce-lr" id="hce-exr-' + i + '" value="' + hceNum(exr.r) + '" onchange="hceSyncScalars()"><span class="hce-lnum">轮</span>';
    h += '<select id="hce-exh-' + i + '" onchange="hceSyncScalars()">' + hcePlayerOptions(ids, exr.h, true) + '</select>';
    h += '<span class="hce-arrow">→</span>';
    h += '<select id="hce-ext-' + i + '" onchange="hceSyncScalars()">' + hcePlayerOptions(ids, exr.t, true) + '</select>';
    h += '<select id="hce-exu-' + i + '" onchange="hceSyncScalars()">'
      + '<option value="0"' + (!exr.u ? ' selected' : '') + '>未使用</option>'
      + '<option value="1"' + (exr.u ? ' selected' : '') + '>已使用</option></select>';
    h += '<select id="hce-excd-' + i + '" onchange="hceSyncScalars()">'
      + '<option value="fail_to_success"' + (exr.cd === 'fail_to_success' ? ' selected' : '') + '>失败→成功</option>'
      + '<option value="success_to_fail"' + (exr.cd === 'success_to_fail' ? ' selected' : '') + '>成功→失败</option>'
      + '<option value="unknown"' + (exr.cd === 'unknown' ? ' selected' : '') + '>未说明</option>'
      + '<option value="refused"' + (exr.cd === 'refused' ? ' selected' : '') + '>拒绝说明</option>'
      + '<option value=""' + (!exr.cd ? ' selected' : '') + '>待反馈</option></select>';
    h += '<button type="button" class="hce-mini danger" data-ei="' + i + '" onclick="hceDelEx(this)">删</button>';
    h += '</div>';
  }
  h += '<div class="hce-btns"><button type="button" class="btn small" onclick="hceAddEx()">+ 增加一条王者之剑</button></div>';
  h += '</div>';

  body.innerHTML = h;
}

/* ---------- 交互 ---------- */
function hceSyncScalars() {
  var E = hceE();
  if (!E) return;
  var t;
  t = hceVal('hce-date'); if (t !== null) E.date = t;
  t = hceVal('hce-st'); if (t !== null) E.st = t;
  t = hceVal('hce-et'); if (t !== null) E.et = t;
  t = hceVal('hce-w'); if (t !== null) E.w = (t === 'evil' ? 'evil' : 'good');
  t = hceVal('hce-at'); if (t !== null) E.at = parseInt(t, 10);
  t = hceVal('hce-as'); if (t !== null) E.as = (t === '1');
  t = hceVal('hce-aar'); if (t !== null) E.aar = hceNum(t);
  t = hceVal('hce-afm'); if (t !== null) E.afm = (t === '1');

  for (var i = 0; i < E.players.length; i++) {
    t = hceVal('hce-pn-' + i); if (t !== null) E.players[i].n = String(t).trim();
    t = hceVal('hce-pr-' + i); if (t !== null) E.players[i].r = t;
    var fel = document.getElementById('hce-pf-' + i);
    if (fel) E.players[i].f = !!fel.checked;
  }

  for (var mi = 0; mi < E.missions.length; mi++) {
    var mm = E.missions[mi];
    t = hceVal('hce-mres-' + mi); if (t !== null) mm.res = t;
    t = hceVal('hce-mld-' + mi); if (t !== null) mm.ld = parseInt(t, 10);
    t = hceVal('hce-mfc-' + mi); if (t !== null) mm.fc = hceNum(t);
    for (var ai = 0; ai < mm.attempts.length; ai++) {
      t = hceVal('hce-attld-' + mi + '-' + ai);
      if (t !== null) mm.attempts[ai].ld = parseInt(t, 10);
    }
  }

  for (var li = 0; li < E.lch.length; li++) {
    E.lch[li].r = ladyRoundIdxBySeq(li);   // v266：湖女回合按序号固定归属，不再手填
    t = hceVal('hce-lh-' + li); if (t !== null) E.lch[li].h = parseInt(t, 10);
    t = hceVal('hce-lt-' + li); if (t !== null) E.lch[li].t = parseInt(t, 10);
    t = hceVal('hce-lres-' + li); if (t !== null) E.lch[li].res = t;
  }

  for (var ei = 0; ei < E.ex.length; ei++) {
    t = hceVal('hce-exr-' + ei); if (t !== null) E.ex[ei].r = hceNum(t);
    t = hceVal('hce-exh-' + ei); if (t !== null) E.ex[ei].h = parseInt(t, 10);
    t = hceVal('hce-ext-' + ei); if (t !== null) E.ex[ei].t = parseInt(t, 10);
    t = hceVal('hce-exu-' + ei); if (t !== null) E.ex[ei].u = (t === '1');
    t = hceVal('hce-excd-' + ei); if (t !== null) E.ex[ei].cd = t;
  }
}

/* ---------- 交互 ---------- */
function hceToggleIn(arr, val) {
  var pos = arr.indexOf(val);
  if (pos === -1) { arr.push(val); arr.sort(function(a, b) { return a - b; }); return true; }
  arr.splice(pos, 1);
  return false;
}

function hceToggleTeam(btn) {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  var mi = parseInt(btn.getAttribute('data-mi'), 10);
  var p = parseInt(btn.getAttribute('data-p'), 10);
  if (isNaN(mi) || isNaN(p) || !E.missions[mi]) return;
  hceToggleIn(E.missions[mi].team, p);
  hceRenderBody();
}

function hceToggleAttemptTeam(btn) {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  var mi = parseInt(btn.getAttribute('data-mi'), 10);
  var ai = parseInt(btn.getAttribute('data-ai'), 10);
  var p = parseInt(btn.getAttribute('data-p'), 10);
  if (isNaN(mi) || isNaN(ai) || isNaN(p)) return;
  var mm = E.missions[mi];
  if (!mm || !mm.attempts[ai]) return;
  hceToggleIn(mm.attempts[ai].team, p);
  // 最后一次提案的队伍变化需联动本轮执行队伍
  if (ai === mm.attempts.length - 1) hceApplyVerdict(mi, true);
  hceRenderBody();
}

// 逐人切换 同意 / 反对
function hceSetVote(btn) {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  var mi = parseInt(btn.getAttribute('data-mi'), 10);
  var ai = parseInt(btn.getAttribute('data-ai'), 10);
  var p = parseInt(btn.getAttribute('data-p'), 10);
  var v = btn.getAttribute('data-v');
  if (isNaN(mi) || isNaN(ai) || isNaN(p)) return;
  var mm = E.missions[mi];
  if (!mm || !mm.attempts[ai]) return;
  var att = mm.attempts[ai];
  if (att.votes[p] === v) delete att.votes[p];
  else att.votes[p] = (v === 'approve' ? 'approve' : 'reject');
  // 最后一轮提案的投票直接决定本轮通过/否决，切换后立即重算
  if (ai === mm.attempts.length - 1) hceApplyVerdict(mi, true);
  hceRenderBody();
}

function hceToggleFv(btn) {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  var mi = parseInt(btn.getAttribute('data-mi'), 10);
  var p = parseInt(btn.getAttribute('data-p'), 10);
  if (isNaN(mi) || isNaN(p)) return;
  var mm = E.missions[mi];
  if (!mm) return;
  var limit = hceFvLimit(mi, mm, mm.team.length, E.pc);
  var on = mm.fv.indexOf(p) !== -1;
  if (!on && limit > 0 && mm.fv.length >= limit) {
    toast('本轮失败票归属最多 ' + limit + ' 人，请先取消其他人', 'warn');
    return;
  }
  hceToggleIn(mm.fv, p);
  hceSyncVoteDerived();
  hceRenderBody();
}

// 队伍/结果变化后清理不合规的失败票归属（不改结果，仅保持数据自洽）
function hceSyncVoteDerived() {
  var E = hceE();
  if (!E) return;
  for (var mi = 0; mi < E.missions.length; mi++) {
    var mm = E.missions[mi];
    var limit = hceFvLimit(mi, mm, mm.team.length, E.pc);
    if (limit <= 0) { mm.fv = []; continue; }
    if (mm.fv.length > limit) mm.fv = mm.fv.slice(0, limit);
  }
}

function hceAddAttempt(btn) {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  var mi = parseInt(btn.getAttribute('data-mi'), 10);
  if (isNaN(mi) || !E.missions[mi]) return;
  var mm = E.missions[mi];
  var last = mm.attempts[mm.attempts.length - 1];
  mm.attempts.push({ ld: last ? last.ld : mm.ld, team: [], votes: {} });
  hceRenderBody();
}

function hceDelAttempt(btn) {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  var mi = parseInt(btn.getAttribute('data-mi'), 10);
  var ai = parseInt(btn.getAttribute('data-ai'), 10);
  if (isNaN(mi) || isNaN(ai)) return;
  var mm = E.missions[mi];
  if (!mm || mm.attempts.length <= 1) return;
  mm.attempts.splice(ai, 1);
  hceRenderBody();
}

// 按最后一次提案的投票结果重算「通过/否决」相关字段（投票切换时自动调用，也可手动触发）：
//   通过 → 执行队伍 = 最后一次提案队伍、队长 = 提案队长（结果保持用户选择）
  // 玩家与身份
function hceApplyVerdict(mi, silent) {
  var E = hceE();
  if (!E) return null;
  var mm = E.missions[mi];
  if (!mm || !mm.attempts.length) return null;
  var att = mm.attempts[mm.attempts.length - 1];
  var st = hceAttemptStat(att, E.pc);
  if (st.pass) {
    mm.team = att.team.slice();
    mm.team.sort(function(a, b) { return a - b; });
    mm.ld = att.ld;
    // v196：由否决切回通过时恢复原本的任务结果，避免投票来回切换后结果被永久清空
    if (!mm.res) mm.res = mm.res0 || '';
  } else {
    mm.team = [];
    mm.res = '';
    mm.fv = [];
  }
  hceSyncVoteDerived();
  if (!silent) toast('第' + (mi + 1) + '轮判定：' + (st.pass ? '通过' : '否决') + '（同意 ' + st.ap + ' : 反对 ' + st.rj + '）', 'ok');
  return st;
}

function hceRecalcMission(btn) {
  hceSyncScalars();
  var mi = parseInt(btn.getAttribute('data-mi'), 10);
  if (isNaN(mi)) return;
  hceApplyVerdict(mi, false);
  hceRenderBody();
}

function hceAddLch() {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  E.lch.push({ r: E.lch.length + 1, h: -1, t: -1, res: '' });
  hceRenderBody();
}

function hceDelLch(btn) {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  var li = parseInt(btn.getAttribute('data-li'), 10);
  if (isNaN(li)) return;
  E.lch.splice(li, 1);
  hceRenderBody();
}

function hceAddEx() {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  E.ex.push({ r: E.ex.length + 1, ld: -1, h: -1, u: false, t: -1, cd: '' });
  hceRenderBody();
}

function hceDelEx(btn) {
  hceSyncScalars();
  var E = hceE();
  if (!E) return;
  var ei = parseInt(btn.getAttribute('data-ei'), 10);
  if (isNaN(ei)) return;
  E.ex.splice(ei, 1);
  hceRenderBody();
}

/* ---------- 保存 ---------- */
function saveHistoryEdit() {
  var E = hceE();
  if (!E) return;
  hceSyncScalars();
  var history = loadHistory();
  var idx = resolveHistoryIdx(window._hce.key, history);
  if (idx < 0) { toast('记录已不存在，无法保存', 'warn'); return; }
  var raw = history[idx];
  // v233：写回前统一为纯 v2 结构。旧版直接深拷贝 raw 后追加 v2 字段，若 raw 是 v1 老记录（date/winner/missions/identities），
  // 保存后记录同时带 d/w 与 date/winner，isRecordV2 判为 v2，fromRecordV2 只读映射字段，
  // 导致 activeRoles/roundTendencies/identityMarks/currentRound 等未映射数据被丢弃。
  var V1_KEYS = ['date','startTime','endTime','playerCount','winner','identities','lancelotFlips','activeRoles','roundTendencies','v7Scores','assassinTarget','assassinSuccess','assassinAfterRound','assassinFromMission','huntFollow','currentRound','identityMarks','missions','ladyCheckHistory','excaliburEnabled','excaliburHistory','forceEnded','forceEndReason','forceEndTime','_supabaseId'];
  var updated;
  if (isRecordV2(raw)) {
    updated = JSON.parse(JSON.stringify(raw));
    for (var vk = 0; vk < V1_KEYS.length; vk++) delete updated[V1_KEYS[vk]];
  } else {
    updated = toRecordV2(normalizeRecord(raw)) || {};
    if (raw._uuid && !updated._uuid) updated._uuid = raw._uuid;
    if (raw.key && !updated.key) updated.key = raw.key;
  }

  // 每轮任务
  var ids = [];
  var lf = {};
  for (var i = 0; i < E.players.length; i++) {
    var p = E.players[i];
    var nm = String(p.n || '').trim();
    if (!nm) { toast('玩家名称不能为空', 'warn'); return; }
    if (!p.r) { toast('请为所有玩家选择身份', 'warn'); return; }
    ids.push({ n: nm, r: p.r, i: (p.i != null ? p.i : i) });
    if (p.f) lf[(p.i != null ? p.i : i)] = true;
  }
  for (var ni = 0; ni < ids.length; ni++) {
    for (var nj = ni + 1; nj < ids.length; nj++) {
      if (ids[ni].n === ids[nj].n) { toast('名字「' + ids[ni].n + '」重复', 'warn'); return; }
    }
  }
  function lbl(x) { return hceLabelAt(ids, x); }
  function voteMap(votes) {
    var out = {};
    for (var k in votes) {
      if (votes[k] !== 'approve' && votes[k] !== 'reject') continue;
      var li = parseInt(k, 10);
      if (isNaN(li) || li < 0 || li >= ids.length) continue;
      out[lbl(li)] = votes[k];
    }
    return out;
  }

  updated.ids = ids;
  updated.lf = lf;
  updated.d = E.date;
  updated.st = E.st;
  updated.et = E.et;
  updated.w = (E.w === 'evil' ? 'evil' : 'good');
  updated.at = (E.at >= 0 && E.at < ids.length) ? lbl(E.at) : '';
  updated.as = !!E.as;
  updated.aar = hceNum(E.aar);
  updated.afm = !!E.afm;

  // 每轮任务
  var rawMs = (updated.ms && updated.ms.length) ? updated.ms : [];
  var newMs = [];
  for (var mi = 0; mi < E.missions.length; mi++) {
    var mm = E.missions[mi];
    var old = rawMs[mi] || {};
    var vm = {};
    vm.r = mi;
    if (old.s != null) vm.s = old.s;
    else if (mm.team.length) vm.s = mm.team.length;
    vm.ld = lbl(mm.ld);
    vm.t = mm.team.map(function(x) { return lbl(x); });
    vm.res = mm.res || '';
    /* v282：未进行的轮次（没有执行队伍）一律不写任务结果。
       编辑弹窗的历史默认值、以及旧数据里残留的结果，都会在这里被清掉，避免空轮被当作成功计入统计。 */
    if (!mm.team.length) vm.res = '';
    vm.fc = hceNum(mm.fc);
    vm.sf = hceNum(old.sf);
    if (old.lf2 !== undefined) vm.lf2 = old.lf2;
    if (mm.fv.length) vm.fv = mm.fv.map(function(x) { return lbl(x); });
    var last = mm.attempts[mm.attempts.length - 1];
    if (last) vm.v = voteMap(last.votes);
    var oldLa = old.la || [];
    vm.la = mm.attempts.map(function(att, ai) {
      var oa = oldLa[ai] || {};
      var item = {
        t: att.team.map(function(x) { return lbl(x); }),
        v: voteMap(att.votes),
        ld: lbl(att.ld)
      };
      /* v267：编辑保存时保留发起结果与被否决队伍的王者之剑记录（持剑者/用剑目标） */
      if (oa.ap !== undefined) item.ap = !!oa.ap;
      else if (att.approved !== undefined) item.ap = !!att.approved;
      if (oa.ex) item.ex = JSON.parse(JSON.stringify(oa.ex));
      return item;
    });
    newMs.push(vm);
  }
  updated.ms = newMs;

  // 湖中女神
  var oldLch = updated.lch || [];
  if (E.lch.length) {
    var newLch = [];
    for (var li2 = 0; li2 < E.lch.length; li2++) {
      var lc = E.lch[li2];
      var nl = JSON.parse(JSON.stringify(oldLch[li2] || {}));
      nl.r = ladyRoundIdxBySeq(li2);   // v266：湖女回合按序号固定归属
      nl.h = (lc.h >= 0 ? lbl(lc.h) : '');
      nl.hn = (lc.h >= 0 ? hceNameAt(ids, lc.h) : '');
      nl.t = (lc.t >= 0 ? lbl(lc.t) : '');
      nl.tn = (lc.t >= 0 ? hceNameAt(ids, lc.t) : '');
      nl.res = lc.res || '';
      newLch.push(nl);
    }
    updated.lch = newLch;
  } else {
    delete updated.lch;
  }

  // 王者之剑
  var oldEx = updated.ex || [];
  if (E.ex.length) {
    var newEx = [];
    for (var ei2 = 0; ei2 < E.ex.length; ei2++) {
      var exr = E.ex[ei2];
      var ne = JSON.parse(JSON.stringify(oldEx[ei2] || {}));
      ne.r = hceNum(exr.r) || (ei2 + 1);
      ne.ld = (exr.ld >= 0 ? lbl(exr.ld) : '');
      ne.ldn = (exr.ld >= 0 ? hceNameAt(ids, exr.ld) : '');
      ne.h = (exr.h >= 0 ? lbl(exr.h) : '');
      ne.hn = (exr.h >= 0 ? hceNameAt(ids, exr.h) : '');
      ne.u = !!exr.u;
      ne.t = (exr.t >= 0 ? lbl(exr.t) : '');
      ne.tn = (exr.t >= 0 ? hceNameAt(ids, exr.t) : '');
      ne.cd = exr.cd || '';
      newEx.push(ne);
    }
    updated.ex = newEx;
  } else {
    delete updated.ex;
  }

  // v281：写回前补齐唯一标识，避免编辑后记录丢 _sid/_uuid（会让删除黑名单与定位失效）
  if (!updated._uuid && raw._uuid) updated._uuid = raw._uuid;
  if (!updated._sid && (raw._sid || raw._supabaseId)) updated._sid = raw._sid || raw._supabaseId;

  history[idx] = updated;
  saveHistory(history);

  // 云端同步（按 _sid 更新同一条记录）
  try {
    var sb = getSupabase();
    var sid = raw._sid || updated._sid || raw._supabaseId || '';
    if (sb && sid) {
      // v281：同时写回完整字段 game_data，避免 game_data.date 仍停留在旧日期，
      // 与 game_data_v2.d 不一致（按 game_data 读取/统计的路径会显示旧日期）。
      var payload = { game_data_v2: updated };
      try {
        var legacyRec = fromRecordV2(updated);
        if (legacyRec && typeof legacyRec === 'object') payload.game_data = legacyRec;
      } catch (eLG) { console.warn('[HistoryEdit] build game_data failed', eLG); }
      sb.from('game_records').update(payload).eq('id', sid).then(function(res) {
        if (res.error) console.warn('[Supabase] update failed:', res.error);
      });
    }
  } catch (e) { console.warn('[HistoryEdit] supabase update error', e); }

  var newKey = recKeyOf(updated);
  window._hce = null;
  toast('已保存，统计与复盘已重算', 'ok');
  try { if (typeof renderStats === 'function') renderStats(); } catch (e2) { console.warn('[HistoryEdit] renderStats error', e2); }
  try { if (typeof renderHistoryList === 'function') renderHistoryList(); } catch (e3) {}
  openHistoryModal(newKey);
}


function escAttr(s) {
  return (s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}

/* ==================== v175: 夜间动态身份语音播报（Web Speech API） ==================== */
/* 说明：不打包任何音频，全部由浏览器 window.speechSynthesis 实时朗读；
   播报台词按本场实际角色池（state.activeRoles / state.playerRoles / state.myRole）动态拼装，
   角色不存在则整段跳过。变量与函数统一使用 NV / nv 前缀，避免与既有 speech* 发言阶段逻辑冲突。 */

var NV_EVIL_OPEN = ['莫甘娜', '刺客', '莫德雷德', '爪牙'];     // 睁眼互认的红色方
var NV_EVIL_THUMB = ['莫甘娜', '刺客', '爪牙', '奥伯伦', '兰斯洛特(红)']; // 给梅林竖拇指（= 红色方 - 莫德雷德）
var NV_GAP_MIN = 0;
var NV_GAP_MAX = 10;      // v179：逐句停顿支持 0~10 秒
var NV_GAP_STEP = 0.5;    // v179：步长 0.5 秒
var NV_GAP_DEFAULT = 3;

/* v183：播报倍速档位（只作用于语音 utterance.rate，不改音色、停顿与背景乐） */
var NV_RATE_OPTS = [0.5, 0.75, 1, 1.25, 1.5];   // v184：删除 ×2，仅保留五档
var NV_RATE_DEFAULT = 1;

/* v190：真人感策略（默认开启，可在面板内关闭）
   - 角色名字片段单独朗读，语速乘名字放慢系数（只作用于名字，其余不变）
   - 句内按标点做短停顿（不改逐句停顿秒数）
   - 音高轻微下压到更自然区间
   v191：名字放慢仅作用于「红色方请睁开眼睛」「红色方竖大拇指」两个环节，且系数可调 */
var NV_NAME_RATE_DEFAULT = 0.80;                              // 名字放慢默认系数（1.00 = 正常语速）
var NV_NAME_RATES = [0.8, 0.9, 1.0, 1.1];                     // v242：删除 0.82、新增 1.10（0.80 / 0.90 / 1.00 / 1.10）
// v191：按 step 键名判定是否命中名字放慢（不按序号，避免有/无红兰斯洛特两种局错位）
var NV_NAME_STEPS = { '红色方请睁开眼睛': 1, '红色方竖大拇指': 1 };
// v239：名字播报改为「全局生效 + 逐名成段」——句中只要出现两个及以上并列角色名就切名字段，
//        每个名字单独成一段朗读（各自放慢 + 名字之间留白），播报字幕同样一名一行
var NV_NAME_PAUSE = 300;   // v239：相邻两个名字之间的留白（毫秒）
var NV_NAME_RATE = NV_NAME_RATE_DEFAULT;   // 兼容旧引用（面板只读展示用）
var NV_PITCH = 0.95;          // 真人感开启时的音高
var NV_HUMAN_DEFAULT = true;
// 句内标点微停顿（毫秒），仅句内使用，与 NV.gaps 的逐句停顿互不影响
var NV_PAUSE_CHARS = {
  '，': 120, '、': 100, '；': 130, '：': 130, ',': 120, ';': 130, ':': 130,
  '。': 240, '！': 240, '？': 240, '!': 240, '?': 240, '.': 240, '…': 200
};

var NV = {
  lines: [],
  idx: -1,
  playing: false,
  paused: false,
  finished: false,
  gap: NV_GAP_DEFAULT,   // 默认停顿（统一值）
  rate: NV_RATE_DEFAULT, // v183：播报倍速（1 = 原速，只影响 utterance.rate）
  human: NV_HUMAN_DEFAULT, // v190：真人感（名字减速 + 句内标点微停顿 + 音高微调）
  nameRate: NV_NAME_RATE_DEFAULT, // v191：名字放慢系数（仅两个目标环节生效，1.00 = 正常语速）
  gaps: {},              // v179：按步骤名索引的逐句停顿时长
  timer: null,
  utter: null,
  seq: 0,
  supported: false,
  open: false
};

// v181：开局停在队长页由用户选队长（'choose'），确认后置 'none'；'pending' 为旧版状态保留兼容
var NV_PROMPT = 'none';
// v181：播报询问是否已处理（已被点过「开始/跳过播报」后不再显示该按钮组）
var NV_ASKED = false;
// v183：队长已确认的停留态下点了「开始语音播报」，播报结束/关闭面板后再进组队页
var NV_PENDING_ENTER = false;

(function nvInitEnv() {
  try {
    NV.supported = !!(window && window.speechSynthesis && window.SpeechSynthesisUtterance);
  } catch (e) {
    NV.supported = false;
  }
  try {
    var g = parseFloat(localStorage.getItem('avalon_voice_gap'));
    if (!isNaN(g) && g >= NV_GAP_MIN && g <= NV_GAP_MAX) NV.gap = g;
  } catch (e) {}
  // v179：逐句停顿设置（按步骤名索引；缺项回退默认 3 秒）
  try {
    var rawGaps = localStorage.getItem('avalon_voice_gaps');
    if (rawGaps) {
      var gapObj = JSON.parse(rawGaps);
      if (gapObj && typeof gapObj === 'object') {
        for (var gk in gapObj) {
          if (!Object.prototype.hasOwnProperty.call(gapObj, gk)) continue;
          var gv = parseFloat(gapObj[gk]);
          if (!isNaN(gv)) NV.gaps[gk] = nvClampGap(gv);
        }
      }
    }
  } catch (e) {}
  // v183：播报倍速（持久化，非法值回退 1 倍）
  // v184：删除 ×2 后，历史持久化的 2 读取时回落 ×1，并把规范值写回，避免残留非法档
  try {
    var rawRate = localStorage.getItem('avalon_voice_rate');
    NV.rate = nvClampRate(rawRate);
    if (rawRate !== null && String(NV.rate) !== String(rawRate)) {
      localStorage.setItem('avalon_voice_rate', String(NV.rate));
    }
  } catch (e) {}
  // v190：真人感开关（默认开启；旧用户无该键时按默认开启）
  try {
    var rawHuman = localStorage.getItem('avalon_voice_human');
    if (rawHuman === '0') NV.human = false;
    else if (rawHuman === '1') NV.human = true;
  } catch (e) {}
  // v191：名字放慢系数（持久化，非法值回退默认 0.82）
  try {
    var rawNameRate = localStorage.getItem('avalon_voice_name_rate');
    NV.nameRate = nvClampNameRate(rawNameRate === null ? NV_NAME_RATE_DEFAULT : parseFloat(rawNameRate));
    if (rawNameRate !== null && !nvNameRateEqual(parseFloat(rawNameRate), NV.nameRate)) {
      localStorage.setItem('avalon_voice_name_rate', String(NV.nameRate));
    }
  } catch (e) {}
      // 本场没有需要睁眼互认的红色方，只念红色兰斯洛特竖大拇指
  if (NV.supported) {
    try {
      window.speechSynthesis.getVoices();
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', function () {});
      }
    } catch (e) {}
  }
})();

/* ---------- iOS / 移动端首次手势解锁 ---------- */
function nvUnlockSpeech() {
  nvAudioUnlock();        // v199: iOS 需在同一手势调用栈内解锁 Audio，后续切 src 才能自动播放
  if (!NV.supported) return;
  // v198：iOS/iPadOS 上不要用「空 utterance 解锁」——Safari 会把空队列视为一次未完成的语音任务，
  // 随后真正的台词容易连同一个空 utterance 一起被 cancel 掉，表现就是完全没声音。
  // iOS 的解锁由「点击播放」时同步 speak 真实台词完成（手势栈内第一次 speak 即视为授权）。
  if (NV_IOS) {
    try { window.speechSynthesis.getVoices(); } catch (e) {}
    try { if (window.speechSynthesis.paused) window.speechSynthesis.resume(); } catch (e) {}
    if (!NV._voice) { try { NV._voice = nvPickVoice(); } catch (e2) {} }
    return;
  }
  try {
    var u = new SpeechSynthesisUtterance(' ');
    u.lang = 'zh-CN';
    u.volume = 0;
    u.rate = 1;
    window.speechSynthesis.speak(u);
    setTimeout(function () {
      // v179：若此时已经在朗读正式台词，不要用解锁用的空 utterance 取消它
      if (NV.playing || NV._started) return;
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }, 220);
  } catch (e) {}
}

/* ---------- 语音选择（v177：严格 zh-CN 标准普通话，排除港台/粤语音色） ---------- */
// v190：偏好名单扩充到微软主流中文神经音色（Natural / Neural 家族）
var NV_VOICE_PREF = ['Xiaoxiao', 'Yunxi', 'Yunyang', 'Yunxia', 'Xiaoyi', 'Yunjian', 'Huihui'];
/* v198：iOS / iPadOS 平台识别（iPadOS 13+ 的 UA 伪装成 Macintosh，用 maxTouchPoints 兜底） */
var NV_IOS = (function () {
  try {
    var ua = String(navigator.userAgent || '');
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    if (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1) return true;
    return false;
  } catch (e) { return false; }
})();
/* v198：iOS 只有 Apple 系统内置中文音色（无 Microsoft Natural/Neural 云端音色）；
   优先 Tingting/Sinji(婷婷/善怡)、Meijia(美嘉)，其次 Li-mu/Yu-shu 等，均为本机音色可在手势栈内同步使用 */
var NV_IOS_VOICE_PREF = ['Tingting', 'Ting-Ting', 'Ting', 'Meijia', 'Mei-Jia', 'Sinji', 'Sin-Ji', 'Li-mu', 'Li Mu', 'Yu-shu', 'Yu Shu', 'Lili', 'Liang', 'Han'];
// v190：高质量音色门槛，低于该分数即视为「无高质量音色」，回落最佳可用 zh-CN 音色但不再做音高/语速美化
var NV_VOICE_GOOD = 18;
// v198：iOS 系统内置中文音色拿不到 Microsoft Natural 高分，单独设一档门槛，保证名字放慢/真人感仍按原逻辑生效
var NV_VOICE_GOOD_IOS = 10;
function nvVoiceGoodThreshold() { return NV_IOS ? NV_VOICE_GOOD_IOS : NV_VOICE_GOOD; }
// 港台 / 粤语音色黑名单（名称或 voiceURI 命中即排除）
var NV_VOICE_BLOCK = /粤|粵|Cantonese|Hong\s*Kong|香港|Taiwan|台灣|台湾|Hant/i;

function nvGetVoices() {
  try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
}

function nvNormalizeLang(v) {
  if (!v || !v.lang) return '';
  return String(v.lang).replace(/_/g, '-').toLowerCase();
}

// 只接受大陆普通话标识（zh-CN / zh-CHS / zh-Hans），其余（zh-HK / zh-TW / yue 等）一律不算候选
function nvIsZhCN(v) {
  if (!v) return false;
  var lang = nvNormalizeLang(v);
  if (!lang) return false;
  // v198：iOS 部分版本返回 zh-Hans-CN / zh-chs 变体，放宽为前缀匹配（仍排除 zh-HK / zh-TW）
  if (!/^zh-(cn|chs|hans)(-|$)/.test(lang)) return false;
  if (NV_VOICE_BLOCK.test((v.name || '') + ' ' + (v.voiceURI || ''))) return false;
  return true;
}

function nvScoreVoice(v) {
  return nvVoiceScoreDetail(v).score;
}

// v190：生成候选音色评分表（含被排除的港台/粤语候选，便于核对）
function nvVoiceScoreDetail(v) {
  var name = (v && v.name) || '';
  var uri = (v && v.voiceURI) || '';
  var all = name + ' ' + uri;
  var score = 0, notes = [], i;
  // v198：iOS/iPadOS 只有 Apple 系统内置音色，按 Apple 中文音色名与 TTS 归属加分
  if (NV_IOS && /Tingting|Ting-Ting|^Ting|Meijia|Mei-Jia|Sinji|Sin-Ji|Li-?mu|Yu-?shu|Lili|Liang|Han/i.test(all)) {
    score += 12; notes.push('iOS内置中文+12');
  }
  if (NV_IOS && /com\.apple\.tts|speechsynthesis/i.test(uri)) { score += 6; notes.push('AppleTTS+6'); }
  if (/Microsoft/i.test(all)) { score += 5; notes.push('Microsoft+5'); }
  if (/Natural/i.test(all)) { score += 10; notes.push('Natural+10'); }
  else if (/Neural/i.test(all)) { score += 8; notes.push('Neural+8'); }
  if (/Online/i.test(all)) { score += 3; notes.push('Online+3'); }         // 云端神经音色（仍在浏览器内置范围内）
  // v198：偏好名单按平台切换（iOS 用 Apple 内置中文音色名，桌面仍用微软神经音色）
  var nvPrefList = NV_IOS ? NV_IOS_VOICE_PREF : NV_VOICE_PREF;
  for (i = 0; i < nvPrefList.length; i++) {
    if (new RegExp(nvPrefList[i], 'i').test(all)) { score += 10; notes.push(nvPrefList[i] + '+10'); break; }
  }
  if (/Desktop/i.test(all)) { score -= 8; notes.push('LegacyDesktop-8'); } // 老 SAPI5 机械音色降权
  if (/eSpeak|Festival|Pico|compact|Compact/i.test(all)) { score -= 6; notes.push('Synth-6'); }
  return { score: score, notes: notes };
}

// v190：生成候选音色评分表（含被排除的港台/粤语候选，便于核对）
function nvVoiceReport() {
  var vs = nvGetVoices(), rows = [], i, d;
  for (i = 0; i < vs.length; i++) {
    var v = vs[i];
    var cand = nvIsZhCN(v);
    d = nvVoiceScoreDetail(v);
    rows.push({
      name: v.name || '',
      lang: v.lang || '',
      uri: v.voiceURI || '',
      candidate: cand,
      score: cand ? d.score : -1,
      notes: cand ? d.notes.join(' ') : '非 zh-CN 普通话（已排除）'
    });
  }
  rows.sort(function (a, b) { return b.score - a.score; });
  var picked = NV._voice ? NV._voice.name : null;
  var ps = 0;
  for (i = 0; i < rows.length; i++) if (rows[i].name === picked) ps = rows[i].score;
  return {
    total: vs.length,
    zhcnCount: rows.filter(function (r) { return r.candidate; }).length,
    threshold: nvVoiceGoodThreshold(),
    picked: picked,
    pickedScore: ps,
    pickedHighQuality: !!picked && ps >= nvVoiceGoodThreshold(),
    rows: rows
  };
}

function nvPickVoice() {
  if (!NV.supported) return null;
  var vs = nvGetVoices();
  if (!vs.length) return null;
  var best = null, bestScore = -1, i, v, s;
  for (i = 0; i < vs.length; i++) {
    v = vs[i];
    if (!nvIsZhCN(v)) continue;
    s = nvScoreVoice(v);
    if (s > bestScore) { bestScore = s; best = v; }
  }
  // 绝不回退到 zh-HK / zh-TW / 粤语音色：无 zh-CN 候选时返回 null
  NV._voiceScore = best ? bestScore : 0;
  NV._voiceGood = !!best && bestScore >= nvVoiceGoodThreshold();
  return best;
}

/* v198：iOS 同步取音色 —— iOS 要求首次 speak 必须落在用户手势调用栈内，
   任何 await/setTimeout 之后再 speak 都会静默失败；因此这里只做「立刻能拿到就拿」，
   拿不到就先不带 voice（交给 lang=zh-CN 的系统默认中文），同时后台等 voiceschanged 升级。 */
function nvResolveVoiceSync() {
  var v = NV._voice || nvPickVoice();
  if (v) { NV._voice = v; nvRefreshVoiceTip(); return v; }
  if (!NV._voiceWaitBound) {
    NV._voiceWaitBound = true;
    var onChanged = function () {
      var picked = nvPickVoice();
      if (!picked) return;
      NV._voice = picked;
      try { window.speechSynthesis.removeEventListener('voiceschanged', onChanged); } catch (e) {}
      nvRefreshVoiceTip();
    };
    try { window.speechSynthesis.addEventListener('voiceschanged', onChanged); } catch (e) {}
    var waited = 0;
    var poll = function () {
      if (NV._voice || !NV.supported) return;
      var picked = nvPickVoice();
      if (picked) { NV._voice = picked; nvRefreshVoiceTip(); return; }
      waited += 200;
      if (waited <= 3000) setTimeout(poll, 200);
    };
    setTimeout(poll, 200);
  }
  return null;
}

/* v198：iOS 音色说明（拟真音色在 iOS 不可用时明确告知，不静默无声） */
function nvRefreshVoiceTip() {
  var tip = document.getElementById('nv-tip');
  if (!tip) return;
  // v199：有离线神经音色音频包时，不再展示「回退系统内置音色」提示
  if (nvAudioAvailable()) { tip.textContent = nvAudioTipText(); return; }
  // v199：音频包整体失败时，明确提示已回退系统语音（不被 iOS 音色提示覆盖）
  if (NV_AU.disabled) { tip.textContent = nvAudioTipText(); return; }
  if (!NV_IOS || !NV.supported) return;
  var v = NV._voice;
  var name = v ? (v.name || v.voiceURI || '系统内置普通话') : '';
  if (name) {
    tip.textContent = 'iOS/iPadOS 不提供「语音拟真」云端神经音色，已自动回退为系统内置中文音色「' + name + '」朗读；'
      + '若想更自然，可在 设置 > 辅助功能 > 朗读内容 > 声音 > 中文 中下载「美嘉 / 善怡（增强）」后重新打开本面板。';
  } else {
    tip.textContent = 'iOS/iPadOS 暂无可用中文音色，已按 lang=zh-CN 交给系统默认中文朗读；'
      + '若完全没有声音，请在 设置 > 辅助功能 > 朗读内容 > 声音 中下载中文语音包后重试。';
  }
}

// 语音列表在多数浏览器是异步加载的：等 voiceschanged / 轮询，最多等 1.5s
function nvResolveVoice(cb) {
  if (NV._voice) { cb(NV._voice); return; }
  var done = false;
  var finish = function (v) {
    if (done) return;
    done = true;
    NV._voice = v || null;
    cb(NV._voice);
  };
  var first = nvPickVoice();
  if (first) { finish(first); return; }
  if (nvGetVoices().length) { finish(null); return; }   // 列表已就绪但没有 zh-CN 音色
  var waited = 0, step = 120, limit = 1500;
  var onChanged = function () {
    var v = nvPickVoice();
    if (v) { cleanup(); finish(v); }
  };
  var cleanup = function () {
    try { window.speechSynthesis.removeEventListener('voiceschanged', onChanged); } catch (e) {}
  };
  try { window.speechSynthesis.addEventListener('voiceschanged', onChanged); } catch (e) {}
  var tick = function () {
    if (done) return;
    var v = nvPickVoice();
    if (v) { cleanup(); finish(v); return; }
    waited += step;
    if (waited >= limit) { cleanup(); finish(null); return; }
    setTimeout(tick, step);
  };
  setTimeout(tick, step);
}

// 未选到 zh-CN 音色时给出降级提示（不切换到港台音色）
function nvWarnNoCnVoice() {
  if (NV._noCnVoiceTip) return;
  NV._noCnVoiceTip = true;
  var tip = document.getElementById('nv-tip');
  if (tip) {
    tip.textContent = '未检测到标准普通话（zh-CN）音色，已按 lang=zh-CN 交由系统默认语音朗读；'
      + '若发音带口音，请在系统「语音/语言」中安装中文（中国大陆）语音包后重试。';
  }
}

/* ---------- 本场角色集合 ---------- */
function nvRoleSet() {
  var set = {};
  function add(r) {
    if (!r || typeof r !== 'string') return;
    if (r === '不明' || r === '正方' || r === '反方') return;
    if (ALL_ROLES.indexOf(r) === -1) return;
    set[r] = true;
  }
  var i;
  var ar = state.activeRoles || [];
  for (i = 0; i < ar.length; i++) add(ar[i]);
  var pr = state.playerRoles || [];
  for (i = 0; i < pr.length; i++) add(pr[i]);
  return set;
}

/* ---------- 台词动态拼装 ---------- */
function nvRoleName(r) {
  if (r === '兰斯洛特(红)') return '红色兰斯洛特';
  if (r === '兰斯洛特(蓝)') return '蓝色兰斯洛特';
  return r;
}
function nvJoinNames(list) {
  var out = [];
  for (var i = 0; i < list.length; i++) out.push(nvRoleName(list[i]));
  return out.join('、');
}

/* ---------- 台词文案清单（供外部查看，不改状态） ---------- */
function buildNightVoiceLines() {
  var R = nvRoleSet();
  function has(r) { return !!R[r]; }
  function pick(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) if (has(list[i])) out.push(list[i]);
    return out;
  }
  var lines = [];
  function push(step, text) { lines.push({ step: step, text: text }); }

  // 1) 天黑请闭眼（v188：首句文案改为「天黑请闭眼。」，全篇唯一出现「闭眼」二字的句子；step 键沿用旧名以保持停顿配置不错位）
  push('天黑请闭上眼睛', '天黑请闭眼。');

  var openEvil = pick(NV_EVIL_OPEN);   // 互相认识、需要睁眼的红色方（莫甘娜/刺客/莫德雷德/爪牙）
  var thumbs = pick(NV_EVIL_THUMB);    // 第4句给梅林竖拇指的红色方（含奥伯伦）
  var hasRedLancelot = has('兰斯洛特(红)');

  // 2) 红色方睁眼互认（v179：奥伯伦完全退出本段——不念名、不睁眼、不竖大拇指；红色兰斯洛特保持"竖起大拇指"）
  if (openEvil.length || hasRedLancelot) {
    var openText;
    if (hasRedLancelot && openEvil.length) {
      openText = '请红色方红色兰斯洛特竖起大拇指，请'
        + nvJoinNames(openEvil) + '睁开眼睛，互相确认你们的同伴。';
    } else if (hasRedLancelot) {
      // 本场没有需要睁眼互认的红色方，只念红色兰斯洛特竖大拇指
      openText = '请红色方红色兰斯洛特竖起大拇指。';
    } else {
      openText = '请红色方' + nvJoinNames(openEvil) + '睁开眼睛，互相确认你们的同伴。';
    }
    push('红色方请睁开眼睛', openText);
  }

  // 3) v190：本场有红色兰斯洛特时，睁眼互认后立刻收回大拇指（无兰斯洛特则整句零出现）
  if (hasRedLancelot) {
    push('请红色兰斯洛特收回大拇指', '请红色兰斯洛特收回大拇指。');
  }

  // 4) 红色方闭上眼睛（v190：收回大拇指 → 红色方闭眼）
  if (openEvil.length || hasRedLancelot) {
    push('红色方请闭上眼睛', '红色方请闭上眼睛。');
  }

  // 5) v190：红色方竖大拇指（含红色兰斯洛特）移到「红色方闭眼」之后、「梅林请睁眼」之前
  //    v178："除莫德雷德以外"仅在本场存在莫德雷德时出现
  if (thumbs.length) {
    var thumbText = has('莫德雷德')
      ? '请除莫德雷德以外的红色方竖起大拇指：' + nvJoinNames(thumbs) + '。'
      : '请红色方竖起大拇指：' + nvJoinNames(thumbs) + '。';
    push('红色方竖大拇指', thumbText);
  }

  // 5) 梅林请睁眼（看谁竖了大拇指；不点名莫德雷德）
  if (has('梅林')) {
    push('梅林请睁眼', '梅林请睁眼，请看竖着大拇指的玩家并记住他们。');
    // 6) 梅林闭上眼睛、所有人放下大拇指
    push('梅林请闭上眼睛', '梅林请闭上眼睛，所有人请放下大拇指。');
  }

  // 7) 梅林和莫甘娜竖起大拇指（无莫甘娜只念梅林）
  if (has('梅林') || has('莫甘娜')) {
    var mvText;
    if (has('梅林') && has('莫甘娜')) {
      mvText = '请梅林和莫甘娜竖起大拇指。';
    } else if (has('梅林')) {
      mvText = '请梅林竖起大拇指。';
    } else {
      mvText = '请莫甘娜竖起大拇指。';
    }
    push('梅林和莫甘娜竖拇指', mvText);
  }

  // 8) 派西维尔请睁眼（无派西维尔整段跳过；v178：本场无梅林时不得念出"梅林"）
  if (has('派西维尔')) {
    var percText = has('梅林')
      ? '派西维尔请睁眼，请派西维尔确认两个梅林身份。'
      : '派西维尔请睁眼，请派西维尔确认你看到的那两个身份。';
    push('派西维尔请睁眼', percText);
    // 8.5) v192：派西维尔闭眼前，先让梅林、莫甘娜收回大拇指（v193 修正：由「闭上眼睛」改为「收回大拇指」，不启用名字放慢）
    if (has('梅林') || has('莫甘娜')) {
      push('梅林莫甘娜请收回大拇指', '请梅林、莫甘娜收回大拇指。');
    }
    // 9) 派西维尔闭上眼睛
    push('派西维尔请闭上眼睛', '派西维尔请闭上眼睛。');
  }

  // 10) 天亮了（v184：原「天亮请睁眼」改为「天亮了」；v178：队长与人数信息仅界面展示，不再朗读）
  push('天亮了', '天亮了。');
  // 11) v179：天亮后再加一句，此句之后不再播报任何语音
  push('所有人整理表情', '所有人整理表情，睁开眼睛。');

  return lines;
}

/* ---------- 台词文案清单（供外部查看，不改状态） ---------- */
function getNightVoiceLineTexts() {
  var ls = buildNightVoiceLines();
  var out = [];
  for (var i = 0; i < ls.length; i++) out.push({ step: ls[i].step, text: ls[i].text });
  return out;
}

/* ---------- 面板渲染 ---------- */
function nvRenderPanel() {
  var old = document.getElementById('nv-overlay');
  if (old && old.parentNode) old.parentNode.removeChild(old);

  var ov = document.createElement('div');
  ov.className = 'nv-overlay';
  ov.id = 'nv-overlay';

    // v201：当前句自动滚到列表可视区中部（只滚列表内部，不带动整页）
  var listHTML = '';
  var prevStep = null;
  for (var i = 0; i < NV.lines.length; i++) {
    var ln = NV.lines[i];
    var grp = (prevStep !== null && ln.step !== prevStep);
    prevStep = ln.step;
    listHTML += '<div class="nv-line' + (grp ? ' nv-group-start' : '') + '" id="nv-line-' + i + '" onclick="nvJump(' + i + ')">'
      + '<span class="nv-line-step">第 ' + (i + 1) + ' 句 · ' + escAttr(ln.step) + '</span>'
      + '<span class="nv-line-text">' + escAttr(ln.text) + '</span>'
      + '</div>';
  }

  // v179：逐句停顿设置行（按当前实际句序列出，显示步骤名 + 文本前十字）
  var gapsHTML = '';
  for (var gi = 0; gi < NV.lines.length; gi++) {
    var gStep = NV.lines[gi].step;
    var gFull = NV.lines[gi].text || '';
    var gCut = gFull.length > 10 ? gFull.slice(0, 10) + '…' : gFull;
    gapsHTML += '<div class="nv-gap-row">'
      + '<span class="nv-gap-idx">' + (gi + 1) + '.</span>'
      + '<span class="nv-gap-name">' + escAttr(gStep) + '</span>'
      + '<span class="nv-gap-preview" title="' + escAttr(gFull) + '">' + escAttr(gCut) + '</span>'
      + '<input type="number" class="nv-gap-input" min="' + NV_GAP_MIN + '" max="' + NV_GAP_MAX
      + '" step="' + NV_GAP_STEP + '" value="' + nvGapOf(gStep) + '" data-step="' + escAttr(gStep)
      + '" onchange="nvSetGapFor(this)">'
      + '<span class="nv-gap-unit">秒</span>'
      + '</div>';
  }

  // v184：播报倍速按钮（5 档横向，已删除 ×2 档）
  var rateBtnsHTML = '';
  for (var ri = 0; ri < NV_RATE_OPTS.length; ri++) {
    var rev = NV_RATE_OPTS[ri];
    rateBtnsHTML += '<button class="nv-rate-btn' + (Math.abs(rev - NV.rate) < 0.001 ? ' active' : '') + '"'
      + ' data-rate="' + rev + '" onclick="nvSetRate(' + rev + ')">×' + rev + '</button>';
  }

  // v242：名字放慢档位按钮（0.80 / 0.90 / 1.00 / 1.10），结构与播报倍速完全一致：label + 按钮组 + 选中高亮
  var nameRateBtnsHTML = '';
  for (var ni = 0; ni < NV_NAME_RATES.length; ni++) {
    var nrv = NV_NAME_RATES[ni];
    var nSel = Math.abs(nrv - NV.nameRate) < 0.001;
    nameRateBtnsHTML += '<button class="nv-name-rate-btn' + (nSel ? ' active' : '') + '"'
      + ' data-name-rate="' + nrv + '" onclick="nvSetNameRate(' + nrv + ')">' + nrv.toFixed(2) + '</button>';
  }

  // v201：两个神经音色（晓晓 / 云扬）均可选，均已随 SW 预缓存，点下即生效
  var voiceBtnsHTML = '';
  for (var vbi = 0; vbi < NV_AUDIO_VOICES.length; vbi++) {
    var vbv = NV_AUDIO_VOICES[vbi];
    var vbSel = NV_AU.voice === vbv.id;
    voiceBtnsHTML += '<button class="nv-voice-btn' + (vbSel ? ' active' : '')
      + (NV_AU.downloading === vbv.id ? ' downloading' : '')
      + '" data-voice="' + escAttr(vbv.id) + '"'
      + ' title="' + escAttr((vbv.voice || '') + ' · ' + (vbv.note || '')) + '"'
      + ' onclick="nvSetAudioVoice(\'' + vbv.id + '\')">' + escAttr(vbv.label) + '</button>';
  }

  // v202：折叠状态（列表 / 更多设置，互斥）用 localStorage 记忆，渲染后统一套用
  ov.innerHTML =
    '<div class="nv-panel">'
    + '<div class="nv-head">'
    +   '<div class="nv-title">🌙 夜间行动语音播报</div>'
    +   '<button class="nv-close panel-close" onclick="nvClose()" aria-label="关闭">✕</button>'
    + '</div>'
    + '<div class="nv-progress">'
    +   '<span class="nv-progress-text" id="nv-progress-text">共 ' + NV.lines.length + ' 句 · 待开始</span>'
    +   '<span class="nv-progress-track"><span class="nv-progress-fill" id="nv-progress-fill"></span></span>'
    + '</div>'
    + '<div class="nv-voice-row">'
    +   '<span class="nv-voice-row-label">音色</span>'
    +   '<div class="nv-voice-btns">' + voiceBtnsHTML + '</div>'
    + '</div>'
    + '<div class="nv-stage">'
    +   '<div class="nv-step-name" id="nv-step-name">准备开始</div>'
    +   '<div class="nv-caption" id="nv-caption">点击「开始播报」开始夜间流程</div>'
    + '</div>'
    + '<div class="nv-ctrl">'
    +   '<button class="btn small primary" id="nv-btn-play" onclick="nvTogglePlay()">开始播报</button>'
    +   '<button class="btn small" onclick="nvReplay()">重播</button>'
    +   '<button class="btn small" onclick="nvNext()">下一句</button>'
    +   '<button class="btn small" onclick="nvSkip()">跳过</button>'
    + '</div>'
    + '<div class="nv-common-row">'
    +   '<div class="nv-common-seg nv-common-seg-full">'
    +   '<span class="nv-setting-label">播报倍速</span>'
    +     '<div class="nv-rate-btns">' + rateBtnsHTML + '</div>'
    +   '</div>'
    +   '<div class="nv-common-seg nv-common-seg-full">'
    +     '<span class="nv-setting-label">名字放慢</span>'
    +     '<div class="nv-name-rate-btns">' + nameRateBtnsHTML + '</div>'
    +   '</div>'
    + '</div>'
    + '<div class="nv-fold" id="nv-fold-list">'
    +   '<div class="nv-fold-head" id="nv-fold-list-head" role="button" tabindex="0" aria-expanded="false" onclick="nvToggleList()">'
    +     '<span class="nv-fold-title">播报列表</span>'
    +     '<span class="nv-fold-meta" id="nv-fold-list-meta">共' + NV.lines.length + ' 句</span>'
    +     '<span class="nv-fold-arrow">▾</span>'
    +   '</div>'
    +   '<div class="nv-fold-body" id="nv-fold-list-body">'
    +     '<div class="nv-list" id="nv-list">' + listHTML + '</div>'
    +   '</div>'
    + '</div>'
    + '<div class="nv-fold" id="nv-fold-more">'
    +   '<div class="nv-fold-head" id="nv-fold-more-head" role="button" tabindex="0" aria-expanded="false" onclick="nvToggleMore()">'
    +     '<span class="nv-fold-title">更多设置</span>'
    +     '<span class="nv-fold-dot" id="nv-fold-more-dot" style="display:none">•</span>'
    +     '<span class="nv-fold-meta">停顿 · 真人感 · 背景乐</span>'
    +     '<span class="nv-fold-arrow">▾</span>'
    +   '</div>'
    +   '<div class="nv-fold-body" id="nv-fold-more-body">'
    +     '<div class="nv-setting nv-gaps-wrap">'
    +       '<div class="nv-setting-head" onclick="nvToggleGapsBody()">'
    +         '<span class="nv-setting-label">逐句停顿设置</span>'
    +         '<span class="nv-setting-hint" id="nv-gaps-hint">共' + NV.lines.length + ' 句，点击展开</span>'
    +       '</div>'
    +       '<div class="nv-gaps-body" id="nv-gaps-body" style="display:none">'
    +         gapsHTML
    +         '<div class="nv-gap-actions">'
    +           '<button class="btn small primary" onclick="nvSaveGaps()">保存停顿设置</button>'
    +         '</div>'
    +       '</div>'
    +     '</div>'
    +     '<div class="nv-setting nv-human-wrap">'
    +       '<span class="nv-setting-label">真人感</span>'
    +   '<button class="btn small nv-human-btn" id="nv-human-toggle" onclick="nvHumanToggle()">' + (NV.human ? '已开启' : '已关闭') + '</button>'
    +       '<span class="nv-gap-val">按标点自然停顿</span>'
    +     '</div>'
    +     '<div class="nv-setting">'
    +       '<span class="nv-setting-label">背景乐</span>'
    +   '<button class="btn small nv-bgm-btn" id="nv-bgm-toggle" onclick="nvmToggle()">' + (NVM.enabled ? '已开启' : '已关闭') + '</button>'
    +       '<input type="range" id="nv-bgm-vol" min="2" max="30" step="1" value="' + Math.round(NVM.vol * 100) + '" oninput="nvmSetVol(this.value)">'
    +       '<span class="nv-gap-val" id="nv-bgm-val">' + Math.round(NVM.vol * 100) + '%</span>'
    +     '</div>'
    +     '<div class="nv-voice-hint" id="nv-voice-hint">晓晓 / 云扬为微软神经音色，开局只下本局缺的段落、已下永久缓存；点按钮即时切换，播报中切换从当前句用新音色重播。</div>'
    +     '<div class="nv-name-rate-hint">名字放慢仅作用于「红色方请睁开眼睛」「红色方竖大拇指」两个环节；1.00 = 正常语速，关闭真人感时一并暂停。</div>'
    +     '<div class="nv-tip" id="nv-tip">' + nvAudioTipText() + ((NV.supported || nvAudioAvailable())
        ? '支持开启/ 暂停 / 继续 / 重播 / 跳过，也可展开「播报列表」点任意一句直接跳转；倍速与停顿可分别调整，互不影响。真人感（按标点自然停顿）默认开启；名字放慢仅作用于「红色方请睁开眼睛」「红色方竖大拇指」两个环节，可调 0.60～1.00（1.00 = 正常语速）。关闭真人感时名字放慢一并暂停、恢复原速。'
        : '当前浏览器不支持语音合成（speechSynthesis），已降级为纯文字播报，可手动逐句推进。') + '</div>'
    +   '</div>'
    + '</div>'
    + '</div>';

  document.body.appendChild(ov);
  NV.open = true;
  nvFoldApply(nvFoldStateGet());   // v202：沿用上次展开的折叠条（默认全收起）
  nvUpdateHighlight(NV.idx);
  nvRefreshPlayBtn();
  nvRefreshVoiceBtns();     // v201：标注选中态 / 未缓存态
  nvRestoreAudioVoice();    // v201：逐个校验两音色缓存（缺则后台补下，离线缺则回退晓晓）
}

function nvRefreshPlayBtn() {
  var btn = document.getElementById('nv-btn-play');
  if (!btn) return;
  if (NV.finished) btn.textContent = '重新播报';
  else if (NV.paused) btn.textContent = '继续播报';
  else if (NV.playing) btn.textContent = '暂停';
  else btn.textContent = '开始播报';
}

function nvUpdateHighlight(i) {
  var list = document.getElementById('nv-list');
  if (list) {
    var nodes = list.querySelectorAll('.nv-line');
    for (var k = 0; k < nodes.length; k++) {
      nodes[k].classList.remove('active', 'done');
      if (k < i) nodes[k].classList.add('done');
      if (k === i) nodes[k].classList.add('active');
    }
  }
  // v201/v202：当前句自动滚到列表可视区中部（只滚列表内部，不带动整页；列表收起时静默跳过）
  nvScrollActiveIntoList(i);
  // v201：顶部进度（第 n / 共 N 句 + 进度条）
  var totalN = NV.lines.length;
  var pt = document.getElementById('nv-progress-text');
  if (pt) {
    pt.textContent = i >= 0
      ? ('第 ' + (i + 1) + ' / 共 ' + totalN + ' 句')
      : ('共 ' + totalN + ' 句 · 待开始');
  }
  var pf = document.getElementById('nv-progress-fill');
  if (pf) pf.style.width = (i >= 0 && totalN ? (((i + 1) / totalN) * 100).toFixed(2) : '0') + '%';
  var sn = document.getElementById('nv-step-name');
  var cap = document.getElementById('nv-caption');
  if (i >= 0 && NV.lines[i]) {
    if (sn) sn.textContent = '第 ' + (i + 1) + ' 句 · ' + NV.lines[i].step;
    if (cap) cap.innerHTML = '<span class="nv-caption-inner">' + nvCaptionHTML(NV.lines[i].text) + '</span>';   // v239：并列名字一名一行
  } else {
    if (sn) sn.textContent = '准备开始';
    if (cap) cap.textContent = '点击「开始播报」开始夜间流程';
  }
}

// v202：把当前句滚进列表可视区中部；列表收起（display:none，clientHeight=0）时静默跳过，不报错
function nvScrollActiveIntoList(i) {
  var list = document.getElementById('nv-list');
  if (!list || i < 0) return;
  var node = document.getElementById('nv-line-' + i);
  if (!node) return;
  if (!list.clientHeight) return;
  if (list.scrollHeight <= list.clientHeight + 4) return;
  var lr = list.getBoundingClientRect();
  var nr = node.getBoundingClientRect();
  var delta = (nr.top - lr.top) - (lr.height - nr.height) / 2;
  if (Math.abs(delta) > 3) {
    var top = list.scrollTop + delta;
    if (top < 0) top = 0;
    try { list.scrollTop = top; } catch (e) {}
  }
}

/* ---------- v201：两音色（晓晓 / 云扬）即时切换、缓存校验与后台补下 ---------- */
var NV_FOLD_KEY = 'avalon_nv_panel_open';

function nvFoldStateGet() {
  try {
    var v = localStorage.getItem(NV_FOLD_KEY);
    return (v === 'list' || v === 'more') ? v : '';
  } catch (e) { return ''; }
}

function nvFoldStateSet(k) {
  try { localStorage.setItem(NV_FOLD_KEY, k || ''); } catch (e) {}
}

// 当前展开项以 DOM 为准，避免存储与界面漂移
function nvFoldCur() {
  var more = document.getElementById('nv-fold-more');
  if (more && more.className.indexOf('nv-fold open') === 0) return 'more';
  var list = document.getElementById('nv-fold-list');
  if (list && list.className.indexOf('nv-fold open') === 0) return 'list';
  return '';
}

    // 绝不留静默：当前就是该音色时回退默认晓晓，其余情况维持当前音色继续播
function nvFoldApply(k) {
  var list = document.getElementById('nv-fold-list');
  var more = document.getElementById('nv-fold-more');
  var lh = document.getElementById('nv-fold-list-head');
  var mh = document.getElementById('nv-fold-more-head');
  var isList = (k === 'list'), isMore = (k === 'more');
  if (list) list.className = 'nv-fold' + (isList ? ' open' : '');
  if (more) more.className = 'nv-fold' + (isMore ? ' open' : '');
  if (lh) lh.setAttribute('aria-expanded', isList ? 'true' : 'false');
  if (mh) mh.setAttribute('aria-expanded', isMore ? 'true' : 'false');
  if (isList) nvScrollActiveIntoList(NV.idx);
}

    // 绝不留静默：当前就是该音色时回退默认晓晓，其余情况维持当前音色继续播
function nvToggleList() {
  var next = (nvFoldCur() === 'list') ? '' : 'list';
  nvFoldStateSet(next);
  nvFoldApply(next);
}

    // 绝不留静默：当前就是该音色时回退默认晓晓，其余情况维持当前音色继续播
function nvToggleMore() {
  var next = (nvFoldCur() === 'more') ? '' : 'more';
  nvFoldStateSet(next);
  nvFoldApply(next);
}

/* ---------- 播放控制 ---------- */
function nvClearTimer() {
  if (NV.timer) {
    clearTimeout(NV.timer);
    NV.timer = null;
  }
}

function nvStopSpeech() {
  nvAudioStop();          // v199: 同时停止预渲染音频（暂停/跳句/重播/跳过都走这里）
  if (!NV.supported) return;
  try { window.speechSynthesis.cancel(); } catch (e) {}
}

// 语音不可用（无 TTS 引擎 / 触发 error）时，按文本长度模拟正常语速推进字幕
function nvSimMs(text) {
  var len = (text || '').length;
  return Math.max(1800, Math.min(9000, len * 190));
}

function nvSimAdvance(mySeq, text) {
  nvClearTimer();
  NV.timer = setTimeout(function () {
    if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
    nvScheduleNext();
  }, nvSimMs(text));
}

function nvMarkUnsupported() {
  NV.supported = false;
  var tip = document.getElementById('nv-tip');
  if (tip) {
    tip.textContent = '当前浏览器语音合成不可用，已切换为文字节奏播报（字幕自动推进，也可手动逐句）。';
  }
}

/* ============ v199 起：预渲染神经音色音频播报（v201 收敛为晓晓 + 云扬两音色） ============
   背景：iOS Safari 不提供微软 Neural 音色，系统内置中文音色（婷婷等）听感机械。
   v199 改为播放 edge-tts 离线预渲染的微软神经音色 mp3（默认 zh-CN-XiaoxiaoNeural 晓晓）：
   - 句库：buildNightVoiceLines() 的全部台词变体（枚举结果见 temp/nv_lines_v199.json，零遗漏）
   - 音频：voice/<音色>/<文本hash>.mp3，manifest 见 NV_AUDIO_MANIFEST（文本hash → 时长）
   - 顺序：逐片段串行播放，onended 触发下一片段，绝不并行重叠
   - 降级：缺文件 / 加载失败 / 解码失败 / 播放被拒 / 超时 → 自动回退原 speechSynthesis 逻辑续播
   - 行为：五档倍速走 playbackRate 且保持音高（preservesPitch）；名字放慢对名字片段乘系数；
           停顿、字幕高亮、跳句、暂停/继续/停止、state 逻辑全部沿用 NV 既有状态机
*/
var NV_AUDIO_VOICES = [
  { id: 'xiaoxiao', label: '晓晓', voice: 'zh-CN-XiaoxiaoNeural', note: '女声 · 温柔标准' },
  { id: 'yunyang', label: '云扬', voice: 'zh-CN-YunyangNeural', note: '男声 · 沉稳播报' }
];
// v201：音色收敛为晓晓 + 云扬两色（v200 的第三音色已下线），两份音频包（各 129 段）全部随 SW 预缓存，断网即可切换；
// 仓库结构与目录约定一致：voice/<音色id>/<文本hash>.mp3，manifest 见 NV_AUDIO_MANIFEST
var NV_AUDIO_PENDING = [];
var NV_AUDIO_VOICE_DEFAULT = 'xiaoxiao';
var NV_AUDIO_MANIFEST = {"xiaoxiao":{"voice":"zh-CN-XiaoxiaoNeural","label":"晓晓","rate":"-5%","pitch":"-2Hz","dir":"voice/xiaoxiao/","files":{"3wzmp":{"d":1.344,"b":8064,"t":"刺客"},"3l8xaa":{"d":1.344,"b":8064,"t":"刺客、"},"3l8xab":{"d":1.344,"b":8064,"t":"刺客。"},"17rm8zx":{"d":3.192,"b":19152,"t":"以外的红色方竖起大拇指："},"1cg21s4":{"d":1.488,"b":8928,"t":"天亮了。"},"12srjhd":{"d":1.968,"b":11808,"t":"天黑请闭眼。"},"1chfe00":{"d":1.464,"b":8784,"t":"奥伯伦、"},"1chfe01":{"d":1.464,"b":8784,"t":"奥伯伦。"},"atsto5":{"d":3.336,"b":20016,"t":"所有人整理表情，睁开眼睛。"},"3vhne2":{"d":5.136,"b":30816,"t":"梅林请睁眼，请看竖着大拇指的玩家并记住他们。"},"vrxkzw":{"d":4.32,"b":25920,"t":"梅林请闭上眼睛，所有人请放下大拇指。"},"2wgb0s":{"d":5.304,"b":31824,"t":"派西维尔请睁眼，请派西维尔确认两个梅林身份。"},"42waw":{"d":1.296,"b":7776,"t":"爪牙"},"fp881e":{"d":5.712,"b":34272,"t":"派西维尔请睁眼，请派西维尔确认你看到的那两个身份。"},"1p3q7kh":{"d":2.88,"b":17280,"t":"派西维尔请闭上眼睛。"},"3qnvgp":{"d":1.272,"b":7632,"t":"爪牙、"},"3qnvgq":{"d":1.296,"b":7776,"t":"爪牙。"},"ju215j":{"d":3.552,"b":21312,"t":"睁开眼睛，互相确认你们的同伴。"},"1i2vo95":{"d":1.944,"b":11664,"t":"竖起大拇指。"},"8wa48a":{"d":2.424,"b":14544,"t":"竖起大拇指，请"},"1mg8wrw":{"d":2.136,"b":12816,"t":"红色兰斯洛特"},"b24tpq":{"d":2.136,"b":12816,"t":"红色兰斯洛特。"},"1j034np":{"d":1.704,"b":10224,"t":"莫德雷德"},"blaohl":{"d":2.568,"b":15408,"t":"红色方请闭上眼睛。"},"13b25ti":{"d":1.704,"b":10224,"t":"莫德雷德、"},"3tl6ys":{"d":1.464,"b":8784,"t":"莫甘娜"},"1j3bldy":{"d":1.464,"b":8784,"t":"莫甘娜。"},"1j3bldx":{"d":1.488,"b":8928,"t":"莫甘娜、"},"tbwaqr":{"d":3.624,"b":21744,"t":"请梅林、莫甘娜收回大拇指。"},"s4tekn":{"d":3.384,"b":20304,"t":"请梅林和莫甘娜竖起大拇指。"},"esemfw":{"d":2.448,"b":14688,"t":"请梅林竖起大拇指。"},"1p8u2oe":{"d":3.48,"b":20880,"t":"请红色兰斯洛特收回大拇指。"},"1kek7mx":{"d":1.704,"b":10224,"t":"请红色方"},"gvnzqz":{"d":5.664,"b":33984,"t":"请红色方刺客、爪牙睁开眼睛，互相确认你们的同伴。"},"1tlcy24":{"d":6.768,"b":40608,"t":"请红色方刺客、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"2zftm0":{"d":6.072,"b":36432,"t":"请红色方刺客、莫德雷德睁开眼睛，互相确认你们的同伴。"},"1s87ntj":{"d":4.992,"b":29952,"t":"请红色方刺客睁开眼睛，互相确认你们的同伴。"},"i4w3ku":{"d":4.92,"b":29520,"t":"请红色方爪牙睁开眼睛，互相确认你们的同伴。"},"11tii4l":{"d":2.688,"b":16128,"t":"请红色方竖起大拇指："},"1obr41y":{"d":5.952,"b":35712,"t":"请红色方竖起大拇指：刺客、奥伯伦、红色兰斯洛特。"},"wq317i":{"d":4.392,"b":26352,"t":"请红色方竖起大拇指：刺客、奥伯伦。"},"7j4vk2":{"d":5.184,"b":31104,"t":"请红色方竖起大拇指：刺客、爪牙、奥伯伦。"},"1ng0bu7":{"d":5.76,"b":34560,"t":"请红色方竖起大拇指：刺客、爪牙、红色兰斯洛特。"},"n5rrfu":{"d":6.672,"b":40032,"t":"请红色方竖起大拇指：刺客、爪牙、奥伯伦、红色兰斯洛特。"},"11pa6xz":{"d":4.2,"b":25200,"t":"请红色方竖起大拇指：刺客、爪牙。"},"1p5kayz":{"d":5.016,"b":30096,"t":"请红色方竖起大拇指：刺客、红色兰斯洛特。"},"qd3web":{"d":3.456,"b":20736,"t":"请红色方竖起大拇指：刺客。"},"1daos15":{"d":5.184,"b":31104,"t":"请红色方竖起大拇指：奥伯伦、红色兰斯洛特。"},"iokyxt":{"d":3.648,"b":21888,"t":"请红色方竖起大拇指：奥伯伦。"},"5nelil":{"d":5.904,"b":35424,"t":"请红色方竖起大拇指：爪牙、奥伯伦、红色兰斯洛特。"},"1szzen9":{"d":4.32,"b":25920,"t":"请红色方竖起大拇指：爪牙、奥伯伦。"},"1reyble":{"d":5.016,"b":30096,"t":"请红色方竖起大拇指：爪牙、红色兰斯洛特。"},"qiiukq":{"d":3.432,"b":20592,"t":"请红色方竖起大拇指：爪牙。"},"1blas32":{"d":4.32,"b":25920,"t":"请红色方竖起大拇指：红色兰斯洛特。"},"18pk8xy":{"d":6.84,"b":41040,"t":"请红色方竖起大拇指：莫甘娜、刺客、奥伯伦、红色兰斯洛特。"},"bl5c66":{"d":5.304,"b":31824,"t":"请红色方竖起大拇指：莫甘娜、刺客、奥伯伦。"},"viimcq":{"d":7.584,"b":45504,"t":"请红色方竖起大拇指：莫甘娜、刺客、爪牙、奥伯伦、红色兰斯洛特。"},"7p5fia":{"d":6.048,"b":36288,"t":"请红色方竖起大拇指：莫甘娜、刺客、爪牙、奥伯伦。"},"1dz5jmv":{"d":5.112,"b":30672,"t":"请红色方竖起大拇指：莫甘娜、刺客、爪牙。"},"qond9r":{"d":6.696,"b":40176,"t":"请红色方竖起大拇指：莫甘娜、刺客、爪牙、红色兰斯洛特。"},"1pbkux7":{"d":5.952,"b":35712,"t":"请红色方竖起大拇指：莫甘娜、刺客、红色兰斯洛特。"},"17pkwjn":{"d":4.296,"b":25776,"t":"请红色方竖起大拇指：莫甘娜、刺客。"},"mv9o0x":{"d":4.464,"b":26784,"t":"请红色方竖起大拇指：莫甘娜、奥伯伦。"},"1it72eh":{"d":6.072,"b":36432,"t":"请红色方竖起大拇指：莫甘娜、奥伯伦、红色兰斯洛特。"},"1p2bsdp":{"d":6.816,"b":40896,"t":"请红色方竖起大拇指：莫甘娜、爪牙、奥伯伦、红色兰斯洛特。"},"17v1plx":{"d":5.256,"b":31536,"t":"请红色方竖起大拇指：莫甘娜、爪牙、奥伯伦。"},"17uzuq2":{"d":4.272,"b":25632,"t":"请红色方竖起大拇指：莫甘娜、爪牙。"},"1rkyvjm":{"d":5.88,"b":35280,"t":"请红色方竖起大拇指：莫甘娜、爪牙、红色兰斯洛特。"},"qgd31q":{"d":5.184,"b":31104,"t":"请红色方竖起大拇指：莫甘娜、红色兰斯洛特。"},"pah6bq":{"d":3.576,"b":21456,"t":"请红色方竖起大拇指：莫甘娜。"},"j14vh0":{"d":4.128,"b":24768,"t":"请红色方红色兰斯洛特竖起大拇指。"},"2imhif":{"d":8.592,"b":51552,"t":"请红色方红色兰斯洛特竖起大拇指，请刺客、爪牙睁开眼睛，互相确认你们的同伴。"},"i9ay54":{"d":9.768,"b":58608,"t":"请红色方红色兰斯洛特竖起大拇指，请刺客、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"1oar9ck":{"d":9.072,"b":54432,"t":"请红色方红色兰斯洛特竖起大拇指，请刺客、莫德雷德睁开眼睛，互相确认你们的同伴。"},"58cn5v":{"d":7.848,"b":47088,"t":"请红色方红色兰斯洛特竖起大拇指，请刺客睁开眼睛，互相确认你们的同伴。"},"u654wa":{"d":7.848,"b":47088,"t":"请红色方红色兰斯洛特竖起大拇指，请爪牙睁开眼睛，互相确认你们的同伴。"},"13uyv4r":{"d":8.952,"b":53712,"t":"请红色方红色兰斯洛特竖起大拇指，请莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"1lm5e47":{"d":8.304,"b":49824,"t":"请红色方红色兰斯洛特竖起大拇指，请莫德雷德睁开眼睛，互相确认你们的同伴。"},"paqvc7":{"d":9.504,"b":57024,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、刺客、爪牙睁开眼睛，互相确认你们的同伴。"},"a60pjs":{"d":10.656,"b":63936,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、刺客、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"85ybro":{"d":9.912,"b":59472,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、刺客、莫德雷德睁开眼睛，互相确认你们的同伴。"},"1lmhoar":{"d":8.808,"b":52848,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、刺客睁开眼睛，互相确认你们的同伴。"},"bj6422":{"d":8.736,"b":52416,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、爪牙睁开眼睛，互相确认你们的同伴。"},"1mr9ziz":{"d":9.864,"b":59184,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"4hsmuv":{"d":9.168,"b":55008,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、莫德雷德睁开眼睛，互相确认你们的同伴。"},"1vs2nly":{"d":8.04,"b":48240,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜睁开眼睛，互相确认你们的同伴。"},"1hkrhdb":{"d":6.048,"b":36288,"t":"请红色方莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"lgimdn":{"d":5.4,"b":32400,"t":"请红色方莫德雷德睁开眼睛，互相确认你们的同伴。"},"1a3s1bv":{"d":6.624,"b":39744,"t":"请红色方莫甘娜、刺客、爪牙睁开眼睛，互相确认你们的同伴。"},"1pw6a98":{"d":7.728,"b":46368,"t":"请红色方莫甘娜、刺客、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"7jb1k8":{"d":7.008,"b":42048,"t":"请红色方莫甘娜、刺客、莫德雷德睁开眼睛，互相确认你们的同伴。"},"yd30bb":{"d":5.88,"b":35280,"t":"请红色方莫甘娜、刺客睁开眼睛，互相确认你们的同伴。"},"1navi1q":{"d":5.832,"b":34992,"t":"请红色方莫甘娜、爪牙睁开眼睛，互相确认你们的同伴。"},"1m4mpbj":{"d":6.912,"b":41472,"t":"请红色方莫甘娜、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"uycouj":{"d":6.24,"b":37440,"t":"请红色方莫甘娜、莫德雷德睁开眼睛，互相确认你们的同伴。"},"pscpzu":{"d":5.16,"b":30960,"t":"请红色方莫甘娜睁开眼睛，互相确认你们的同伴。"},"1dcj0sf":{"d":2.616,"b":15696,"t":"请莫甘娜竖起大拇指。"},"47rls":{"d":1.344,"b":8064,"t":"请除"},"18wn76h":{"d":7.728,"b":46368,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、奥伯伦、红色兰斯洛特。"},"43knbl":{"d":6.168,"b":37008,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、奥伯伦。"},"1x185nh":{"d":8.4,"b":50400,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、爪牙、奥伯伦、红色兰斯洛特。"},"14tva51":{"d":6.888,"b":41328,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、爪牙、奥伯伦。"},"11gazc2":{"d":7.56,"b":45360,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、爪牙、红色兰斯洛特。"},"nx4j96":{"d":5.928,"b":35568,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、爪牙。"},"nf6nku":{"d":6.816,"b":40896,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、红色兰斯洛特。"},"br1j06":{"d":5.256,"b":31536,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客。"},"bn39ng":{"d":6.984,"b":41904,"t":"请除莫德雷德以外的红色方竖起大拇指：奥伯伦、红色兰斯洛特。"},"1p9eqm8":{"d":7.704,"b":46224,"t":"请除莫德雷德以外的红色方竖起大拇指：爪牙、奥伯伦、红色兰斯洛特。"},"xo72t0":{"d":5.424,"b":32544,"t":"请除莫德雷德以外的红色方竖起大拇指：奥伯伦。"},"10dh0rc":{"d":6.144,"b":36864,"t":"请除莫德雷德以外的红色方竖起大拇指：爪牙、奥伯伦。"},"poko79":{"d":6.792,"b":40752,"t":"请除莫德雷德以外的红色方竖起大拇指：爪牙、红色兰斯洛特。"},"iyse75":{"d":6.096,"b":36576,"t":"请除莫德雷德以外的红色方竖起大拇指：红色兰斯洛特。"},"bwgh6l":{"d":5.208,"b":31248,"t":"请除莫德雷德以外的红色方竖起大拇指：爪牙。"},"1uw84gp":{"d":8.688,"b":52128,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、奥伯伦、红色兰斯洛特。"},"18ynvrl":{"d":7.056,"b":42336,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、奥伯伦。"},"1rb5klx":{"d":7.8,"b":46800,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、爪牙、奥伯伦。"},"1a63fod":{"d":9.336,"b":56016,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、爪牙、奥伯伦、红色兰斯洛特。"},"1izpia":{"d":8.472,"b":50832,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、爪牙、红色兰斯洛特。"},"c8rw8q":{"d":6.912,"b":41472,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、爪牙。"},"f32inq":{"d":6.168,"b":37008,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客。"},"19wgy1q":{"d":7.752,"b":46512,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、红色兰斯洛特。"},"176ebdo":{"d":7.872,"b":47232,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、奥伯伦、红色兰斯洛特。"},"1mvng4":{"d":6.264,"b":37584,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、奥伯伦。"},"c7vlxc":{"d":8.568,"b":51408,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、爪牙、奥伯伦、红色兰斯洛特。"},"1c5uyo5":{"d":7.728,"b":46368,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、爪牙、红色兰斯洛特。"},"67g788":{"d":6.984,"b":41904,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、爪牙、奥伯伦。"},"f8hgu5":{"d":6.072,"b":36432,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、爪牙。"},"1ntvmn5":{"d":6.984,"b":41904,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、红色兰斯洛特。"},"14a3a6x":{"d":5.376,"b":32256,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜。"},"49gm":{"d":0.84,"b":5040,"t":"十"},"48hu":{"d":0.768,"b":4608,"t":"九"},"493k":{"d":0.768,"b":4608,"t":"八"},"48fc":{"d":0.792,"b":4752,"t":"七"},"493m":{"d":0.792,"b":4752,"t":"六"},"48jd":{"d":0.744,"b":4464,"t":"五"},"4a68":{"d":0.816,"b":4896,"t":"四"},"48fi":{"d":0.816,"b":4896,"t":"三"},"48j5":{"d":0.792,"b":4752,"t":"二"},"48f9":{"d":0.744,"b":4464,"t":"一"},"3kirmp":{"d":1.536,"b":9216,"t":"三十秒"}}},"yunyang":{"voice":"zh-CN-YunyangNeural","label":"云扬","rate":"-7%","pitch":"-5Hz","note":"男声 · 沉稳播报","dir":"voice/yunyang/","files":{"3l8xaa":{"d":1.272,"b":7632,"t":"刺客、"},"3wzmp":{"d":1.296,"b":7776,"t":"刺客"},"3l8xab":{"d":1.296,"b":7776,"t":"刺客。"},"17rm8zx":{"d":2.904,"b":17424,"t":"以外的红色方竖起大拇指："},"12srjhd":{"d":1.896,"b":11376,"t":"天黑请闭眼。"},"1chfe00":{"d":1.416,"b":8496,"t":"奥伯伦、"},"1cg21s4":{"d":1.44,"b":8640,"t":"天亮了。"},"1chfe01":{"d":1.44,"b":8640,"t":"奥伯伦。"},"atsto5":{"d":3.144,"b":18864,"t":"所有人整理表情，睁开眼睛。"},"3vhne2":{"d":4.872,"b":29232,"t":"梅林请睁眼，请看竖着大拇指的玩家并记住他们。"},"vrxkzw":{"d":4.128,"b":24768,"t":"梅林请闭上眼睛，所有人请放下大拇指。"},"2wgb0s":{"d":5.016,"b":30096,"t":"派西维尔请睁眼，请派西维尔确认两个梅林身份。"},"fp881e":{"d":5.352,"b":32112,"t":"派西维尔请睁眼，请派西维尔确认你看到的那两个身份。"},"42waw":{"d":1.272,"b":7632,"t":"爪牙"},"1p3q7kh":{"d":2.64,"b":15840,"t":"派西维尔请闭上眼睛。"},"3qnvgp":{"d":1.272,"b":7632,"t":"爪牙、"},"3qnvgq":{"d":1.272,"b":7632,"t":"爪牙。"},"1i2vo95":{"d":1.824,"b":10944,"t":"竖起大拇指。"},"ju215j":{"d":3.36,"b":20160,"t":"睁开眼睛，互相确认你们的同伴。"},"8wa48a":{"d":2.256,"b":13536,"t":"竖起大拇指，请"},"1mg8wrw":{"d":2.112,"b":12672,"t":"红色兰斯洛特"},"b24tpq":{"d":2.112,"b":12672,"t":"红色兰斯洛特。"},"1j034np":{"d":1.656,"b":9936,"t":"莫德雷德"},"blaohl":{"d":2.52,"b":15120,"t":"红色方请闭上眼睛。"},"13b25ti":{"d":1.68,"b":10080,"t":"莫德雷德、"},"3tl6ys":{"d":1.416,"b":8496,"t":"莫甘娜"},"1j3bldx":{"d":1.416,"b":8496,"t":"莫甘娜、"},"1j3bldy":{"d":1.416,"b":8496,"t":"莫甘娜。"},"tbwaqr":{"d":3.552,"b":21312,"t":"请梅林、莫甘娜收回大拇指。"},"1p8u2oe":{"d":3.336,"b":20016,"t":"请红色兰斯洛特收回大拇指。"},"esemfw":{"d":2.352,"b":14112,"t":"请梅林竖起大拇指。"},"s4tekn":{"d":3.336,"b":20016,"t":"请梅林和莫甘娜竖起大拇指。"},"1kek7mx":{"d":1.608,"b":9648,"t":"请红色方"},"2zftm0":{"d":5.808,"b":34848,"t":"请红色方刺客、莫德雷德睁开眼睛，互相确认你们的同伴。"},"1tlcy24":{"d":6.552,"b":39312,"t":"请红色方刺客、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"gvnzqz":{"d":5.424,"b":32544,"t":"请红色方刺客、爪牙睁开眼睛，互相确认你们的同伴。"},"1s87ntj":{"d":4.728,"b":28368,"t":"请红色方刺客睁开眼睛，互相确认你们的同伴。"},"11tii4l":{"d":2.448,"b":14688,"t":"请红色方竖起大拇指："},"1obr41y":{"d":5.712,"b":34272,"t":"请红色方竖起大拇指：刺客、奥伯伦、红色兰斯洛特。"},"i4w3ku":{"d":4.632,"b":27792,"t":"请红色方爪牙睁开眼睛，互相确认你们的同伴。"},"wq317i":{"d":4.248,"b":25488,"t":"请红色方竖起大拇指：刺客、奥伯伦。"},"7j4vk2":{"d":5.112,"b":30672,"t":"请红色方竖起大拇指：刺客、爪牙、奥伯伦。"},"n5rrfu":{"d":6.576,"b":39456,"t":"请红色方竖起大拇指：刺客、爪牙、奥伯伦、红色兰斯洛特。"},"1ng0bu7":{"d":5.616,"b":33696,"t":"请红色方竖起大拇指：刺客、爪牙、红色兰斯洛特。"},"11pa6xz":{"d":4.008,"b":24048,"t":"请红色方竖起大拇指：刺客、爪牙。"},"1p5kayz":{"d":4.848,"b":29088,"t":"请红色方竖起大拇指：刺客、红色兰斯洛特。"},"qd3web":{"d":3.24,"b":19440,"t":"请红色方竖起大拇指：刺客。"},"1daos15":{"d":4.896,"b":29376,"t":"请红色方竖起大拇指：奥伯伦、红色兰斯洛特。"},"iokyxt":{"d":3.432,"b":20592,"t":"请红色方竖起大拇指：奥伯伦。"},"1szzen9":{"d":4.176,"b":25056,"t":"请红色方竖起大拇指：爪牙、奥伯伦。"},"5nelil":{"d":5.736,"b":34416,"t":"请红色方竖起大拇指：爪牙、奥伯伦、红色兰斯洛特。"},"1reyble":{"d":4.848,"b":29088,"t":"请红色方竖起大拇指：爪牙、红色兰斯洛特。"},"qiiukq":{"d":3.24,"b":19440,"t":"请红色方竖起大拇指：爪牙。"},"1blas32":{"d":3.984,"b":23904,"t":"请红色方竖起大拇指：红色兰斯洛特。"},"viimcq":{"d":7.536,"b":45216,"t":"请红色方竖起大拇指：莫甘娜、刺客、爪牙、奥伯伦、红色兰斯洛特。"},"bl5c66":{"d":5.16,"b":30960,"t":"请红色方竖起大拇指：莫甘娜、刺客、奥伯伦。"},"18pk8xy":{"d":6.6,"b":39600,"t":"请红色方竖起大拇指：莫甘娜、刺客、奥伯伦、红色兰斯洛特。"},"7p5fia":{"d":5.904,"b":35424,"t":"请红色方竖起大拇指：莫甘娜、刺客、爪牙、奥伯伦。"},"1pbkux7":{"d":5.664,"b":33984,"t":"请红色方竖起大拇指：莫甘娜、刺客、红色兰斯洛特。"},"qond9r":{"d":6.528,"b":39168,"t":"请红色方竖起大拇指：莫甘娜、刺客、爪牙、红色兰斯洛特。"},"1dz5jmv":{"d":4.824,"b":28944,"t":"请红色方竖起大拇指：莫甘娜、刺客、爪牙。"},"mv9o0x":{"d":4.392,"b":26352,"t":"请红色方竖起大拇指：莫甘娜、奥伯伦。"},"17pkwjn":{"d":4.128,"b":24768,"t":"请红色方竖起大拇指：莫甘娜、刺客。"},"1it72eh":{"d":5.808,"b":34848,"t":"请红色方竖起大拇指：莫甘娜、奥伯伦、红色兰斯洛特。"},"1p2bsdp":{"d":6.624,"b":39744,"t":"请红色方竖起大拇指：莫甘娜、爪牙、奥伯伦、红色兰斯洛特。"},"1rkyvjm":{"d":5.664,"b":33984,"t":"请红色方竖起大拇指：莫甘娜、爪牙、红色兰斯洛特。"},"17v1plx":{"d":5.112,"b":30672,"t":"请红色方竖起大拇指：莫甘娜、爪牙、奥伯伦。"},"17uzuq2":{"d":4.104,"b":24624,"t":"请红色方竖起大拇指：莫甘娜、爪牙。"},"qgd31q":{"d":4.944,"b":29664,"t":"请红色方竖起大拇指：莫甘娜、红色兰斯洛特。"},"pah6bq":{"d":3.336,"b":20016,"t":"请红色方竖起大拇指：莫甘娜。"},"j14vh0":{"d":4.056,"b":24336,"t":"请红色方红色兰斯洛特竖起大拇指。"},"i9ay54":{"d":9.48,"b":56880,"t":"请红色方红色兰斯洛特竖起大拇指，请刺客、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"2imhif":{"d":8.28,"b":49680,"t":"请红色方红色兰斯洛特竖起大拇指，请刺客、爪牙睁开眼睛，互相确认你们的同伴。"},"1oar9ck":{"d":8.64,"b":51840,"t":"请红色方红色兰斯洛特竖起大拇指，请刺客、莫德雷德睁开眼睛，互相确认你们的同伴。"},"58cn5v":{"d":7.584,"b":45504,"t":"请红色方红色兰斯洛特竖起大拇指，请刺客睁开眼睛，互相确认你们的同伴。"},"u654wa":{"d":7.488,"b":44928,"t":"请红色方红色兰斯洛特竖起大拇指，请爪牙睁开眼睛，互相确认你们的同伴。"},"13uyv4r":{"d":8.712,"b":52272,"t":"请红色方红色兰斯洛特竖起大拇指，请莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"1lm5e47":{"d":7.848,"b":47088,"t":"请红色方红色兰斯洛特竖起大拇指，请莫德雷德睁开眼睛，互相确认你们的同伴。"},"paqvc7":{"d":9.288,"b":55728,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、刺客、爪牙睁开眼睛，互相确认你们的同伴。"},"85ybro":{"d":9.528,"b":57168,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、刺客、莫德雷德睁开眼睛，互相确认你们的同伴。"},"a60pjs":{"d":10.44,"b":62640,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、刺客、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"1lmhoar":{"d":8.424,"b":50544,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、刺客睁开眼睛，互相确认你们的同伴。"},"bj6422":{"d":8.448,"b":50688,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、爪牙睁开眼睛，互相确认你们的同伴。"},"1mr9ziz":{"d":9.432,"b":56592,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"4hsmuv":{"d":8.664,"b":51984,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜、莫德雷德睁开眼睛，互相确认你们的同伴。"},"1vs2nly":{"d":7.608,"b":45648,"t":"请红色方红色兰斯洛特竖起大拇指，请莫甘娜睁开眼睛，互相确认你们的同伴。"},"1hkrhdb":{"d":5.832,"b":34992,"t":"请红色方莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"1a3s1bv":{"d":6.456,"b":38736,"t":"请红色方莫甘娜、刺客、爪牙睁开眼睛，互相确认你们的同伴。"},"lgimdn":{"d":4.92,"b":29520,"t":"请红色方莫德雷德睁开眼睛，互相确认你们的同伴。"},"1pw6a98":{"d":7.56,"b":45360,"t":"请红色方莫甘娜、刺客、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"7jb1k8":{"d":6.792,"b":40752,"t":"请红色方莫甘娜、刺客、莫德雷德睁开眼睛，互相确认你们的同伴。"},"yd30bb":{"d":5.616,"b":33696,"t":"请红色方莫甘娜、刺客睁开眼睛，互相确认你们的同伴。"},"1navi1q":{"d":5.64,"b":33840,"t":"请红色方莫甘娜、爪牙睁开眼睛，互相确认你们的同伴。"},"1m4mpbj":{"d":6.696,"b":40176,"t":"请红色方莫甘娜、莫德雷德、爪牙睁开眼睛，互相确认你们的同伴。"},"uycouj":{"d":6.0,"b":36000,"t":"请红色方莫甘娜、莫德雷德睁开眼睛，互相确认你们的同伴。"},"pscpzu":{"d":4.896,"b":29376,"t":"请红色方莫甘娜睁开眼睛，互相确认你们的同伴。"},"1dcj0sf":{"d":2.592,"b":15552,"t":"请莫甘娜竖起大拇指。"},"47rls":{"d":1.344,"b":8064,"t":"请除"},"18wn76h":{"d":7.344,"b":44064,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、奥伯伦、红色兰斯洛特。"},"43knbl":{"d":5.784,"b":34704,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、奥伯伦。"},"14tva51":{"d":6.696,"b":40176,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、爪牙、奥伯伦。"},"1x185nh":{"d":8.256,"b":49536,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、爪牙、奥伯伦、红色兰斯洛特。"},"11gazc2":{"d":7.296,"b":43776,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、爪牙、红色兰斯洛特。"},"nx4j96":{"d":5.664,"b":33984,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、爪牙。"},"nf6nku":{"d":6.456,"b":38736,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客、红色兰斯洛特。"},"br1j06":{"d":4.8,"b":28800,"t":"请除莫德雷德以外的红色方竖起大拇指：刺客。"},"bn39ng":{"d":6.6,"b":39600,"t":"请除莫德雷德以外的红色方竖起大拇指：奥伯伦、红色兰斯洛特。"},"xo72t0":{"d":5.112,"b":30672,"t":"请除莫德雷德以外的红色方竖起大拇指：奥伯伦。"},"1p9eqm8":{"d":7.392,"b":44352,"t":"请除莫德雷德以外的红色方竖起大拇指：爪牙、奥伯伦、红色兰斯洛特。"},"10dh0rc":{"d":5.784,"b":34704,"t":"请除莫德雷德以外的红色方竖起大拇指：爪牙、奥伯伦。"},"bwgh6l":{"d":4.848,"b":29088,"t":"请除莫德雷德以外的红色方竖起大拇指：爪牙。"},"poko79":{"d":6.408,"b":38448,"t":"请除莫德雷德以外的红色方竖起大拇指：爪牙、红色兰斯洛特。"},"iyse75":{"d":5.688,"b":34128,"t":"请除莫德雷德以外的红色方竖起大拇指：红色兰斯洛特。"},"1uw84gp":{"d":8.28,"b":49680,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、奥伯伦、红色兰斯洛特。"},"1a63fod":{"d":9.192,"b":55152,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、爪牙、奥伯伦、红色兰斯洛特。"},"18ynvrl":{"d":6.792,"b":40752,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、奥伯伦。"},"1rb5klx":{"d":7.608,"b":45648,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、爪牙、奥伯伦。"},"c8rw8q":{"d":6.528,"b":39168,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、爪牙。"},"1izpia":{"d":8.208,"b":49248,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、爪牙、红色兰斯洛特。"},"19wgy1q":{"d":7.392,"b":44352,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客、红色兰斯洛特。"},"f32inq":{"d":5.712,"b":34272,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、刺客。"},"176ebdo":{"d":7.584,"b":45504,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、奥伯伦、红色兰斯洛特。"},"1mvng4":{"d":5.952,"b":35712,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、奥伯伦。"},"c7vlxc":{"d":8.472,"b":50832,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、爪牙、奥伯伦、红色兰斯洛特。"},"67g788":{"d":6.816,"b":40896,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、爪牙、奥伯伦。"},"1c5uyo5":{"d":7.464,"b":44784,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、爪牙、红色兰斯洛特。"},"f8hgu5":{"d":5.808,"b":34848,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、爪牙。"},"1ntvmn5":{"d":6.624,"b":39744,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜、红色兰斯洛特。"},"14a3a6x":{"d":4.968,"b":29808,"t":"请除莫德雷德以外的红色方竖起大拇指：莫甘娜。"},"49gm":{"d":0.744,"b":4464,"t":"十"},"48hu":{"d":0.792,"b":4752,"t":"九"},"493k":{"d":0.744,"b":4464,"t":"八"},"48fc":{"d":0.744,"b":4464,"t":"七"},"493m":{"d":0.744,"b":4464,"t":"六"},"48jd":{"d":0.72,"b":4320,"t":"五"},"4a68":{"d":0.744,"b":4464,"t":"四"},"48fi":{"d":0.792,"b":4752,"t":"三"},"48j5":{"d":0.72,"b":4320,"t":"二"},"48f9":{"d":0.72,"b":4320,"t":"一"},"3kirmp":{"d":1.44,"b":8640,"t":"三十秒"}}}};

// 0.06s 静音 wav：iOS 首次点击时用它完成 Audio 元素的手势解锁
var NV_AU_SILENT = 'data:audio/wav;base64,UklGRuQDAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YcADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=';

var NV_AU = {
  el: null,            // 复用的 Audio 元素（iOS 需要同一个已解锁的元素）
  units: [],           // 当前句拆出的音频片段
  ui: 0,               // 当前片段序号
  curUrl: '',
  playing: false,
  unlocked: false,
  disabled: false,     // 连续失败后整体停用，避免每句都卡一次
  failCount: 0,
  lastErr: '',
  timer: null,         // 片段间微停顿
  wd: null,            // 单片段的超时看门狗
  voice: NV_AUDIO_VOICE_DEFAULT,
  startUnit: null,     // 续播起点（暂停后恢复用）
  pauseAt: null,       // 暂停位置 {line, unit}
  pendingVoice: null,  // v201：保留字段（历史兼容，恒为 null）
  downloading: null,   // 正在后台补下的音色 id
  cached: {},          // 各音色已缓存段数（Cache Storage 探测结果）
  warm: {},            // v238：已预热过的片段 url（避免重复 fetch）
  ttsVoice: null,      // v201：该音色尚未缓存 → 先用系统 TTS 顶上，下载完成后自动改走音频
  switchSeq: 0,        // v201：切换令牌，连续快速切换时旧回调一律失效
  lastSwitchMs: 0      // v201：最近一次切换的音色状态落地耗时（毫秒，自测用）
};

/* v291：补登记倒数语音的音频条目——「十秒」+「十…一」共 11 段。
   v289/v290 这两类文本在 voice/ 与 sw.js 预缓存里都有 mp3，但 NV_AUDIO_MANIFEST 与 voice/manifest.json 没登记，
   nvAudioUrl() 因此一律返回 null，倒计时的「十秒」和三二一其实一直走系统 TTS 兜底（TTS 在 iOS 上常被静音开关/后台打断吃掉），
   表现就是「10 秒那句有时根本听不到」。这里按实际文件字节数补登记（d = b / 6000，与既有条目口径一致）。 */
var NV_CD_AUDIO_ADD = {
  xiaoxiao: { "3xcag":{"d":1.464,"b":8784,"t":"十秒"}, "49gm":{"d":0.840,"b":5040,"t":"十"}, "48hu":{"d":0.768,"b":4608,"t":"九"}, "493k":{"d":0.768,"b":4608,"t":"八"}, "48fc":{"d":0.792,"b":4752,"t":"七"}, "493m":{"d":0.792,"b":4752,"t":"六"}, "48jd":{"d":0.744,"b":4464,"t":"五"}, "4a68":{"d":0.816,"b":4896,"t":"四"}, "48fi":{"d":0.816,"b":4896,"t":"三"}, "48j5":{"d":0.792,"b":4752,"t":"二"}, "48f9":{"d":0.744,"b":4464,"t":"一"} },
  yunyang: { "3xcag":{"d":1.320,"b":7920,"t":"十秒"}, "49gm":{"d":0.744,"b":4464,"t":"十"}, "48hu":{"d":0.792,"b":4752,"t":"九"}, "493k":{"d":0.744,"b":4464,"t":"八"}, "48fc":{"d":0.744,"b":4464,"t":"七"}, "493m":{"d":0.744,"b":4464,"t":"六"}, "48jd":{"d":0.720,"b":4320,"t":"五"}, "4a68":{"d":0.744,"b":4464,"t":"四"}, "48fi":{"d":0.792,"b":4752,"t":"三"}, "48j5":{"d":0.720,"b":4320,"t":"二"}, "48f9":{"d":0.720,"b":4320,"t":"一"} }
};
(function nvAudioManifestAdd() {
  try {
    for (var vid in NV_CD_AUDIO_ADD) {
      if (!Object.prototype.hasOwnProperty.call(NV_CD_AUDIO_ADD, vid)) continue;
      var cfg = NV_AUDIO_MANIFEST[vid];
      if (!cfg || !cfg.files) continue;
      var map = NV_CD_AUDIO_ADD[vid];
      for (var h in map) {
        if (!Object.prototype.hasOwnProperty.call(map, h)) continue;
        if (cfg.files[h]) continue;
        cfg.files[h] = map[h];
      }
    }
  } catch (e) {}
})();

(function nvAuInit() {
  try {
    var v = localStorage.getItem('avalon_voice_audio_voice');
    if (v && NV_AUDIO_MANIFEST[v]) NV_AU.voice = v;
  } catch (e) {}
})();

function nvAudioCfg(id) {
  return NV_AUDIO_MANIFEST[id || NV_AU.voice] || null;
}
// 与渲染脚本一致的文本哈希（djb2 → base36），用于 audio/<hash>.mp3 定位
function nvAudioHash(s) {
  var h = 5381, i, str = String(s || '');
  for (i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}
function nvAudioVoiceFileCount(id) {
  var cfg = nvAudioCfg(id), n = 0, k;
  if (!cfg || !cfg.files) return 0;
  for (k in cfg.files) {
    if (Object.prototype.hasOwnProperty.call(cfg.files, k)) n++;
  }
  return n;
}

/* ---------- v201：两音色（晓晓/ 云扬）即时切换；v202 改为按局按需预加载---------- */
var NV_AUDIO_CACHE = 'avalon-pwa-v207';   // 与sw.js 的 CACHE_NAME 保持一致，供显式写入缓存

// 某音色全部音频 URL（顺序稳定，便于逐个下载与进度统计）
function nvAudioVoiceUrls(id) {
  var cfg = nvAudioCfg(id), out = [], k;
  if (!cfg || !cfg.files) return out;
  for (k in cfg.files) {
    if (Object.prototype.hasOwnProperty.call(cfg.files, k)) out.push(cfg.dir + k + '.mp3');
  }
  out.sort();
  return out;
}

// 统计某音色已进入 Cache Storage 的段数；无 Cache API 时返回 -1（不可探测）
function nvVoiceCachedCount(id) {
  return new Promise(function (resolve) {
    var urls = nvAudioVoiceUrls(id);
    if (!urls.length) { resolve(0); return; }
    if (!('caches' in window) || !window.caches || typeof window.caches.match !== 'function') { resolve(-1); return; }
    var hit = 0, left = urls.length, fin = false;
    var done = function () { if (fin) return; fin = true; resolve(hit); };
    var guard = setTimeout(done, 6000);
    urls.forEach(function (u) {
      var p = null;
      try { p = window.caches.match(u, { ignoreSearch: true }); } catch (e) { p = null; }
      if (!p || typeof p.then !== 'function') {
        left--;
        if (!left) { clearTimeout(guard); done(); }
        return;
      }
      p.then(function (r) { if (r) hit++; }).catch(function () {}).then(function () {
        left--;
        if (!left) { clearTimeout(guard); done(); }
      });
    });
  });
}

// 下载单个音频并写入缓存（绕过 HTTP 缓存，避免旧 304 干扰）
function nvAudioFetchOne(url, cache, timeoutMs) {
  return new Promise(function (resolve, reject) {
    var ctrl = (typeof AbortController === 'function') ? new AbortController() : null;
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      if (ctrl) { try { ctrl.abort(); } catch (e) {} }
      reject(new Error('file-timeout'));
    }, timeoutMs || 20000);
    var opt = { cache: 'no-store' };
    if (ctrl) opt.signal = ctrl.signal;
    fetch(url, opt).then(function (resp) {
      if (!resp || !resp.ok) throw new Error('http-' + (resp && resp.status));
      return resp.blob();
    }).then(function (blob) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      var putP = null;
      if (cache) {
        try {
          putP = cache.put(url, new Response(blob, { status: 200, headers: { 'Content-Type': 'audio/mpeg' } }));
        } catch (e) { putP = null; }
      }
      Promise.resolve(putP).catch(function () {}).then(function () {
        resolve(blob ? blob.size : 0);
      });
    }).catch(function (e) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(e);
    });
  });
}

// 面板提示区文案（下载进度 / 回退说明等临时状态也走这里）
function nvTipSet(text) {
  var tip = document.getElementById('nv-tip');
  if (!tip) return;
  tip.textContent = (text == null) ? nvAudioTipText() : text;
  // v202：提示文字收在「更多设置」折叠区里，出现状态提示时给折叠条打个点，避免漏看
  var dot = document.getElementById('nv-fold-more-dot');
  if (dot) dot.style.display = (text == null) ? 'none' : 'inline';
}

// 音色按钮状态：active=当前音色；downloading=后台下载中；not-cached=本机尚未缓存
function nvRefreshVoiceBtns() {
  var btns = document.querySelectorAll('.nv-voice-btn');
  for (var i = 0; i < btns.length; i++) {
    var b = btns[i], id = b.getAttribute('data-voice');
    if (!id) continue;
    b.classList.remove('active', 'downloading', 'not-cached');
    if (NV_AU.downloading === id) b.classList.add('downloading');
    if (NV_AU.voice === id) b.classList.add('active');
    if (NV_AU.cached[id] === 0) b.classList.add('not-cached');
  }
}

// v201：进面板时逐个校验两音色缓存；齐全即用，缺则后台补下，离线且当前音色缺则回退晓晓
function nvApplyVoice(id, opts) {
  var cfg = nvAudioCfg(id) || {};
  opts = opts || {};
  NV_AU.disabled = false;
  NV_AU.failCount = 0;
  NV_AU.lastErr = '';
  var changed = (NV_AU.voice !== id);
  NV_AU.voice = id;
  NV_AU.pendingVoice = null;
  NV_AU.startUnit = null;
  NV_AU.pauseAt = null;
  if (NV_AU.ttsVoice && NV_AU.ttsVoice !== id) NV_AU.ttsVoice = null;
  try { localStorage.setItem('avalon_voice_audio_voice', id); } catch (e) {}
  nvRefreshVoiceBtns();
  nvTipSet(nvAudioTipText());
  if (changed && opts.replay !== false && NV.playing && !NV.paused && NV.open) nvRestartCurrentLine();
  if (!opts.silent) toast('已切换播报音色：' + (cfg.label || id), 'ok');
}

// v201：进面板时逐个校验两音色缓存；齐全即用，缺则后台补下，离线且当前音色缺则回退晓晓
function nvRestoreAudioVoice() {
  nvRefreshVoiceBtns();
  for (var vi = 0; vi < NV_AUDIO_VOICES.length; vi++) {
    (function (vid) {
      var need = nvAudioVoiceFileCount(vid);
      if (!need) return;
      var label = (nvAudioCfg(vid) || {}).label || vid;
      nvVoiceCachedCount(vid).then(function (n) {
        if (n < 0) return;                                   // 无法探测，交给播放时统一降级
        NV_AU.cached[vid] = n;
        nvRefreshVoiceBtns();
        if (n >= need) return;
        var offline = (typeof navigator !== 'undefined' && navigator.onLine === false);
        if (vid === NV_AU.voice) {
          if (offline) {
            NV_AU.voice = NV_AUDIO_VOICE_DEFAULT;
            NV_AU.pendingVoice = null;
            NV_AU.ttsVoice = null;
            try { localStorage.setItem('avalon_voice_audio_voice', NV_AUDIO_VOICE_DEFAULT); } catch (e) {}
            nvRefreshVoiceBtns();
            nvTipSet('「' + label + '」音色音频未缓存且当前离线，已回退「晓晓」并用系统语音播报。');
            return;
          }
          // v235：段数不足只提示并后台补下，不再把整场播报降级成系统 TTS
          nvTipSet(nvAudioTipText());
        }
        // v202：不再整包下载（v201 进面板会下129×2 段≈8MB），只对当前音色按本局台词补缺。
        if (!offline && vid === NV_AU.voice) nvPreloadGameAudioForVoice();
      });
    })(NV_AUDIO_VOICES[vi].id);
  }
}

function nvAudioUrl(text) {
  var cfg = nvAudioCfg();
  if (!cfg || !cfg.files) return null;
  var h = nvAudioHash(text);
  if (!cfg.files[h]) return null;
  return cfg.dir + h + '.mp3';
}
function nvAudioDur(text) {
  var cfg = nvAudioCfg();
  if (!cfg || !cfg.files) return 0;
  var f = cfg.files[nvAudioHash(text)];
  return (f && f.d) ? f.d : 0;
}
function nvAudioAvailable() {
  return !!(NV_AU && !NV_AU.disabled && nvAudioVoiceFileCount() > 0 && typeof window.Audio === 'function');
}
// 音频内核里的名字放慢只看「真人感」开关：音频本身就是高质量音色，不受系统音色质量门槛影响
function nvAudioNameSlowOn() {
  return !!NV.human;
}
function nvAudioSegRate(u) {
  var base = NV.rate || 1;
  var f = (nvAudioNameSlowOn() && u && u.name) ? nvNameRateFactor() : 1;
  var r = Math.round(base * f * 100) / 100;
  if (r < 0.25) r = 0.25;
  if (r > 3) r = 3;
  return r;
}

/* 一句话拆成若干音频片段：
   - 命中名字放慢的两个环节且真人感开启时，把名字串单独切出来（其余合并成整段，保持自然语调）
   - 其它情况整句一个片段（一段音频连贯读完，最自然） */
function nvAudioUnits(line) {
  var text = (line && line.text) || '';
  if (!text) return [];
  if (!(nvAudioNameSlowOn() && nvLineNameSlow(line))) return [{ text: text, name: false, pauseAfter: 0 }];
  // v239：逐名成段的音频完整性在下方统一校验
  var toks = nvSplitByNames(text, nvNameWords());
  var units = [], i = 0, k;
  while (i < toks.length) {
    var t = toks[i] || {};
    if (t.name) {
      var nm = t.text || '';
      i++;
      while (i < toks.length) {
        var nx = toks[i] || {};
        var nxs = typeof nx.text === 'string' ? nx.text : '';
        if (!nxs) { i++; continue; }
        if (!nx.name && /^[、，,]$/.test(nxs)) { nm += nxs; i++; continue; }
        break;
      }
      units.push({ text: nm, name: true, pauseAfter: 0 });
    } else {
      var buf = typeof t.text === 'string' ? t.text : '';
      i++;
      while (i < toks.length && !(toks[i] && toks[i].name)) {
        buf += typeof toks[i].text === 'string' ? toks[i].text : '';
        i++;
      }
      if (buf) units.push({ text: buf, name: false, pauseAfter: 0 });
    }
  }
  if (!units.length) return [{ text: text, name: false, pauseAfter: 0 }];
  // 纯标点片段并入前一段，避免出现只读标点的空白音频
  for (k = units.length - 1; k > 0; k--) {
    if (/^[，、；：。！？,;:.!?…]+$/.test(units[k].text)) {
      units[k - 1].text += units[k].text;
      units.splice(k, 1);
    }
  }
  for (k = 0; k < units.length; k++) {
    if (k === units.length - 1) { units[k].pauseAfter = 0; continue; }
    var tail = units[k].text.slice(-1);
    // v239：名字段之后统一留白，让每个名字独立成一句念出来
    units[k].pauseAfter = units[k].name ? NV_NAME_PAUSE : (NV_PAUSE_CHARS[tail] || 0);
  }
  // v239：任一段缺预置音频就整句原样播放（否则会触发单句回退系统语音，音色突变）
  var missing = false;
  for (k = 0; k < units.length; k++) {
    if (!nvAudioUrl(units[k].text)) { missing = true; break; }
  }
  if (missing && nvAudioUrl(text)) return [{ text: text, name: false, pauseAfter: 0 }];
  return units;
}

/* iOS / 移动端：在用户手势栈内用静音音频解锁 Audio 元素，后续切 src 才允许自动播放 */
function nvAudioUnlock() {
  if (NV_AU.unlocked) return;
  if (!(typeof window.Audio === 'function')) return;
  try {
    if (!NV_AU.el) NV_AU.el = new Audio();
    var el = NV_AU.el;
    el.src = NV_AU_SILENT;
    NV_AU.curUrl = NV_AU_SILENT;
    var p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(function () {
        NV_AU.unlocked = true;
        // 静音段已被后续真实片段替换时不要打断真实播放
        if (NV_AU.curUrl === NV_AU_SILENT && !NV_AU.playing) {
          try { el.pause(); } catch (e) {}
        }
      }).catch(function () {});
    } else {
      NV_AU.unlocked = true;
    }
  } catch (e) {}
}

function nvAudioStop() {
  NV_AU.playing = false;
  if (NV_AU.timer) { clearTimeout(NV_AU.timer); NV_AU.timer = null; }
  if (NV_AU.wd) { clearTimeout(NV_AU.wd); NV_AU.wd = null; }
  if (NV_AU.el) {
    try {
      NV_AU.el.onended = null;
      NV_AU.el.onerror = null;
      NV_AU.el.onplaying = null;
      NV_AU.el.onloadedmetadata = null;
    } catch (e) {}
    try { NV_AU.el.pause(); } catch (e) {}
  }
}

function nvAudioWarn(msg) {
  NV_AU.lastErr = msg || '';
  var tip = document.getElementById('nv-tip');
  if (tip && msg) {
    tip.textContent = nvAudioTipText() + ' ｜ ' + msg;
  }
}

function nvAudioTipText() {
  if (!nvAudioAvailable()) {
    return NV_AU.disabled
      ? '音频包播放失败，已回退系统语音播报（' + (NV_AU.lastErr || '未知原因') + '）。'
      : '未检测到离线音频包，将使用系统语音播报。';
  }
  var label = (nvAudioCfg() || {}).label || NV_AU.voice;
  var txt = '音频播报：' + label + '（微软神经音色，已预渲染 ' + nvAudioVoiceFileCount() + ' 段离线音频，可离线播放）。';
  if (NV_AU.ttsVoice) {
    txt += '该音色音频尚未缓存，正在后台补下，先用系统语音顶上。';
  }
  return txt;
}

// 本句是否可整段用音频播完（所有片段都有对应音频）
/* ---------- v190：真人感切句（角色名字片段单独放慢，句内按标点做微停顿） ---------- */
var nvPreloadGameAudio, nvPreloadGameAudioForVoice, nvPlSetPref, nvPlCancel;
(function () {
  var PREF = 'avalon_voice_night_on';   // '0' = 上次选了「跳过播报」，此后不预下载
  var CONC = 3;                         // 并发 3：尽快拿到首句，又不在慢网上抢首屏带宽
  var PL = { q: [], n: 0, tot: 0, c: 0, f: 0, m: 0, t0: 0, ms: 0, fin: true, run: 0 };
  /* 本局需要哪些音频：buildNightVoiceLines × nvAudioUnits × nvAudioHash × manifest 比对，按播放顺序去重 */
  function needed() {
    var out = { lines: 0, units: 0, missing: 0, bytes: 0, items: [] };
    var cfg = nvAudioCfg(), lines = [], i, k, n;
    if (!cfg || !cfg.files) return out;
    try { lines = buildNightVoiceLines() || []; } catch (e) { return out; }
    out.lines = lines.length;
    var seen = {};
    for (i = 0; i < lines.length; i++) {
      var us = nvAudioUnits(lines[i]) || [];
      for (k = 0; k < us.length; k++) {
        out.units++;
        var h = nvAudioHash(us[k].text);
        if (!cfg.files[h]) { out.missing++; continue; }       // 清单无此段，播放时回退系统 TTS
        if (seen[h]) continue;                                 // 同一段只下一次
        seen[h] = 1;
        n = (cfg.files[h] || {}).b || 0;
        out.items.push({ url: cfg.dir + h + '.mp3', b: n });
        out.bytes += n;
      }
    }
    return out;
  }
  function one(item, run) {
    var key = item.url;
    try { key = new URL(item.url, location.href).pathname; } catch (e) {}
    var open = (typeof caches !== 'undefined' && caches && caches.open)
      ? caches.open(NV_AUDIO_CACHE) : Promise.resolve(null);
    return open.then(function (c) {
      return (c ? c.match(key) : Promise.resolve(null)).then(function (hit) {
        if (hit) return 'cached';
        return fetch(item.url).then(function (r) {
          if (!r || r.status !== 200) throw 0;
          // 显式写缓存（键取 pathname，与 sw.js 运行时写入一致）：SW 尚未接管也能复用
          return (c ? c.put(key, r.clone()).catch(function () {}) : Promise.resolve()).then(function () {
            return 'fetched';
          });
        });
      });
    }).then(function (what) {
      if (PL.run !== run) return;
      if (what === 'cached') PL.c++; else PL.f++;
    }, function () {
      if (PL.run === run) PL.m++;
    });
  }
  function pump(run) {
    if (PL.run !== run) return;
    while (PL.n < CONC && PL.q.length) {
      PL.n++;
      one(PL.q.shift(), run).then(function () {
        PL.n--;
        pump(run);
      });
    }
    if (!PL.n && !PL.q.length && !PL.fin) {
      PL.fin = true;
      PL.ms = Math.round(nvNow() - PL.t0);
      // v235：本局所需片段补下结束（无论成败）即解除 TTS 顶上标记，避免缺 1 段就整场用系统语音
      try {
        if (typeof NV_AU !== 'undefined' && NV_AU && NV_AU.ttsVoice) {
          NV_AU.ttsVoice = null;
          if (typeof nvTipSet === 'function' && typeof nvAudioTipText === 'function') nvTipSet(nvAudioTipText());
        }
      } catch (eTv) {}
      try {
        console.log('[NV] v202 preload', PL.tot, PL.c, PL.f, PL.m, PL.ms);
      } catch (e) {}
    }
  }
  function start(opts) {
    opts = opts || {};
    if (!opts.force) { try { if (localStorage.getItem(PREF) === '0') return { skipped: 'pref-off' }; } catch (e) {} }
    if (typeof fetch !== 'function') return { skipped: 'no-fetch' };
    if (navigator && navigator.onLine === false) return { skipped: 'offline' };
    var info = needed();
    PL.run++;
    PL.q = info.items;
    PL.tot = PL.q.length;
    PL.c = 0; PL.f = 0; PL.m = 0;
    PL.t0 = nvNow();
    PL.ms = 0;
    PL.fin = !PL.tot;
    if (PL.tot) pump(PL.run);
    return info;
  }
  nvPreloadGameAudio = start;
  nvPreloadGameAudioForVoice = function () {
    if (!state || !state.missions || !state.missions.length) return { skipped: 'no-game' };
    return start({ force: true });
  };
  nvPlSetPref = function (on) { try { localStorage.setItem(PREF, on ? '1' : '0'); } catch (e) {} };
  nvPlCancel = function () { PL.run++; PL.q = []; PL.fin = true; };
})();

// v238：把即将播放的片段提前灌进浏览器 / Service Worker 缓存，降低首播等待
function nvAudioWarm(units) {
  if (!units || !units.length) return;
  if (!NV_AU.warm) NV_AU.warm = {};
  for (var i = 0; i < units.length; i++) {
    var url = nvAudioUrl(units[i] && units[i].text);
    if (!url || NV_AU.warm[url]) continue;
    NV_AU.warm[url] = 1;
    (function (u) {
      try {
        fetch(u, { cache: 'force-cache' }).then(function (r) {
          if (!r || !r.ok) NV_AU.warm[u] = 0;
        }).catch(function () { NV_AU.warm[u] = 0; });
      } catch (e) { NV_AU.warm[u] = 0; }
    })(url);
  }
}

function nvAudioPlayLine(line, mySeq) {
  // v199：首次播放必须在用户手势内建元素并解锁，否则 iOS 后续切 src 会被拒绝自动播放
  // v238：只在还没有播放元素时解锁；旧写法 unlocked 常因 abort 不置位，会每句重设静音源
  if (!NV_AU.el) nvAudioUnlock();
  // v235：只有「离线且该音色未缓存」才整体退回系统 TTS。在线时即便离线包没全量缓存，
  // 只要本句片段命中清单就直接走音频（缺的片段由 nvPreloadGameAudio 后台补），
  // 修复 v234「新增 10 段音频后老缓存永远差 10 段 → 整场播报降级 TTS → 两个音色都没动静且读出顿号句号」
  if (NV_AU.ttsVoice && NV_AU.ttsVoice === NV_AU.voice && (typeof navigator !== 'undefined' && navigator.onLine === false)) return false;
  var units = nvAudioUnits(line);
  if (!units.length) return false;
  for (var i = 0; i < units.length; i++) {
    if (!nvAudioUrl(units[i].text)) {
      nvAudioWarn('本句音频缺失，已回退系统语音');
      return false;
    }
  }
  NV_AU.units = units;
  var from = (NV_AU.startUnit != null && NV_AU.startUnit >= 0 && NV_AU.startUnit < units.length) ? NV_AU.startUnit : 0;
  NV_AU.startUnit = null;
  NV_AU.pauseAt = null;
  NV_AU.ui = from;
  NV_AU.playing = true;
  NV.playing = true;
  nvRefreshPlayBtn();
  // v238：预热本句剩余片段与下一句
  nvAudioWarm(units.slice(from));
  try {
    var nxtLine = NV.lines && NV.lines[NV.idx + 1];
    if (nxtLine) nvAudioWarm(nvAudioUnits(nxtLine));
  } catch (e0) {}
  nvAudioPlayUnit(from, mySeq);
  return true;
}

var NV_AU_STALL_MS = 9000;   // v238：音频播放「进度停滞」多久算异常（毫秒）

function nvAudioPlayUnit(ui, mySeq) {
  if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
  var units = NV_AU.units || [];
  if (ui >= units.length) {
    // 本句读完：交给既有句间停顿逻辑
    NV_AU.playing = false;
    nvmDuck(false);
    if (NV_AU.wd) { clearTimeout(NV_AU.wd); NV_AU.wd = null; }
    if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
    if (NV_AU.timer) { clearTimeout(NV_AU.timer); NV_AU.timer = null; }
    nvScheduleNext();
    return;
  }
  var u = units[ui];
  var url = nvAudioUrl(u.text);
  if (!url) { nvAudioFallback(mySeq, '缺音频片段', true); return; }
  var el = NV_AU.el;
  if (!el) { el = NV_AU.el = new Audio(); }
  NV_AU.ui = ui;
  var rate = nvAudioSegRate(u);
  var applyRate = function () {
    try {
      el.playbackRate = rate;
      el.preservesPitch = true;         // 倍速不变调（Chrome / Safari 15+）
      el.mozPreservesPitch = true;
      el.webkitPreservesPitch = true;
    } catch (e) {}
  };
  try {
    el.onended = null;
    el.onerror = null;
    el.onplaying = null;
    el.onloadedmetadata = null;
  } catch (e) {}
  el.onloadedmetadata = applyRate;
  el.onplaying = function () {
    if (ui === 0) nvmDuck(true);   // v179：朗读时背景乐压低到约六成
  };
  el.onended = function () {
    if (NV_AU.wd) { clearTimeout(NV_AU.wd); NV_AU.wd = null; }
    if (mySeq !== NV.seq || NV_AU.ui !== ui) return;   // v238：迟到的旧片段 ended 不得推进
    if (!NV.playing || NV.paused) return;
    NV_AU.failCount = 0;                               // v238：真播完一段即证明音频通道健康
    var pause = u.pauseAfter || 0;
    if (pause > 0) {
      if (NV_AU.timer) clearTimeout(NV_AU.timer);
      NV_AU.timer = setTimeout(function () {
        NV_AU.timer = null;
        nvAudioPlayUnit(ui + 1, mySeq);
      }, pause);
    } else {
      nvAudioPlayUnit(ui + 1, mySeq);
    }
  };
  el.onerror = function () {
    nvAudioFallback(mySeq, '音频加载失败');
  };
  try {
    if (NV_AU.curUrl !== url) {
      NV_AU.curUrl = url;
      el.src = url;
      try { el.load(); } catch (e2) {}
    }
    try { el.currentTime = 0; } catch (e0) {}   // v199：同一片段重播时避免停在结尾瞬间结束
    applyRate();
    var pr = el.play();
    if (pr && typeof pr.then === 'function') {
      pr.catch(function (err) {
        var nm = (err && err.name) || '';
        if (nm === 'AbortError') return;   // 被切句/暂停打断，不算失败
        nvAudioFallback(mySeq, '播放被拒绝(' + (nm || 'Error') + ')');
      });
    }
  } catch (e3) {
    nvAudioFallback(mySeq, '播放异常');
    return;
  }
  // v238：看门狗改为「播放进度停滞」判定。旧实现按 manifest 时长 + 2.5s 盲判超时，
  // 首播/冷缓存/弱网缓冲时必误判，连续 5 次就把整场永久降级成系统语音（整场没声音的根因）。
  // 现在只要 currentTime 仍在前进就视为正常并清零失败计数；停滞超过阈值才回退且不计失败。
  if (NV_AU.wd) { clearTimeout(NV_AU.wd); NV_AU.wd = null; }
  var lastT = -1, stall = 0, stalled = false;
  var watch = function () {
    NV_AU.wd = null;
    if (mySeq !== NV.seq || NV_AU.ui !== ui || !NV_AU.playing) return;
    if (el.ended) return;
    var cur = 0;
    try { cur = el.currentTime || 0; } catch (e4) { cur = 0; }
    if (cur > lastT + 0.005) {
      lastT = cur;
      stall = 0;
      stalled = false;
      NV_AU.failCount = 0;
      NV_AU.wd = setTimeout(watch, 250);
      return;
    }
    stall += 250;
    if (stall < NV_AU_STALL_MS) { NV_AU.wd = setTimeout(watch, 250); return; }
    if (stalled) return;
    stalled = true;
    // 停滞：网络慢/被限速/解码卡住。从当前片段起用系统语音续读，不整句重读
    nvAudioFallback(mySeq, el.networkState === 2 ? '音频加载停滞' : '音频播放停滞', true, ui);
  };
  NV_AU.wd = setTimeout(watch, 400);
}

// 降级：本句改由原 speechSynthesis 逻辑续播，不让音频问题导致整段静默
function nvAudioFallback(mySeq, reason, soft, fromUnit) {
  // v238：fromUnit 给定时只把「当前片段及其后」的文本交给系统语音续读，避免整句重来
  var restLine = null;
  try {
    if (fromUnit != null && fromUnit > 0 && NV_AU.units && NV_AU.units.length) {
      var restText = '';
      for (var ri = fromUnit; ri < NV_AU.units.length; ri++) restText += (NV_AU.units[ri] && NV_AU.units[ri].text) || '';
      if (restText) restLine = { text: restText, textRaw: restText, rest: true };
    }
  } catch (er) {}
  NV_AU.startUnit = null;
  NV_AU.pauseAt = null;
  nvAudioStop();
  if (!soft) NV_AU.failCount++;   // v235：清单里本就缺这一段属正常回退，不计入「整体禁用」阈值
  NV_AU.lastErr = reason || '未知原因';
  if (NV_AU.failCount >= 5) {
    NV_AU.disabled = true;
    NV_AU.lastErr = '连续 ' + NV_AU.failCount + ' 次播放失败，最近原因：' + (reason || '未知');
    nvAudioWarn('音频播报连续失败，已整体回退系统语音');
  } else {
    nvAudioWarn('音频异常，已回退系统语音');
  }
  nvmDuck(false);
  if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
  var line = restLine || NV.lines[NV.idx];   // v238：有续读文本时只读剩余部分
  if (!line) { nvFinish(); return; }
  if (!NV.supported) { nvSimAdvance(mySeq, line.text); return; }
  if (NV_IOS) {
    nvStartUtterance(line, mySeq, nvResolveVoiceSync());
    return;
  }
  nvResolveVoice(function (voice) {
    if (mySeq !== NV.seq || !NV.open || !NV.playing || NV.paused) return;   // v238：已停播/暂停时不再补读
    nvStartUtterance(line, mySeq, voice);
  });
}

// v201：音色切换「即时生效」
//  - 两音色均已随 SW 预缓存：点下即切换，不发任何网络请求；正在播报则停旧源、换源、用同一句重播
//  - 未缓存（缓存被清 / 离线缺包）：先用系统 TTS 顶上保证有声音，同时后台补下，完成后下一句自动走音频
//  - 连续快速切换：每次 nvAudioStop + NV.seq 递增，旧的回调全部失效，绝不叠音
function nvNow() {
  return (window.performance && window.performance.now) ? window.performance.now() : Date.now();
}

// 用当前音色从「正在播报的这一句」从头重播（不重启背景乐、不动进度）
function nvRestartCurrentLine() {
  if (!NV.open || NV.idx < 0 || !NV.lines[NV.idx]) return;
  var line = NV.lines[NV.idx];
  nvClearTimer();
  if (NV_AU.timer) { clearTimeout(NV_AU.timer); NV_AU.timer = null; }
  nvAudioStop();                 // 先停旧音源，保证不叠音
  if (NV.supported) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  NV_AU.startUnit = null;
  NV_AU.pauseAt = null;
  NV_AU.units = [];
  NV_AU.ui = 0;
  NV.playing = true;
  NV.paused = false;
  NV.finished = false;
  NV._speakStart = 0;
  NV._started = false;
  var mySeq = ++NV.seq;          // 旧写法（旧音色）的所有回调立即失效
  nvUpdateHighlight(NV.idx);
  nvRefreshPlayBtn();
  if (nvAudioAvailable() && nvAudioPlayLine(line, mySeq)) return;
  if (!NV.supported) { nvSimAdvance(mySeq, line.text); return; }
  if (NV_IOS) { nvStartUtterance(line, mySeq, nvResolveVoiceSync()); return; }
  nvResolveVoice(function (voice) {
    if (mySeq !== NV.seq || !NV.open) return;
    nvStartUtterance(line, mySeq, voice);
  });
}

function nvSetAudioVoice(id) {
  var cfg = nvAudioCfg(id);
  if (!cfg) { toast('该音色暂无离线音频包', 'warn'); return; }
  var need = nvAudioVoiceFileCount(id);
  if (!need) { toast('该音色音频包未就绪', 'warn'); return; }
  var label = cfg.label || id;
  if (id === NV_AU.voice) { toast('当前已是「' + label + '」音色', 'ok'); return; }

  var t0 = nvNow();
  var known = NV_AU.cached[id];
  var missingKnown = (typeof known === 'number' && known >= 0 && known < need);

// 生成一句话的朗读片段：命中名字放慢的两个环节才把角色名单独切出并减速；其余句子正常语速
  NV_AU.voice = id;
  NV_AU.pendingVoice = null;
  NV_AU.startUnit = null;
  NV_AU.pauseAt = null;
  NV_AU.units = [];
  NV_AU.ui = 0;
  NV_AU.disabled = false;
  NV_AU.failCount = 0;
  NV_AU.lastErr = '';
  NV_AU.ttsVoice = null;   // v235：切换后在线一律先试音频，仅在离线兜底时才用系统语音
  var mySwitch = ++NV_AU.switchSeq;
  try { localStorage.setItem('avalon_voice_audio_voice', id); } catch (e) {}
  nvRefreshVoiceBtns();
  nvTipSet(nvAudioTipText());

// 生成一句话的朗读片段：命中名字放慢的两个环节才把角色名单独切出并减速；其余句子正常语速
  var playingNow = !!(NV.playing && !NV.paused && NV.open);
  if (playingNow) nvRestartCurrentLine();

  NV_AU.lastSwitchMs = nvNow() - t0;
  window.__NV_LAST_SWITCH_MS__ = NV_AU.lastSwitchMs;
  toast('已切换播报音色：' + label + (playingNow ? '（当前句已用新音色重播）' : ''), 'ok');

// 生成一句话的朗读片段：命中名字放慢的两个环节才把角色名单独切出并减速；其余句子正常语速
  if (missingKnown) {
    if (!(typeof navigator !== 'undefined' && navigator.onLine === false)) nvPreloadGameAudioForVoice();
    return;
  }
  if (typeof known === 'number' && known >= need) return;   // 已确认齐全：纯本地切换，零请求
  nvVoiceCachedCount(id).then(function (n) {
    if (NV_AU.switchSeq !== mySwitch || NV_AU.voice !== id) return;   // 期间又切换过，作废
    if (n < 0) return;                                                // 无法探测，交给播放降级
    NV_AU.cached[id] = n;
    nvRefreshVoiceBtns();
    if (n >= need) { NV_AU.ttsVoice = null; nvTipSet(nvAudioTipText()); return; }
    NV_AU.ttsVoice = null;   // v235：段数没齐也只补下，不降级整场 TTS
    nvTipSet(nvAudioTipText());
    if (!(typeof navigator !== 'undefined' && navigator.onLine === false)) nvPreloadGameAudioForVoice();
  });
}

function nvSpeakAt(i) {
  nvClearTimer();
  if (!NV.open) return;
  if (i < 0) i = 0;
  if (i >= NV.lines.length) { nvFinish(); return; }
  nvmStart();   // v179：播报开始即播放背景乐（停顿期间不断，结束/跳过才停）
  NV.idx = i;
  NV.finished = false;
  NV._speakStart = 0;
  NV._started = false;
  var line = NV.lines[i];
  nvUpdateHighlight(i);
  var mySeq = ++NV.seq;

  // v199：优先播放预渲染神经音色音频（微软晓晓等，离线可缓存）；本句任一片段缺失或加载失败会自动回退系统语音
  // v201：两音色共用同一入口，切换入口在 nvSetAudioVoice（即时重播），降级路径完全一致
  if (nvAudioAvailable() && nvAudioPlayLine(line, mySeq)) return;

  // 不支持语音：按文本长度模拟节奏，只做字幕推进
  if (!NV.supported) {
    nvSimAdvance(mySeq, line.text);
    return;
  }

  // v198：iOS 根因修复 —— 旧逻辑先走 nvResolveVoice 异步等语音列表，等回来时已经离开
  // 用户点击的手势调用栈，Safari 直接拒绝这次 speak（表现为点了播放但完全不发声）。
  // iOS 改为同步取音色并立刻 speak，保证这一次调用仍在手势栈内。
  if (NV_IOS) {
    var quickVoice = nvResolveVoiceSync();
    nvStartUtterance(line, mySeq, quickVoice);
    return;
  }
  // 桌面端保持原逻辑：先等语音列表就绪并锁定 zh-CN 标准普通话音色，再真正开口
  nvResolveVoice(function (voice) {
    if (mySeq !== NV.seq || !NV.open) return;
    nvStartUtterance(line, mySeq, voice);
  });
}

/* ---------- v190：真人感切句（角色名字片段单独放慢，句内按标点做微停顿） ---------- */
// 角色名可读名（长词优先，保证「红色兰斯洛特」不被切成「兰斯洛特」）
function nvNameWords() {
  if (NV._nameWords) return NV._nameWords;
  var raw = [], i;
  try {
    for (i = 0; i < ALL_ROLES.length; i++) raw.push(nvRoleName(ALL_ROLES[i]));
  } catch (e) {}
  raw = raw.concat(['红色兰斯洛特', '蓝色兰斯洛特', '莫甘娜', '莫德雷德', '奥伯伦', '派西维尔', '刺客', '爪牙', '梅林', '忠臣']);
  var seen = {}, out = [];
  raw.sort(function (a, b) { return b.length - a.length; });
  for (i = 0; i < raw.length; i++) {
    var w = raw[i];
    if (!w || seen[w]) continue;
    seen[w] = 1;
    out.push(w);
  }
  NV._nameWords = out;
  return out;
}

// 按角色名切成 [{text, name}]，名字片段 rate 系数 = NV_NAME_RATE
function nvSplitByNames(text, words) {
  var out = [], i = 0, k;
  while (i < text.length) {
    var hit = null;
    for (k = 0; k < words.length; k++) {
      if (text.substr(i, words[k].length) === words[k]) { hit = words[k]; break; }
    }
    if (hit) {
      out.push({ text: hit, name: true });
      i += hit.length;
    } else {
      var ch = text.charAt(i);
      if (out.length && !out[out.length - 1].name) out[out.length - 1].text += ch;
      else out.push({ text: ch, name: false });
      i++;
    }
  }
  return out;
}

// v239：统计一句里出现几个角色名（用于判定是否逐名成段）
function nvCountLineNames(line) {
  var text = (line && line.text) || '';
  if (!text) return 0;
  var toks = nvSplitByNames(text, nvNameWords()), n = 0;
  for (var i = 0; i < toks.length; i++) if (toks[i] && toks[i].name) n++;
  return n;
}

/* v239：字幕里把并列的角色名拆成一名一行（「莫甘娜、刺客、爪牙」→ 三个名字各占一行），
   单个名字（如「红色兰斯洛特」）保持与前后文连排，不打断语感 */
function nvCaptionHTML(text) {
  var t0 = String(text === null || text === undefined ? '' : text);
  if (!t0) return '';
  var toks = nvSplitByNames(t0, nvNameWords());
  var html = '', buf = '', i = 0, k, j, grp, last, tx, t;
  while (i < toks.length) {
    t = toks[i] || {};
    tx = typeof t.text === 'string' ? t.text : '';
    if (t.name) {
      grp = [tx];
      last = i;
      j = i + 1;
      // 「甲、乙、丙」或「甲和乙」这类并列名字串，逐名成行
      while (j + 1 < toks.length && toks[j] && !toks[j].name
             && /^[、,，和]$/.test(toks[j].text || '') && toks[j + 1] && toks[j + 1].name) {
        grp.push(toks[j + 1].text);
        last = j + 1;
        j += 2;
      }
      if (grp.length >= 2) {
        var body = '';
        for (k = 0; k < grp.length; k++) {
          body += escAttr(grp[k]) + (k < grp.length - 1 ? '、<br>' : '');
        }
        // 名字串后紧跟的标点并入最后一个名字行尾，避免标点孤立成行
        buf = buf.replace(/^([。．.，,；;：:！!？?…]+)/, function (m0) { body += m0; return ''; });
        var shortPre = buf && buf.replace(/<br>/g, '').length <= 6;
        html += (shortPre ? buf : buf + '<br>') + body + '<br>';
        buf = '';
      } else {
        buf += escAttr(grp[0]);
      }
      i = last + 1;
      continue;
    }
    buf += escAttr(tx);
    i++;
  }
  html += buf;
  html = html.replace(/^(?:<br>)+/, '').replace(/(?:<br>)+$/, '');
  // 名字串收尾后遗留的纯标点并回上一行（「莫甘娜」换行后不要再单独出现一个「。」）
  html = html.replace(/<br>([。．.，,；;：:！!？?…]+)$/, '$1');
  return html || escAttr(t0);
}
// 取某一句的停顿秒数：优先逐句配置，缺项回退默认值
// v191：是否名字放慢由 line.step（step 键名）判定，不依赖句子序号
function nvLineNameSlow(line) {
  if (!line) return false;
  if (NV_NAME_STEPS[line.step]) return true;
  return nvCountLineNames(line) >= 2;   // v239：并列名字句一律逐名成段
}

/* v198：单片段最大字数。iOS Safari 对过长的 utterance 会截断甚至整段丢掉，
   这里把超长文本按标点/定长再切，保证每段都能完整读完（顺序不变、停顿不变）。 */
var NV_SEG_MAX = 40;
function nvSplitTextHard(text, max) {
  var out = [], remain = text || '';
  while (remain.length > max) {
    var cut = -1, k, minCut = Math.max(6, Math.floor(max * 0.4));
    for (k = max; k >= minCut; k--) {
      if (NV_PAUSE_CHARS[remain.charAt(k - 1)]) { cut = k; break; }
    }
    if (cut < 0) cut = max;
    out.push(remain.slice(0, cut));
    remain = remain.slice(cut);
  }
  if (remain) out.push(remain);
  return out;
}
function nvChunkSegs(segs) {
  var out = [], i, j, parts;
  for (i = 0; i < segs.length; i++) {
    var sg = segs[i];
    if (!sg || !sg.text || sg.text.length <= NV_SEG_MAX) { if (sg) out.push(sg); continue; }
    parts = nvSplitTextHard(sg.text, NV_SEG_MAX);
    for (j = 0; j < parts.length; j++) {
      out.push({
        text: parts[j],
        rateFactor: sg.rateFactor, name: !!sg.name,
        pauseAfter: (j === parts.length - 1) ? (sg.pauseAfter || 0) : 0
      });
    }
  }
  return out;
}

/* v235：系统语音朗读前的文本清洗 —— 去掉顿号、句号等标点，
   否则移动端 TTS 会把「、」「。」逐个念出来；真人感音色的停顿仍由 pauseAfter 控制 */
function nvSpeechText(t) {
  if (t === null || t === undefined) return '';
  var s = String(t);
  s = s.replace(/[、，,。．.；;：:！!？?…—–\-~～"“”'‘’()（）\[\]【】《》〈〉「」『』·・]/g, '');
  s = s.replace(/[ \t\u00A0]+/g, ' ');
  s = s.replace(/^\s+|\s+$/g, '');
  return s;
}

function nvBuildSpeechSegments(line) {
  var text = (line && line.text) || '';
  var human = nvHumanActive();
  if (!human || !text) return nvChunkSegs([{ text: text, rateFactor: 1, pauseAfter: 0 }]);
  var nameSlow = nvLineNameSlow(line);          // v191：非目标环节不切名字段，保持原速与原节奏
  var nameFactor = nameSlow ? nvNameRateFactor() : 1;
  var toks = nvSplitByNames(text, nameSlow ? nvNameWords() : []);
  var cut = [], i, k;
  for (i = 0; i < toks.length; i++) {
    var t = toks[i];
    if (t.name && nameSlow) { cut.push({ text: t.text, name: true }); continue; }
    var s = typeof t.text === 'string' ? t.text : '';
    var buf = '';
    for (k = 0; k < s.length; k++) {
      buf += s.charAt(k);
      if (NV_PAUSE_CHARS[s.charAt(k)] && k < s.length - 1) { cut.push({ text: buf, name: false }); buf = ''; }
    }
    if (buf) {
      // 非名字段内部连续文本在原实现中是逐字累积的，这里同样合并且不与已切出的名字段混淆
      cut.push({ text: buf, name: false });
    }
  }
  var segs = [];
  for (i = 0; i < cut.length; i++) {
    var cur = { text: cut[i].text, rateFactor: cut[i].name ? nameFactor : 1, pauseAfter: 0, name: !!cut[i].name };
    // 紧随的纯标点片段并入本段（名字段不并入，保证只放慢名字本身）
    while (!cur.name && i + 1 < cut.length && !cut[i + 1].name && /^[，、；：。！？,;:.!?…]+$/.test(cut[i + 1].text)) {
      cur.text += cut[++i].text;
    }
    var tail = cur.text.slice(-1);
    cur.pauseAfter = cur.name ? NV_NAME_PAUSE : (NV_PAUSE_CHARS[tail] || 0);   // v239：名字单独成段并留白
    segs.push(cur);
  }
  if (!segs.length) segs.push({ text: text, rateFactor: 1, pauseAfter: 0 });
  return nvChunkSegs(segs);   // v198：超长片段再切一次，避免 iOS 截断
}

// 片段实际语速 = 五档倍速 × 片段系数（名字段 0.82，其余 1）
// 真人感实际生效条件：开关打开且当前音色达到高质量门槛（否则回落 v189 现有逻辑）
function nvHumanActive() {
  return !!NV.human && NV._voiceGood !== false;
}

function nvSegRate(seg) {
  var base = NV.rate || 1;
  var f = (nvHumanActive() && seg && seg.rateFactor) ? seg.rateFactor : 1;
  var r = Math.round(base * f * 100) / 100;
  if (r < 0.1) r = 0.1;
  if (r > 2) r = 2;
  return r;
}

function nvPitch() {
  return nvHumanActive() ? NV_PITCH : 1;
}

function nvStartUtterance(line, mySeq, voice) {
  NV._seg = nvBuildSpeechSegments(line);
  NV._segI = 0;
  NV._lineDone = 0;
  NV._idleChecks = 0;
  if (!NV._seg.length) { nvSimAdvance(mySeq, line.text); return; }
  var needDelay = false;
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
      needDelay = true;
    }
  } catch (e) {}
  var start = function () { nvSpeakSeg(line, mySeq, voice, 0); };
  NV.playing = true;
  nvRefreshPlayBtn();
  // v198：iOS 上即使先 cancel 了旧队列也必须同步开口（setTimeout 90ms 会脱离用户手势栈导致静默）
  if (needDelay && !NV_IOS) setTimeout(start, 90);
  else start();
  NV._iosRetried = false;

  // 兜底：个别环境 onend 不触发，检测 speaking 状态后强行推进（v190：先判本句是否已读完）
  var tick = function () {
    if (mySeq !== NV.seq) return;
    if (NV._lineDone === mySeq) return;                  // 本句片段已全部读完，停止看门狗
    if (!NV.playing || NV.paused) { NV._wdTimer = setTimeout(tick, 800); return; }
    var speaking = false;
    try { speaking = window.speechSynthesis.speaking || window.speechSynthesis.pending; } catch (e) {}
    if (speaking) {
      var stuckMs = Date.now() - (NV._speakStart || Date.now());
      // v198：iOS 已进入 speaking 却始终没有 onstart（音色被系统拒绝）→ 去掉 voice 用系统默认中文重试一次
      if (NV_IOS && !NV._started && !NV._iosRetried && stuckMs > 1500) {
        NV._iosRetried = true;
        NV._voice = null;
        try { window.speechSynthesis.cancel(); } catch (e3) {}
        nvSpeakSeg(line, mySeq, null, NV._segI || 0);
        NV._wdTimer = setTimeout(tick, 900);
        return;
      }
      if (!NV._started && stuckMs > 6000) {
        try { window.speechSynthesis.cancel(); } catch (e2) {}
        NV._errCount = (NV._errCount || 0) + 1;
        if (NV._errCount >= 2) nvMarkUnsupported();
        nvSimAdvance(mySeq, line.text);
        return;
      }
      NV._wdTimer = setTimeout(tick, 700);
      return;
    }
    // 片段之间的微停顿期间 speaking 为 false：若本句还有后续片段，稍后再看，不能提前跳句
    var last = NV._seg ? NV._seg.length - 1 : 0;
    if ((NV._segI || 0) < last) { NV._wdTimer = setTimeout(tick, 160); return; }
    // 最后一段刚结束、onend 尚未回调时也别抢跑：连续两次探测空闲才判定本句读完
    NV._idleChecks = (NV._idleChecks || 0) + 1;
    if (NV._idleChecks < 2) { NV._wdTimer = setTimeout(tick, 260); return; }
    NV._speakStart = 0;
    nvmDuck(false);
    NV._lineDone = mySeq;
    nvScheduleNext();
  };
  NV._speakStart = Date.now();
  if (NV._wdTimer) { clearTimeout(NV._wdTimer); NV._wdTimer = null; }
  NV._wdTimer = setTimeout(tick, Math.max(3500, line.text.length * 260 + 900));
}

// 朗读单个片段；片段结束按 pauseAfter 微停顿后继续下一个，全部读完再进入句间停顿
function nvSpeakSeg(line, mySeq, voice, si) {
  var segs = NV._seg || [];
  if (si >= segs.length) {
    if (mySeq !== NV.seq) return;
    NV._lineDone = mySeq;
    nvmDuck(false);
    if (!NV.playing || NV.paused) return;
    nvScheduleNext();
    return;
  }
  if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
  NV._segI = si;
  var seg = segs[si];
  // v235：送给系统语音的文本先去掉标点
  var sayText = nvSpeechText(seg.text);
  if (!sayText) {
    // 纯标点片段不出声，只按停顿继续，避免「空读」卡住整句
    var skipFn = function () {
      if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
      nvSpeakSeg(line, mySeq, voice, si + 1);
    };
    var skipPause = seg.pauseAfter || 0;
    if (skipPause > 0) { nvClearTimer(); NV.timer = setTimeout(skipFn, skipPause); }
    else skipFn();
    return;
  }
  var u;
  try {
    u = new SpeechSynthesisUtterance(sayText);
  } catch (e) {
    nvSimAdvance(mySeq, line.text);
    return;
  }
  u.lang = 'zh-CN';             // 每个 Utterance 显式指定普通话，避免跟随系统默认语言
  u.rate = nvSegRate(seg);      // v190：档位 × 片段系数（名字 0.82 / 其余 1）
  u.pitch = nvPitch();          // v190：真人感开启时轻微下压到 0.95
  u.volume = 1;
  if (voice) u.voice = voice;
  else if (si === 0) nvWarnNoCnVoice();
  u.onstart = function () {
    NV._started = true;
    nvmDuck(true);    // v179：语音朗读时把背景乐压低到约六成
  };
  u.onend = function () {
    if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
    if (si === segs.length - 1) nvmDuck(false);
    var next = function () {
      if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
      nvSpeakSeg(line, mySeq, voice, si + 1);
    };
    var pause = seg.pauseAfter || 0;
    if (pause > 0) { nvClearTimer(); NV.timer = setTimeout(next, pause); }
    else next();
  };
  u.onerror = function () {
    nvmDuck(false);
    if (mySeq !== NV.seq || !NV.playing || NV.paused) return;
    NV._errCount = (NV._errCount || 0) + 1;
    if (NV._errCount >= 2) nvMarkUnsupported();
    nvSimAdvance(mySeq, line.text);
  };
  NV.utter = u;
  NV.playing = true;
  nvRefreshPlayBtn();
  try {
    window.speechSynthesis.speak(u);
  } catch (e) {
    NV._errCount = (NV._errCount || 0) + 1;
    if (NV._errCount >= 2) nvMarkUnsupported();
    nvSimAdvance(mySeq, line.text);
  }
}

function nvScheduleNext() {
  nvClearTimer();
  if (!NV.open || !NV.playing || NV.paused) return;
  // v179：第 N 句结束后按"该句"配置的秒数停顿，再播下一句
  var curLine = NV.lines[NV.idx];
  var gapSec = curLine ? nvGapOf(curLine.step) : NV.gap;
  var gapMs = Math.round(gapSec * 1000);
  if (gapMs <= 0) { nvSpeakAt(NV.idx + 1); return; }
  NV.timer = setTimeout(function () {
    if (!NV.open || !NV.playing || NV.paused) return;
    nvSpeakAt(NV.idx + 1);
  }, gapMs);
}

function nvFinish() {
  NV.playing = false;
  NV.paused = false;
  NV.finished = true;
  nvClearTimer();
  nvmStop();   // v179：跳过播报后停止背景乐
  nvRefreshPlayBtn();
  var sn = document.getElementById('nv-step-name');
  var cap = document.getElementById('nv-caption');
  if (sn) sn.textContent = '播报结束';
  if (cap) cap.textContent = '夜间流程播报完毕，请开始第一轮组队。';
  nvEnterTeamStageIfPending();   // v183：队长确认停留态下播完即切到组队页
}

function nvTogglePlay() {
  if (!NV.open) { openNightVoice(false); return; }
  nvUnlockSpeech();
  nvmEnsure();   // v179：手势内解锁 AudioContext（移动端必需）
  if (NV.finished) { nvStartFrom(0); return; }
  if (NV.playing && !NV.paused) { nvPause(); return; }
  if (NV.paused) { nvResume(); return; }
  nvStartFrom(NV.idx >= 0 ? NV.idx : 0);
}

function nvStartFrom(i) {
  NV.lines = buildNightVoiceLines();
  if (!NV.lines.length) { toast('本场没有可播报的夜间流程', 'warn'); return; }
    // v184：同时写云端，其它设备进入播报面板或启动播报即拉取到新值
  if (!NV._cloudPullTs || (Date.now() - NV._cloudPullTs) > 8000) nvCloudPullGaps(null);
  NV.playing = true;
  NV.paused = false;
  NV.finished = false;
  NV.seq++;
  nvRefreshPlayBtn();
  nvSpeakAt(i || 0);
}

function nvPause() {
  // v199：记录暂停位置，继续时从当前句的当前音频片段续播
  if (NV_AU.playing) NV_AU.pauseAt = { line: NV.idx, unit: NV_AU.ui };
  NV.paused = true;
  NV.seq++;
  nvClearTimer();
  nvStopSpeech();
  nvmDuck(false);   // v179：暂停时背景乐不中断，只恢复正常音量
  nvRefreshPlayBtn();
  var sn = document.getElementById('nv-step-name');
  if (sn && NV.idx >= 0) sn.textContent = '已暂停 · 第 ' + (NV.idx + 1) + ' 句';
}

function nvResume() {
  NV.paused = false;
  NV.playing = true;
  nvUnlockSpeech();
  nvRefreshPlayBtn();
  var at = NV.idx >= 0 ? NV.idx : 0;
  if (NV_AU.pauseAt && NV_AU.pauseAt.line === at) NV_AU.startUnit = NV_AU.pauseAt.unit;
  NV.seq++;
  nvSpeakAt(at);
}

function nvReplay() {
  if (!NV.open) return;
  nvUnlockSpeech();
  NV.seq++;
  nvClearTimer();
  nvStopSpeech();
  NV.idx = -1;
  NV.paused = false;
  NV.finished = false;
  NV.playing = true;
  nvRefreshPlayBtn();
  nvSpeakAt(0);
}

function nvNext() {
  if (!NV.open) return;
  if (!NV.playing && !NV.paused && !NV.finished && NV.idx < 0) { nvStartFrom(0); return; }
  NV.paused = false;
  NV.playing = true;
  NV.finished = false;
  nvUnlockSpeech();
  NV.seq++;
  nvClearTimer();
  nvStopSpeech();
  nvSpeakAt(NV.idx + 1);
}

function nvJump(i) {
  if (!NV.open) return;
  if (!NV.lines[i]) return;
  NV.paused = false;
  NV.playing = true;
  NV.finished = false;
  nvUnlockSpeech();
  NV.seq++;
  nvClearTimer();
  nvStopSpeech();
  nvSpeakAt(i);
}

function nvSkip() {
  NV.playing = false;
  NV.paused = false;
  NV.seq++;
  nvClearTimer();
  nvStopSpeech();
  nvmStop();   // v179：关闭面板即停止背景乐
  nvClose();
  toast('已跳过夜间语音播报');
}

/* ---------- v179：逐句停顿时长 ---------- */
function nvClampGap(v) {
  var g = parseFloat(v);
  if (isNaN(g)) g = NV_GAP_DEFAULT;
  g = Math.round(g / NV_GAP_STEP) * NV_GAP_STEP;
  if (g < NV_GAP_MIN) g = NV_GAP_MIN;
  if (g > NV_GAP_MAX) g = NV_GAP_MAX;
  return g;
}

// v185：播报句子措辞改为「闭上眼睛」并调整红色方顺序后，兼容旧版保存的停顿配置（旧键名用转义写法，避免源码出现旧措辞）
var NV_STEP_ALIAS = {
  '天黑请\u95ed\u773c': '天黑请闭上眼睛',
  '红色方请睁眼': '红色方请睁开眼睛',
  '红色方请\u95ed\u773c': '红色方请闭上眼睛',
  '梅林请\u95ed\u773c': '梅林请闭上眼睛',
  '派西维尔请\u95ed\u773c': '派西维尔请闭上眼睛'
};
function nvStepAlias(k) {
  if (!k) return k;
  return NV_STEP_ALIAS[k] || k;
}

// 面板已渲染时把最新停顿值写回控件（不重绘面板，避免打断播放）
function nvGapOf(step) {
  var sk = nvStepAlias(step);
  if (sk && Object.prototype.hasOwnProperty.call(NV.gaps, sk)) {
    var v = parseFloat(NV.gaps[sk]);
    if (!isNaN(v)) return v;
  }
  // 兼容旧版 step 名
  if (step && Object.prototype.hasOwnProperty.call(NV.gaps, step)) {
    var v2 = parseFloat(NV.gaps[step]);
    if (!isNaN(v2)) return v2;
  }
  return NV.gap;
}

function nvToggleGapsBody() {
  var body = document.getElementById('nv-gaps-body');
  var hint = document.getElementById('nv-gaps-hint');
  if (!body) return;
  var open = body.style.display !== 'none';
  body.style.display = open ? 'none' : 'block';
  if (hint) hint.textContent = open ? ('共 ' + NV.lines.length + ' 句，点击展开') : ('共 ' + NV.lines.length + ' 句，点击收起');
}

// 单句输入即时生效（未点保存前不写入本地存储）
function nvSetGapFor(el) {
  if (!el) return;
  var step = el.getAttribute('data-step');
  var g = nvClampGap(el.value);
  el.value = g;
  if (step) NV.gaps[step] = g;
}

function nvSaveGaps() {
  try {
    var obj = {};
    for (var k in NV.gaps) {
      if (Object.prototype.hasOwnProperty.call(NV.gaps, k)) obj[k] = NV.gaps[k];
    }
    localStorage.setItem('avalon_voice_gaps', JSON.stringify(obj));
    localStorage.setItem('avalon_voice_gap', String(NV.gap));
    // v184：自动流程先拉云端停顿（失败静默回落本地），再按原延迟开口
    var pushed = nvCloudPushGaps(function (ok) {
      toast(ok ? '已保存停顿设置，云端已同步，其它设备打开播报即生效'
               : '已保存到本机（云端同步失败，联网后再点保存即可）', ok ? 'ok' : 'warn');
    });
    if (!pushed) toast('已保存停顿设置（本机），云端同步暂不可用', 'warn');
  } catch (e) {
    toast('请先开始游戏', 'warn');
  }
}

/* ---------- v184：逐句停顿跨设备云端同步（复用 Supabase key_value 表，key = avalon_voice_gaps） ----------
   云端结构：{ gap: 统一默认秒数, gaps: { 步骤名: 秒数 }, ts: 客户端写入时间戳 }
   策略：以云端为准；localStorage 仅作缓存与离线兜底；拉取失败静默回落本地、不报错不打断播报；
        写入为整条 upsert 覆盖，并发时最后写入者生效。 */
var NV_GAPS_CLOUD_KEY = 'avalon_voice_gaps';
var NV_GAPS_REST = '/rest/v1/key_value';

function nvGapsSnapshot() {
  var gaps = {};
  for (var k in NV.gaps) {
    if (Object.prototype.hasOwnProperty.call(NV.gaps, k)) gaps[k] = nvClampGap(NV.gaps[k]);
  }
  return { gap: nvClampGap(NV.gap), gaps: gaps, ts: Date.now() };
}

// 应用一份停顿配置（云端或实时推送），并同步刷新面板控件
function nvApplyGapsPayload(payload) {
  if (!payload || typeof payload !== 'object') return false;
  var changed = false;
  if (payload.gaps && typeof payload.gaps === 'object') {
    var ng = {};
    for (var k in payload.gaps) {
      if (!Object.prototype.hasOwnProperty.call(payload.gaps, k)) continue;
      var gv = parseFloat(payload.gaps[k]);
      if (!isNaN(gv)) ng[nvStepAlias(k)] = nvClampGap(gv);
    }
    NV.gaps = ng;
    changed = true;
  }
  if (payload.gap !== undefined && payload.gap !== null && payload.gap !== '') {
    var g = parseFloat(payload.gap);
    if (!isNaN(g)) { NV.gap = nvClampGap(g); changed = true; }
  }
  if (!changed) return false;
  try {
    localStorage.setItem('avalon_voice_gaps', JSON.stringify(NV.gaps));
    localStorage.setItem('avalon_voice_gap', String(NV.gap));
  } catch (e) {}
  nvRefreshGapUI();
  return true;
}

// 切换倍速：立即持久化并在下一句生效，正在朗读的当前句不打断
function nvRefreshGapUI() {
  try {
    var rows = document.querySelectorAll('.nv-gap-input[data-step]');
    for (var i = 0; i < rows.length; i++) {
      rows[i].value = nvGapOf(rows[i].getAttribute('data-step'));
    }
    /* v185：已删除「统一设为 X 秒」预设控件，无需同步该输入框 */
  } catch (e) {}
}

// 当前生效的名字放慢系数：真人感关闭或音色不达标时不放慢（与原速一致）
function nvCloudPullGaps(done) {
  var finished = false;
  var finish = function (ok) {
    if (finished) return;
    finished = true;
    if (typeof done === 'function') { try { done(ok); } catch (e) {} }
  };
  NV._cloudPullTs = Date.now();
  var guard = setTimeout(function () { finish(false); }, 2500);
  try {
    if (typeof fetch !== 'function') { clearTimeout(guard); finish(false); return; }
    fetch(SUPABASE_URL + NV_GAPS_REST + '?select=value&key=eq.' + encodeURIComponent(NV_GAPS_CLOUD_KEY), {
      method: 'GET',
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY }
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (rows) {
      clearTimeout(guard);
      var val = (rows && rows.length) ? rows[0].value : null;
      if (!val) { finish(false); return; }
      var ok = nvApplyGapsPayload(val);
      console.log('[nvGaps] cloud pull ok:', JSON.stringify(val));
      finish(ok);
    }).catch(function (e) {
      clearTimeout(guard);
      console.warn('[nvGaps] cloud pull failed, fallback to local:', e && (e.message || e));
      finish(false);
    });
  } catch (e) {
    clearTimeout(guard);
    finish(false);
  }
}

// 写入云端（整条覆盖 upsert，最后写入者生效）；done(ok) 最多回调一次，用于给用户真实结果
function nvCloudPushGaps(done) {
  var settled = false;
  var finish = function (ok, why) {
    if (settled) return;
    settled = true;
    if (typeof done === 'function') { try { done(ok, why); } catch (e) {} }
  };
  try {
    if (typeof fetch !== 'function') { finish(false, 'fetch unavailable'); return false; }
    var snap = nvGapsSnapshot();
    var guard = setTimeout(function () { finish(false, 'timeout'); }, 2500);
    fetch(SUPABASE_URL + NV_GAPS_REST + '?on_conflict=key', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify([{ key: NV_GAPS_CLOUD_KEY, value: snap, updated_at: new Date().toISOString() }])
    }).then(function (r) {
      clearTimeout(guard);
      if (!r.ok) { console.warn('[nvGaps] cloud save HTTP ' + r.status); finish(false, 'HTTP ' + r.status); }
      else { console.log('[nvGaps] cloud saved:', JSON.stringify(snap)); finish(true); }
    }).catch(function (e) {
      clearTimeout(guard);
      console.warn('[nvGaps] cloud save failed:', e && (e.message || e));
      finish(false, e && (e.message || 'network error'));
    });
    return true;
  } catch (e) {
    console.warn('[nvGaps] cloud save exception:', e);
    finish(false, 'exception');
    return false;
  }
}

// 语音朗读期间轻微压低背景乐
function nvOnCloudGapsRealtime(val) {
  if (!val) return;
  if (nvApplyGapsPayload(val)) console.log('[nvGaps] applied realtime update');
}

/* ---------- v183：播报倍速（只作用于语音 rate，句间停顿仍按真实秒数独立执行） ---------- */
function nvClampRate(v) {
  var r = parseFloat(v);
  if (isNaN(r)) return NV_RATE_DEFAULT;
  for (var i = 0; i < NV_RATE_OPTS.length; i++) {
    if (Math.abs(NV_RATE_OPTS[i] - r) < 0.001) return NV_RATE_OPTS[i];
  }
  return NV_RATE_DEFAULT;
}

// 语音朗读期间轻微压低背景乐
function nvSetRate(v) {
  NV.rate = nvClampRate(v);
  try { localStorage.setItem('avalon_voice_rate', String(NV.rate)); } catch (e) {}
  nvRefreshRateBtns();
}

function nvRefreshRateBtns() {
  var btns = document.querySelectorAll('.nv-rate-btn');
  for (var i = 0; i < btns.length; i++) {
    var rv = parseFloat(btns[i].getAttribute('data-rate'));
    if (Math.abs(rv - NV.rate) < 0.001) btns[i].classList.add('active');
    else btns[i].classList.remove('active');
  }
}

// v190：真人感开关（默认开启）——角色名字放慢 + 句内标点微停顿 + 音高微调，立刻持久化并作用于下一句
function nvHumanToggle() {
  NV.human = !NV.human;
  try { localStorage.setItem('avalon_voice_human', NV.human ? '1' : '0'); } catch (e) {}
  var btn = document.getElementById('nv-human-toggle');
  if (btn) btn.textContent = NV.human ? '已开启' : '已关闭';
  nvRefreshNameRateBtns();
  toast(NV.human ? '已开启真人感：角色名字放慢、按标点自然停顿' : '已关闭真人感：恢复原速朗读（名字放慢同时暂停）');
}

/* ---------- 开局序列：停在队长页，由用户掷色子/手动选队长并确认，询问是否播报（v181） ---------- */
// 合法档位：命中 NV_NAME_RATES 取该档；旧存值（0.60/0.70/0.82 等）取最接近档
function nvClampNameRate(v) {
  var r = parseFloat(v);
  if (isNaN(r)) return NV_NAME_RATE_DEFAULT;
  var i, best = NV_NAME_RATES[0], bd = Infinity;
  for (i = 0; i < NV_NAME_RATES.length; i++) {
    if (Math.abs(NV_NAME_RATES[i] - r) < 0.001) return NV_NAME_RATES[i];
    var d = Math.abs(NV_NAME_RATES[i] - r);
    if (d < bd) { bd = d; best = NV_NAME_RATES[i]; }
  }
  return best;
}

function nvNameRateEqual(a, b) {
  return Math.abs(parseFloat(a) - parseFloat(b)) < 0.001;
}

// 当前生效的名字放慢系数：真人感关闭或音色不达标时不放慢（与原速一致）
function nvNameRateFactor() {
  var c = nvClampNameRate(NV.nameRate);
  if (!nvHumanActive()) return 1;
  return c;
}

// 语音朗读期间轻微压低背景乐
function nvSetNameRate(v) {
  NV.nameRate = nvClampNameRate(v);
  try { localStorage.setItem('avalon_voice_name_rate', String(NV.nameRate)); } catch (e) {}
  nvRefreshNameRateBtns();
  nvRefreshNameRateLabel();
  toast('名字放慢已设为 ' + nvNameRateText(NV.nameRate));
}

function nvNameRateText(v) {
  var r = parseFloat(v);
  if (Math.abs(r - 1) < 0.001) return '1.00（正常语速）';
  return r.toFixed(2);
}

// v242：与「播报倍速」一致——当前生效档位高亮（active）
function nvRefreshNameRateBtns() {
  var btns = document.querySelectorAll('.nv-name-rate-btn');
  for (var i = 0; i < btns.length; i++) {
    var v = parseFloat(btns[i].getAttribute('data-name-rate'));
    var on = !isNaN(v) && Math.abs(v - nvClampNameRate(NV.nameRate)) < 0.001;
    if (on) btns[i].classList.add('active'); else btns[i].classList.remove('active');
  }
}

function nvRefreshNameRateLabel() {
  var el = document.getElementById('nv-name-rate-val');
  if (el) el.textContent = nvNameRateText(NV.nameRate);
}

/* ---------- v180：背景乐（Web Audio 程序化合成「F 轻快拨弦」，零外部依赖、无版权音频） ---------- */
var NVM = {
  ctx: null,
  master: null,
  chain: [],
  oscs: [],
  playing: false,
  enabled: true,
  vol: 0.08,
  duck: false,
  timer: null,
  nextTime: 0,
  step: 0
};
var NVM_DUCK_RATIO = 0.6;   // 朗读时压低到约六成
var NVM_VOL_MAX = 0.30;

/* 编曲参数：BPM 112 / 4-4 / 每拍两个八分音符 */
var NVM_BPM = 112;
var NVM_EIGHTH = 60 / NVM_BPM / 2;   // ≈0.2679s
var NVM_STEPS_PER_BAR = 8;           // 4 拍 × 2
var NVM_ATTACK = 0.003;              // 3ms attack 防爆音
var NVM_DECAY_K = 6;                 // exp(-6t) 快速衰减
var NVM_TAIL = 0.6;                  // 拨弦尾长上限 0.6s
var NVM_BASS_AMP = 0.12;             // 每小节第一拍低音根音
var NVM_LOOKAHEAD = 0.25;
var NVM_TICK_MS = 25;

/* 五声音阶 C4 D4 E4 G4 A4 C5 */
var NVM_SCALE = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
/* 行进型旋律（八分音符序列，索引指向 NVM_SCALE），上下流动、避免连续重复 */
var NVM_PATTERNS = [
  [0, 2, 3, 4, 3, 2, 1, 0],
  [1, 3, 4, 5, 4, 3, 2, 1],
  [2, 4, 3, 5, 4, 2, 3, 1],
  [0, 3, 4, 3, 5, 4, 2, 0],
  [1, 2, 4, 3, 2, 4, 5, 3]
];
/* 每小节低音根音（C3 / A2 / G2 / C3） */
var NVM_BASS = [130.81, 110.00, 98.00, 130.81];

(function nvmInitCfg() {
  try {
    if (localStorage.getItem('avalon_bgm_on') === '0') NVM.enabled = false;
    var v = parseFloat(localStorage.getItem('avalon_bgm_vol'));
    if (!isNaN(v) && v >= 0 && v <= NVM_VOL_MAX) NVM.vol = v;
  } catch (e) {}
})();

function nvmTargetGain() {
  var g = NVM.vol * (NVM.duck ? NVM_DUCK_RATIO : 1);
  if (g < 0) g = 0;
  if (g > 1) g = 1;
  return g;
}

// 创建 / 唤醒 AudioContext（必须在用户手势里调用一次以解锁移动端）
function nvmEnsure() {
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!NVM.ctx) {
      NVM.ctx = new AC();
      NVM.master = NVM.ctx.createGain();
      NVM.master.gain.value = 0;
      NVM.master.connect(NVM.ctx.destination);
    }
    if (NVM.ctx.state === 'suspended' && NVM.ctx.resume) {
      try { NVM.ctx.resume(); } catch (e) {}
    }
    return NVM.ctx;
  } catch (e) {
    return null;
  }
}

// 拨弦音色：基频 + 二次泛音 0.3 + 三次泛音 0.12，3ms attack，exp(-6t) 指数衰减，尾长 ≤0.6s
function nvmPluck(at, freq, amp, tail) {
  var ctx = NVM.ctx;
  if (!ctx || !freq) return;
  if (!(tail > 0)) tail = NVM_TAIL;
  if (tail > NVM_TAIL) tail = NVM_TAIL;
  var env = ctx.createGain();
  var stopAt = at + tail + 0.02;
  var floor = Math.max(amp * Math.exp(-NVM_DECAY_K * (tail - NVM_ATTACK)), 0.00001);
  try {
    env.gain.setValueAtTime(0.00001, at);
    env.gain.linearRampToValueAtTime(amp, at + NVM_ATTACK);
    env.gain.exponentialRampToValueAtTime(floor, at + tail);
  } catch (e) {
    try { env.gain.value = amp; } catch (e2) {}
  }
  env.connect(NVM.bus);

  var parts = [[1, 1], [2, 0.3], [3, 0.12]];
  for (var i = 0; i < parts.length; i++) {
    var p = parts[i];
    var f = freq * p[0];
    if (f > 12000) continue;
    var o = ctx.createOscillator();
    var og = ctx.createGain();
    o.type = 'sine';           // 仅 sine / triangle，禁用 square / sawtooth
    o.frequency.value = f;
    og.gain.value = p[1];
    o.connect(og);
    og.connect(env);
    try { o.start(at); o.stop(stopAt); } catch (e) {}
    NVM.oscs.push(o);
  }
  while (NVM.oscs.length > 96) {
    var old = NVM.oscs.shift();
    try { old.disconnect(); } catch (e) {}
  }
}

// 滤波链：highpass 300Hz（切净低频嗡鸣）+ lowpass 5500Hz + 双延迟（0.12s/0.19s，反馈 0.15/0.10，无混响）
function nvmBuildGraph() {
  var ctx = NVM.ctx;
  var bus = ctx.createGain();
  bus.gain.value = 1;

  var hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 300;
  hp.Q.value = 0.7;

  var lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 5500;
  lp.Q.value = 0.7;

  var post = ctx.createGain();
  post.gain.value = 0.9;

  var d1 = ctx.createDelay(1.0);
  d1.delayTime.value = 0.12;
  var fb1 = ctx.createGain();
  fb1.gain.value = 0.15;

  var d2 = ctx.createDelay(1.0);
  d2.delayTime.value = 0.19;
  var fb2 = ctx.createGain();
  fb2.gain.value = 0.10;

  var wet = ctx.createGain();
  wet.gain.value = 0.26;

  bus.connect(hp);
  hp.connect(lp);
  lp.connect(post);
  post.connect(NVM.master);
  post.connect(d1);
  post.connect(d2);
  d1.connect(fb1);
  fb1.connect(d1);
  d1.connect(wet);
  d2.connect(fb2);
  fb2.connect(d2);
  d2.connect(wet);
  wet.connect(NVM.master);

  NVM.bus = bus;
  NVM.nodes = [bus, hp, lp, post, d1, fb1, d2, fb2, wet];
  NVM.chain = NVM.nodes.slice();
}

function nvmApplyGain(fadeSec) {
  if (!NVM.ctx || !NVM.master) return;
  var now = NVM.ctx.currentTime;
  var target = nvmTargetGain();
  try {
    var gain = NVM.master.gain;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(gain.value, now);
    gain.linearRampToValueAtTime(target, now + (fadeSec || 0.25));
  } catch (e) {
    try { NVM.master.gain.value = target; } catch (e2) {}
  }
}

// 单步发声：八分音符位置 idx（0-7），小节第一拍叠一个轻低音根音（无持续低音铺底）
function nvmEmitStep(step, at) {
  var idx = step % NVM_STEPS_PER_BAR;
  var bar = Math.floor(step / NVM_STEPS_PER_BAR);
  var pat = NVM_PATTERNS[bar % NVM_PATTERNS.length];
  var f = NVM_SCALE[pat[idx] % NVM_SCALE.length];
  var amp = (idx % 2 === 0) ? 0.5 : 0.34;   // 强弱交替，轻快律动
  if (idx === 0) {
    nvmPluck(at, NVM_BASS[bar % NVM_BASS.length], NVM_BASS_AMP, 0.45);
  }
  nvmPluck(at, f, amp, NVM_TAIL);
}

// 前瞻调度（setInterval 每 25ms 排 0.25s），保证时间稳定无抖动
function nvmSchedule() {
  var ctx = NVM.ctx;
  if (!ctx || !NVM.playing) return;
  var horizon = ctx.currentTime + NVM_LOOKAHEAD;
  if (NVM.nextTime < ctx.currentTime - 0.4) NVM.nextTime = ctx.currentTime + 0.05;
  var guard = 0;
  while (NVM.nextTime < horizon && guard++ < 64) {
    nvmEmitStep(NVM.step, NVM.nextTime);
    NVM.step++;
    NVM.nextTime += NVM_EIGHTH;
  }
}

// 播报开始即播放（暂停/停顿期间持续）
function nvmStart() {
  if (!NVM.enabled) return;
  var ctx = nvmEnsure();
  if (!ctx) return;
  if (NVM.playing) { nvmApplyGain(0.25); return; }
  try {
    nvmBuildGraph();
    NVM.step = 0;
    NVM.nextTime = ctx.currentTime + 0.05;
    NVM.playing = true;
    nvmSchedule();
    if (NVM.timer) clearInterval(NVM.timer);
    NVM.timer = setInterval(nvmSchedule, NVM_TICK_MS);
    nvmApplyGain(1.2);
  } catch (e) {
    NVM.playing = false;
    if (NVM.timer) { clearInterval(NVM.timer); NVM.timer = null; }
  }
}

// 播报结束 / 跳过 / 关闭面板即停止（淡出后释放节点）
function nvmStop() {
  var ctx = NVM.ctx;
  if (NVM.timer) { clearInterval(NVM.timer); NVM.timer = null; }
  if (ctx && NVM.master && NVM.playing) {
    var now = ctx.currentTime;
    try {
      var gain = NVM.master.gain;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(gain.value, now);
      gain.linearRampToValueAtTime(0, now + 0.5);
    } catch (e) {
      try { NVM.master.gain.value = 0; } catch (e2) {}
    }
  }
  NVM.playing = false;
  NVM.duck = false;
  var oscs = NVM.oscs.slice();
  var chain = (NVM.nodes || NVM.chain || []).slice();
  NVM.oscs = [];
  NVM.chain = [];
  NVM.nodes = [];
  NVM.bus = null;
  setTimeout(function () {
    var i;
    for (i = 0; i < oscs.length; i++) {
      try { oscs[i].stop(); } catch (e) {}
      try { oscs[i].disconnect(); } catch (e) {}
    }
    for (i = 0; i < chain.length; i++) {
      try { chain[i].disconnect(); } catch (e) {}
    }
  }, 640);
}

// 语音朗读期间轻微压低背景乐
function nvmDuck(on) {
  var next = !!on;
  if (NVM.duck === next) return;
  NVM.duck = next;
  if (NVM.playing) nvmApplyGain(0.12);
}

function nvmToggle() {
  NVM.enabled = !NVM.enabled;
  try { localStorage.setItem('avalon_bgm_on', NVM.enabled ? '1' : '0'); } catch (e) {}
  var btn = document.getElementById('nv-bgm-toggle');
  if (btn) btn.textContent = NVM.enabled ? '已开启' : '已关闭';
  if (!NVM.enabled) {
    nvmStop();
  } else if (NV.open && (NV.playing || NV.paused)) {
    nvmStart();
  }
}

function nvmSetVol(v) {
  var pct = parseFloat(v);
  if (isNaN(pct)) pct = 8;
  if (pct < 0) pct = 0;
  if (pct > 100) pct = 100;
  NVM.vol = Math.min(NVM_VOL_MAX, pct / 100);
  var lab = document.getElementById('nv-bgm-val');
  if (lab) lab.textContent = Math.round(NVM.vol * 100) + '%';
  try { localStorage.setItem('avalon_bgm_vol', String(NVM.vol)); } catch (e) {}
  if (NVM.playing) nvmApplyGain(0.2);
}

function nvSetGap(v) {
  var g = parseInt(v, 10);
  if (isNaN(g)) g = NV_GAP_DEFAULT;
  if (g < NV_GAP_MIN) g = NV_GAP_MIN;
  if (g > NV_GAP_MAX) g = NV_GAP_MAX;
  NV.gap = g;
  var lab = document.getElementById('nv-gap-val');
  if (lab) lab.textContent = g + ' 秒';
  try { localStorage.setItem('avalon_voice_gap', String(g)); } catch (e) {}
}

function nvClose() {
  NV.seq++;
  nvClearTimer();
  nvStopSpeech();
  nvmStop();   // v179：关闭面板即停止背景乐
  NV.playing = false;
  NV.paused = false;
  NV.open = false;
  var ov = document.getElementById('nv-overlay');
  if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
  nvEnterTeamStageIfPending();   // v183：关闭面板后若仍在队长确认停留态则进组队页
}

/* ---------- 打开夜间播报 ---------- */
function openNightVoice(autoStart) {
  if (!state.missions || !state.missions.length) {
    toast('请先开始游戏', 'warn');
    return;
  }
  NV.lines = buildNightVoiceLines();
  NV.idx = -1;
  NV.playing = false;
  NV.paused = false;
  NV.finished = false;
  NV._errCount = 0;
  nvRenderPanel();
  nvCloudPullGaps(null);   // v184：进面板即拉取云端停顿（失败静默回落本地缓存）
  if (!NV.supported && !nvAudioAvailable()) {
    // 降级为纯文字：不报错，仍可手动逐句推进；v180：背景乐与 TTS 无关，照常播放
    // v199：有预渲染音频包时即便没有 speechSynthesis 也照常自动播报（音频优先）
    NV.playing = false;
    try { nvmStart(); } catch (e) {}
    nvRefreshPlayBtn();
    return;
  }
  if (autoStart && NV_IOS) {
    // v198：iOS 必须在本轮点击手势栈内开口；云端停顿改为后台补充（不阻塞首句），
    // 原实现 setTimeout(420) 已脱离手势栈 → iPad/iPhone 点击后完全没有声音
    nvCloudPullGaps(null);
    nvStartFrom(0);
    return;
  }
  if (autoStart) {
    // v184：自动流程先拉云端停顿（失败静默回落本地），再按原延迟开口
    var _nvStarted = false;
    var _nvGo = function () {
      if (_nvStarted) return;
      _nvStarted = true;
      setTimeout(function () {
        if (!NV.open) return;
        nvStartFrom(0);
      }, 420);
    };
    nvCloudPullGaps(_nvGo);
    setTimeout(_nvGo, 2600);   // 兜底：网络异常时也不阻塞播报
  }
}

/* ---------- v181：开局队长选择（掷色子 / 手动，均需点「确认」才生效） ---------- */
var LDR_PICK = { preview: null, rolling: false, mode: 'none', timer: null };

function ldrResetPick() {
  if (LDR_PICK.timer) { clearInterval(LDR_PICK.timer); LDR_PICK.timer = null; }
  LDR_PICK.preview = null;
  LDR_PICK.rolling = false;
  LDR_PICK.mode = 'none';
  ldrRemoveOverlay();
}

function ldrRemoveOverlay() {
  var ov = document.getElementById('nv-dice-overlay');
  if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
}

function ldrBuildOverlay() {
  ldrRemoveOverlay();
  var ov = document.createElement('div');
  ov.className = 'nv-dice-overlay';
  ov.id = 'nv-dice-overlay';
  var h = '';
  h += '<div class="nv-dice-panel">';
  h += '<div class="nv-dice-title" id="nv-dice-title">🎲 随机决定首发队长</div>';
  h += '<div class="nv-dice" id="nv-dice-face">?</div>';
  h += '<div class="nv-dice-name" id="nv-dice-name">请选择一种方式</div>';
  h += '<div class="nv-dice-sub" id="nv-dice-sub">号码停住后点「确认」才生效</div>';
  h += '<div class="ldr-numgrid" id="nv-dice-numgrid"></div>';
  h += '<div class="nv-dice-actions">';
  // v184：确认键为主动作（整行放大），重掷与取消同尺寸同层级，手动选择为整行次级按钮
  h += '<button class="btn primary" id="nv-dice-roll" onclick="ldrPickDice()">&#127922; 掷色子选队长</button>';
  h += '<button class="btn" id="nv-dice-cancel" onclick="ldrPickCancel()">取消</button>';
  h += '<button class="btn primary" id="nv-dice-confirm" onclick="ldrPickConfirm()" style="display:none">确认</button>';
  h += '<button class="btn" id="nv-dice-manual" onclick="ldrPickManual()">&#9995; 手动选择队长</button>';
  h += '</div></div>';
  ov.innerHTML = h;
  document.body.appendChild(ov);
  return ov;
}

/* 掷色子：沿用原骰子 UI 与动画（同框、95ms 跳动 16 次、末次定格），停住后不跳转，只出「确认」 */
function ldrPickDice() {
  var pc = state.playerCount;
  var ov = document.getElementById('nv-dice-overlay') || ldrBuildOverlay();
  var face = document.getElementById('nv-dice-face');
  var nameEl = document.getElementById('nv-dice-name');
  var title = document.getElementById('nv-dice-title');
  var sub = document.getElementById('nv-dice-sub');
  var grid = document.getElementById('nv-dice-numgrid');
  var btnRoll = document.getElementById('nv-dice-roll');
  var btnMan = document.getElementById('nv-dice-manual');
  var btnOk = document.getElementById('nv-dice-confirm');
  if (!face || !btnOk) return;
  if (LDR_PICK.timer) { clearInterval(LDR_PICK.timer); LDR_PICK.timer = null; }
  LDR_PICK.mode = 'dice';
  LDR_PICK.preview = null;
  LDR_PICK.rolling = true;
  ov.classList.remove('nv-dice-done');
  ov.classList.remove('nv-dice-idle');
  if (title) title.textContent = '🎲 随机决定首发队长';
  if (grid) { grid.innerHTML = ''; grid.style.display = 'none'; }
  if (btnRoll) { btnRoll.style.display = ''; btnRoll.textContent = '🎲 掷色子选队长'; }
  if (btnMan) btnMan.style.display = '';
  btnOk.style.display = 'none';
  if (sub) sub.textContent = '摇骰子中…';
  if (nameEl) nameEl.textContent = '摇骰子中…';
  if (face) face.textContent = '?';
  var target = Math.floor(Math.random() * pc);
  var ticks = 0;
  var total = 16;
  LDR_PICK.timer = setInterval(function () {
    ticks++;
    var n = 1 + Math.floor(Math.random() * pc);
    if (face) face.textContent = String(n);
    if (nameEl) nameEl.textContent = (state.playerNames[n - 1] || ('玩家' + n));
    if (ticks >= total) {
      clearInterval(LDR_PICK.timer);
      LDR_PICK.timer = null;
      if (face) face.textContent = String(target + 1);
      if (nameEl) nameEl.textContent = playerLabel(target);
      if (ov) ov.classList.add('nv-dice-done');
      LDR_PICK.preview = target;
      LDR_PICK.rolling = false;
      if (sub) sub.textContent = '可重掷，点「确认」后生效';
      if (btnRoll) { btnRoll.textContent = '🔁 重新掷色子'; btnRoll.className = 'btn'; }   // v184：重掷与取消同尺寸同层级
      btnOk.style.display = '';
    }
  }, 95);
}

/* 手动选择：在同一个框里列出 1~N 号，选中后同框定格 */
function ldrPickManual() {
  var pc = state.playerCount;
  var ov = document.getElementById('nv-dice-overlay') || ldrBuildOverlay();
  var face = document.getElementById('nv-dice-face');
  var nameEl = document.getElementById('nv-dice-name');
  var title = document.getElementById('nv-dice-title');
  var sub = document.getElementById('nv-dice-sub');
  var grid = document.getElementById('nv-dice-numgrid');
  var btnRoll = document.getElementById('nv-dice-roll');
  var btnOk = document.getElementById('nv-dice-confirm');
  if (!face || !grid) return;
  if (LDR_PICK.timer) { clearInterval(LDR_PICK.timer); LDR_PICK.timer = null; }
  LDR_PICK.mode = 'manual';
  LDR_PICK.preview = null;
  LDR_PICK.rolling = false;
  ov.classList.remove('nv-dice-done');
  ov.classList.add('nv-dice-idle');
  if (title) title.textContent = '✋ 手动选择首发队长';
  if (face) face.textContent = '?';
  if (nameEl) nameEl.textContent = '请选择 1~' + pc + ' 号';
  if (sub) sub.textContent = '选中号码后点「确认」才生效';
  if (btnRoll) { btnRoll.style.display = ''; btnRoll.textContent = '🎲 掷色子选队长'; btnRoll.className = 'btn'; }
  if (btnOk) btnOk.style.display = 'none';
  var gh = '';
  for (var i = 0; i < pc; i++) {
    gh += '<button class="ldr-num" id="ldr-num-' + i + '" onclick="ldrPickNum(' + i + ')">' + (i + 1) + '</button>';
  }
  grid.innerHTML = gh;
  grid.style.display = 'flex';
}

function ldrPickNum(i) {
  var pc = state.playerCount;
  if (i < 0 || i >= pc) return;
  var ov = document.getElementById('nv-dice-overlay');
  var face = document.getElementById('nv-dice-face');
  var nameEl = document.getElementById('nv-dice-name');
  var sub = document.getElementById('nv-dice-sub');
  var btnOk = document.getElementById('nv-dice-confirm');
  LDR_PICK.preview = i;
  LDR_PICK.mode = 'manual';
  if (ov) { ov.classList.remove('nv-dice-idle'); ov.classList.add('nv-dice-done'); }
  if (face) face.textContent = String(i + 1);
  if (nameEl) nameEl.textContent = playerLabel(i);
  if (sub) sub.textContent = '已选 ' + (i + 1) + ' 号，点「确认」后生效';
  for (var k = 0; k < pc; k++) {
    var b = document.getElementById('ldr-num-' + k);
    if (b) { if (k === i) b.classList.add('sel'); else b.classList.remove('sel'); }
  }
  if (btnOk) btnOk.style.display = '';
}

/* 确认：此时才写入 missions[currentRound].leader 并进入组队页 */
function ldrPickConfirm() {
  var idx = LDR_PICK.preview;
  if (idx === null || idx === undefined) return;
  if (LDR_PICK.timer) { clearInterval(LDR_PICK.timer); LDR_PICK.timer = null; }
  ldrRemoveOverlay();
  LDR_PICK.preview = null;
  LDR_PICK.rolling = false;
  LDR_PICK.mode = 'none';
  // v183：确认后只写入队长并停在队长页（播报卡片保留），不跳组队页
  NV_PROMPT = 'confirmed';
  selectLeader(idx);
  // v185：追加压栈「队长已确认 + 队伍为空 + 播报未决定」，使组队阶段的撤销能回到本停留界面
  try {
    state._nvDecided = false;
    saveUndo();
  } catch (e) {}
  try { toast('队长已确定：' + playerLabel(idx) + '，请选择是否进行开局播报'); } catch (e) {}
}

/* 取消：不写入任何队长，保持在选择页 */
function ldrPickCancel() {
  if (LDR_PICK.timer) { clearInterval(LDR_PICK.timer); LDR_PICK.timer = null; }
  ldrRemoveOverlay();
  LDR_PICK.preview = null;
  LDR_PICK.rolling = false;
  LDR_PICK.mode = 'none';
  renderStepPanel();
}

/* ---------- 开局序列：停在队长页，由用户掷色子/手动选队长并确认，询问是否播报（v181） ---------- */
function startNightOpeningSequence() {
  if (!state.missions || !state.missions.length) return;
  // v181：不再自动掷色子，改由用户主动选择；未确认前 missions[0].leader 保持 null
  NV_PROMPT = 'choose';
  NV_ASKED = false;
  NV_PENDING_ENTER = false;
  state._nvDecided = false;   // v183：是否已决定开局播报（播完 / 跳过 / 关闭面板后置 true）
  ldrResetPick();
  renderStepPanel();
}

/* 点「开始语音播报」：进入播报面板；队长已确认时播完（或关闭面板）才进入组队页（v183） */
function nvPromptStart() {
  if (NV_PROMPT !== 'pending' && NV_PROMPT !== 'choose' && NV_PROMPT !== 'confirmed') return;
  NV_ASKED = true;
  if (NV_PROMPT === 'pending') NV_PROMPT = 'none';
// v183：队长已确认的停留态下点了「开始语音播报」，播报结束/关闭面板后再进组队页
  NV_PENDING_ENTER = (NV_PROMPT === 'confirmed');
  // v202：确认要播报 →记下偏好并强制补下本局缺段（不 await，不影响立刻出声）
  nvPlSetPref(true);
  try { nvPreloadGameAudio({ force: true }); } catch (e) {}
  nvmEnsure();   // v179：以本次点击作为手势解锁 AudioContext，兼容移动端
  var sb = document.getElementById('nv-prompt-start');
  if (sb) sb.style.display = 'none';
  var kb = document.getElementById('nv-prompt-skip');
  if (kb) kb.style.display = 'none';
  if (NV_PROMPT !== 'confirmed') renderStepPanel();   // v183：停留态页面不变，避免卡片重建闪烁
  // v227：只进入播报面板，不再自动开口；用户在面板里调好语速/停顿后点「开始播报」
  openNightVoice(false);
}

/* 点「跳过播报」：不播放语音；队长已确认时直接进入组队页（v183） */
function nvPromptSkip() {
  if (NV_PROMPT !== 'pending' && NV_PROMPT !== 'choose' && NV_PROMPT !== 'confirmed') return;
  NV_ASKED = true;
  if (NV_PROMPT === 'pending' || NV_PROMPT === 'confirmed') NV_PROMPT = 'none';
  NV_PENDING_ENTER = false;
  state._nvDecided = true;   // v183：已决定不播报，进组队页后不再回队长页
  // v202：跳过播报→记下偏好并取消本局未完成的音频下载（省流量）
  nvPlSetPref(false);
  nvPlCancel();
  var sb = document.getElementById('nv-prompt-start');
  if (sb) sb.style.display = 'none';
  var kb = document.getElementById('nv-prompt-skip');
  if (kb) kb.style.display = 'none';
  renderStepPanel();
  try { if (typeof toast === 'function') toast('已跳过语音播报，请开始组队'); } catch (e) {}
  setTimeout(function () { renderStepPanel(); }, 30);
}

/* v183：队长已确认的停留态下，播报结束/关闭面板后统一进入组队页 */
function nvEnterTeamStageIfPending() {
  if (!NV_PENDING_ENTER) return;
  NV_PENDING_ENTER = false;
  state._nvDecided = true;   // v183：播报已结束（或关闭面板），可以进组队页
  if (NV_PROMPT === 'confirmed') NV_PROMPT = 'none';
  try { renderStepPanel(); } catch (e) {}
}

/* ==================================================================
   v213：桌面投屏模式已彻底移除，仅保留局内实时票型看板
   - 票型看板只读取已存在的公开行为数据（missions 的leader/team/votes/result）。
   ================================================================== */

var NV_BOARD_LS_KEY = 'avalon_nv_board_open';

var NV_ROLE_META = {
  '梅林':          { camp: '好人方', tip: '能看到反方（莫德雷德除外），务必藏好自己' },
  '派西维尔':      { camp: '好人方', tip: '看到梅林与莫甘娜两人，自行分辨真假' },
  '忠臣':          { camp: '好人方', tip: '没有额外信息，靠发言和投票找反方' },
  '兰斯洛特(蓝)':  { camp: '好人方', tip: '开局属好人，中途可能翻转为反方' },
  '兰斯洛特(红)':  { camp: '反方',   tip: '开局属反方，中途可能翻转为好人' },
  '莫甘娜':        { camp: '反方',   tip: '在派西维尔眼里是梅林，可冒名顶替' },
  '刺客':          { camp: '反方',   tip: '好人做完任务后，刺中梅林即可翻盘' },
  '莫德雷德':      { camp: '反方',   tip: '对梅林隐身，梅林看不到你' },
  '奥伯伦':        { camp: '反方',   tip: '与反方队友互不相认，只能独自行动' },
  '爪牙':          { camp: '反方',   tip: '没有特殊技能，配合队友破坏任务' },
  '混子':          { camp: '中立方', tip: '跟着所选阵营结算胜负' },
  '湖中女神':      { camp: '头衔',   tip: '对局中获得的额外身份，可查一人阵营' }
};

function nvSeatName(i) {
  var nm = (state.playerNames && state.playerNames[i]) ? state.playerNames[i] : ('玩家' + (i + 1));
  return (i + 1) + '·' + nm;
}
function nvSeatShort(i) {
  var nm = (state.playerNames && state.playerNames[i]) ? state.playerNames[i] : ('玩家' + (i + 1));
  return (i + 1) + '·' + nm;
}
function nvRoleMeta(role) {
  var m = NV_ROLE_META[role];
  if (m) return m;
  var evil = false;
  try { evil = (EVIL_ROLES && EVIL_ROLES.indexOf(role) !== -1); } catch (e) {}
  return { camp: evil ? '反方' : '好人方', tip: '按本局阵营规则行动' };
}
function nvCampClass(camp) {
  if (camp === '反方') return 'evil';
  if (camp === '中立方') return 'neutral';
  if (camp === '头衔') return 'title';
  return 'good';
}

/* ==================== v256：组队 / 投票座位可视化（历史任务回顾 + 游戏过程共用） ====================
   参考样式：队长 → 队伍（座位号）、投票按颜色（蓝=同意 / 红=反对）、剑挂在队伍行、
   任务结果用蓝牌=成功 / 红牌=失败。仅展示层，不改任何数据结构与统计口径。 */
function svSeatHTML(num, cls, tip) {
  var t = tip ? ' title="' + escAttr(tip) + '"' : '';
  return '<span class="sv-seat ' + (cls || '') + '"' + t + '>' + num + '</span>';
}
// o: { text 显示文案（缺省「剑N」）、tip 悬浮说明、soft 未发车低强调 }
function svSwordHTML(o) {
  o = o || {};
  var txt = o.text || ('剑' + (o.num || ''));
  return '<span class="sv-sword' + (o.soft ? ' sv-soft' : '') + '"'
    + (o.tip ? ' title="' + escAttr(o.tip) + '"' : '') + '>' + escAttr(txt) + '</span>';
}

/* v293：王者之剑「用剑」图形行——圆形剑徽 + 持剑者圈号 → 目标座位圈号，纯图形不带文字，
   挂在任务牌组（红/绿牌）上一行。只在该轮确实用了剑（used === true）时输出，取不到座位号返回 ''。 */
var SV_SWORD_ICO = 'data:image/png;base64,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';
function svSwordUseRowHTML(m, round, rec) {
  if (!m) return '';
  if (round === undefined || round === false) round = null;
  var ex = (typeof excalRecForRound === 'function') ? excalRecForRound(m, round, rec || null) : null;
  if (!ex || ex.used !== true) return '';
  var hIdx = (typeof excalSeatOf === 'function') ? excalSeatOf(ex.holder) : null;
  if (hIdx === null || hIdx < 0) hIdx = (typeof excalSeatOf === 'function') ? excalSeatOf(ex.holderName) : null;
  var tIdx = (typeof excalSeatOf === 'function') ? excalSeatOf(ex.target) : null;
  if (tIdx === null || tIdx < 0) tIdx = (typeof excalSeatOf === 'function') ? excalSeatOf(ex.targetName) : null;
  if (hIdx === null || hIdx < 0 || tIdx === null || tIdx < 0) return '';
  var hn = hIdx + 1, tn = tIdx + 1;
  var tip = '王者之剑：' + hn + '号 → ' + tn + '号';
  return '<div class="sv-row sv-sword-row" aria-label="' + escAttr(tip) + '">'
    + '<span class="sv-sword-ico" title="' + escAttr(tip) + '">'
    + '<img src="' + SV_SWORD_ICO + '" alt=""></span>'
    + svSeatHTML(hn, '', hn + '号 · 持剑者')
    + '<span class="sv-arrow">&#8594;</span>'
    + svSeatHTML(tn, '', tn + '号 · 用剑目标')
    + '</div>';
}
// o: { turn 第N次、leaderNum、leaderTip、teamNums[]、teamTips{}、sword{text,tip,soft}、fate 'pass'|'fail' }
function svTeamRowHTML(o) {
  o = o || {};
  var h = '';
  if (o.turn) h += '<span class="sv-turn">' + escAttr(o.turn) + '</span>';
  if (o.leaderNum) {
    h += svSeatHTML(o.leaderNum, 'sv-leader', o.leaderTip || ('队长 ' + o.leaderNum + '号'));
    h += '<span class="sv-arrow">&#8594;</span>';
  }
  var team = o.teamNums || [];
  for (var i = 0; i < team.length; i++) {
    h += svSeatHTML(team[i], '', (o.teamTips && o.teamTips[team[i]]) || (team[i] + '号'));
  }
  if (o.sword && o.sword.text) h += svSwordHTML(o.sword);
  if (o.fate) {
    h += '<span class="sv-fate ' + (o.fate === 'pass' ? 'sv-fate-ok' : 'sv-fate-no') + '">'
      + (o.fate === 'pass' ? '发车' : '否决') + '</span>';
  }
  return '<div class="sv-row sv-team">' + h + '</div>';
}
// o: { pc 座位数、votes{'1':'approve'|'reject'|未投}、tips{} }
function svVoteRowHTML(o) {
  o = o || {};
  var pc = parseInt(o.pc, 10) || 0;
  if (pc <= 0) return '';
  var h = '';
  for (var i = 1; i <= pc; i++) {
    var v = o.votes ? o.votes[i] : null;
    var cls = (v === 'approve') ? 'sv-v-ok' : ((v === 'reject') ? 'sv-v-no' : 'sv-v-none');
    var tip = ((o.tips && o.tips[i]) || (i + '号'))
      + (v === 'approve' ? ' · 同意' : (v === 'reject' ? ' · 反对' : ' · 未投'));
    h += svSeatHTML(i, cls, tip);
  }
  return '<div class="sv-row sv-votes">' + h + '</div>';
}
// 单张任务牌：蓝=成功 / 红=失败 / 虚线空牌=未结算
function svTileOneHTML(result, label) {
  var cls = (result === 'success') ? 'sv-tile-ok' : ((result === 'fail') ? 'sv-tile-bad' : 'sv-tile-empty');
  var tip = label || (result === 'success' ? '任务成功' : (result === 'fail' ? '任务失败' : '未结算'));
  return '<span class="sv-tile ' + cls + '" title="' + escAttr(tip) + '" aria-label="' + escAttr(tip) + '"></span>';
}
// list: ['success'|'fail'|null...] → 蓝牌=成功 / 红牌=失败 / 虚线空牌=未结算
function svTilesHTML(list) {
  list = list || [];
  var h = '';
  for (var i = 0; i < list.length; i++) {
    var r = list[i];
    var cls = (r === 'success') ? 'sv-tile-ok' : ((r === 'fail') ? 'sv-tile-bad' : 'sv-tile-empty');
    var label = '第' + (i + 1) + '轮 · ' + (r === 'success' ? '任务成功' : (r === 'fail' ? '任务失败' : '未结算'));
    h += '<span class="sv-tile ' + cls + '" title="' + escAttr(label) + '" aria-label="' + escAttr(label) + '"></span>';
  }
  return h ? '<span class="sv-tiles">' + h + '</span>' : '';
}
/* v258：从「索引 / 纯数字 / 'N号 名字'」三种形态统一取座位号；idx=true 时把纯数字当玩家索引 +1 */
function svSeatNumOf(v, idx) {
  if (v === null || v === undefined) return null;
  if (typeof v === 'number') return idx ? (v + 1) : v;
  var str = String(v).trim();
  var mSeat = /^(\d+)\s*号/.exec(str);
  if (mSeat) return parseInt(mSeat[1], 10);
  var mPure = /^(\d+)$/.exec(str);
  if (mPure) return idx ? (parseInt(mPure[1], 10) + 1) : parseInt(mPure[1], 10);
  return null;
}
/* v259：座位号 → 实心圈号（1→❶ … 10→❿），>10 或非法回落「N号」，用于刺杀/用剑短句 */
function seatCrownNum(n) {
  var v = parseInt(n, 10);
  if (!v || v < 1) return '';
  if (v <= 10) return '❶❷❸❹❺❻❼❽❾❿'.charAt(v - 1);
  return v + '号';
}
/* v275：从记录的 identities 里取梅林的座位号（1 起）；没录到梅林返回 null。
   - 身份元素兼容 {index, name, role} 与纯字符串；
   - 座位号优先用录入的 index + 1，缺失时按数组顺序 + 1（identities 本身按座位排列）；
   - 别名「蓝兰斯洛特 / 蓝兰斯」等不影响，只认 role 严格等于「梅林」。 */
function merlinSeatNumOf(rec) {
  if (!rec || !rec.identities || !rec.identities.length) return null;
  for (var i = 0; i < rec.identities.length; i++) {
    var it = rec.identities[i];
    if (!it) continue;
    var role = (typeof it === 'string') ? it : (it.role || '');
    if (String(role).trim() !== '梅林') continue;
    if (it && typeof it === 'object' && it.index !== null && it.index !== undefined) {
      var n = parseInt(it.index, 10);
      if (!isNaN(n)) return n + 1;
    }
    return i + 1;
  }
  return null;
}
/* v289：未结算轮（组队/投票进行中）的牌组——不再留空，按已组队人数出「待定」实心牌，
   避免游戏过程截图里当轮整排空白（看起来像「卡牌没显示颜色」）。 */
function svPendingTilesHTML(m, teamRef, opts) {
  opts = opts || {};
  var nums = [];
  if (Object.prototype.toString.call(teamRef) === '[object Array]') {
    for (var pi = 0; pi < teamRef.length; pi++) {
      var pv = svSeatNumOf(teamRef[pi], opts.idx);
      if (pv === null) continue;
      nums.push(pv);
    }
  } else {
    var _pn = parseInt(teamRef, 10) || 0;
    for (var pk = 1; pk <= _pn; pk++) nums.push(pk);
  }
  if (!nums.length) return '';
  var h = '';
  for (var pj = 0; pj < nums.length; pj++) {
    if (opts.noSeat) {
      h += '<span class="sv-tile sv-tile-pending" aria-hidden="true"></span>';
    } else {
      h += '<span class="sv-tile sv-tile-pending" title="' + escAttr(nums[pj] + '号 · 待投票') + '" aria-label="' + escAttr(nums[pj] + '号 · 待投票') + '">' + nums[pj] + '</span>';
    }
  }
  return '<div class="sv-row sv-tiles-row sv-tiles-pending">' + h + '</div>';
}
/* v257：单轮任务牌组（放在该轮最后一次组队行下方）
   - 牌数 = 该轮出任务人数，牌面数字 = 队员座位号
   - 红牌 = 失败票所在座位（有 failVoters 归属按归属；无归属按失败票数取前面 N 位）
   - 其余为绿牌（成功票）
   teamRef：队员座位号数组；也兼容直接传人数（按 1..N 生成）
   opts.idx=true 表示传入的是玩家索引（0 起），内部 +1 转座位号 */
function svMissionTilesHTML(m, teamRef, opts) {
  if (!m) return '';
  if (!m.result) return svPendingTilesHTML(m, teamRef, opts);   // v289：未结算轮出「待定」牌组
  opts = opts || {};
  var nums = [];
  if (Object.prototype.toString.call(teamRef) === '[object Array]') {
    for (var ti = 0; ti < teamRef.length; ti++) {
      var tv = svSeatNumOf(teamRef[ti], opts.idx);
      if (tv === null) continue;
      nums.push(tv);
    }
  } else {
    var _tn = parseInt(teamRef, 10) || 0;
    for (var tk = 1; tk <= _tn; tk++) nums.push(tk);
  }
  if (!nums.length) {
    var _sz0 = parseInt(m.size, 10) || 0;
    for (var tz = 1; tz <= _sz0; tz++) nums.push(tz);
  }
  var size = nums.length;
  if (size <= 0) return '';
  var fails;
  if (missionFinalSuccess(m)) {
    /* 成功轮：失败票 cancelled 掉的不致失败，属「可展示但非红」——这里只按 failCount/shieldedFails 兜底
       v269：王者之剑「改成成功票」的那张不再按失败牌展示（用了剑改票＝本轮没有失败票） */
    /* v271：成功轮失败牌数直接取「用剑之后」的净失败票 */
    fails = missionEffectiveFailCount(m);
  } else {
    fails = missionEffectiveFailCount(m);
    if (isNaN(fails) || fails <= 0) {
      /* v257：未记录票数时用「失败票归属人数」兜底，再兜底 1 张 */
      var _fvl = (typeof failVotersArray === 'function') ? failVotersArray(m).length : 0;
      fails = _fvl > 0 ? _fvl : 1;
    }
  }
  if (fails > size) fails = size;
  // 成功轮不可能全是失败票：至少保留 1 张成功牌
  if (missionFinalSuccess(m) && fails >= size) fails = size - 1;
  if (fails < 0) fails = 0;
  /* v258：失败票归属座位号（failVotersArray 返回「N号 名字」） */
  var failSeat = {};
  var fvArr = (typeof failVotersArray === 'function') ? failVotersArray(m) : [];
  for (var fi = 0; fi < fvArr.length; fi++) {
    var fm = /^(\d+)/.exec(String(fvArr[fi]));
    if (fm) failSeat[parseInt(fm[1], 10)] = true;
  }
  /* v273：红牌只按失败票出票人（failVoters）落座位——这就是结算录入的最终事实。
     不再把剑目标座位从失败牌集合里剔除（那等于假设「剑目标一定被改成成功票」）。
     唯一例外：v269~v272 的旧记录在结算时确实已把目标那张失败票扣掉并写入 exCanceled，
     那是当时真实发生过的动作、不是推断，因此对旧记录按当时的归因兼容剔除。 */
  var _legacyFlip = (typeof exFlipInfo === 'function') ? exFlipInfo(m, opts.excalRound, opts.rec || null) : null;
  if (_legacyFlip && _legacyFlip.canceled > 0 && _legacyFlip.target !== null && _legacyFlip.target !== undefined && _legacyFlip.target >= 0) {
    var _legacyTgtNum = _legacyFlip.target + 1;
    if (failSeat[_legacyTgtNum]) delete failSeat[_legacyTgtNum];
  }
  /* v274：剑把失败票翻成成功票的那一张，红牌不再落在剑目标座位上（否则 fc>1 时会把红牌错分给他）。 */
  var _swordOk = false;
  var _swordTgtNum = null;
  var _exRec = (typeof excalRecForRound === 'function') ? excalRecForRound(m, (m.round !== undefined ? m.round : null), opts.rec || null) : null;
  if (_exRec && _exRec.used === true && typeof excalFlipDir === 'function') {
    var _exT = (typeof excalSeatOf === 'function') ? excalSeatOf(_exRec.target) : null;
    if (_exT === null || _exT < 0) _exT = (typeof excalSeatOf === 'function') ? excalSeatOf(_exRec.targetName) : null;
    if (_exT !== null && _exT >= 0 && excalFlipDir(m, _exT) === 'fail2ok') {
      _swordOk = true;
      _swordTgtNum = _exT + 1;
      if (failSeat[_swordTgtNum]) delete failSeat[_swordTgtNum];
    }
  }
  var redSeats = {};
  var redN = 0;
  for (var ri = 0; ri < size && redN < fails; ri++) {
    if (failSeat[nums[ri]]) { redSeats[nums[ri]] = true; redN++; }
  }
  if (!redN) {
    /* 兜底：没有失败票归属记录时按队伍顺序红 */
    for (var rj = 0; rj < size && redN < fails; rj++) {
      redSeats[nums[rj]] = true; redN++;
    }
  }
  var h = '';
  /* v277：opts.noSeat（游戏进行中截图）——牌组不标座位号，也不把红牌落到具体座位：
     那时候根本不知道是谁打的成功、谁打的失败，只有「几张失败票」是已知信息。 */
  var _noSeat = !!opts.noSeat;
  /* v286：游戏过程截图（进行中）票型改为色卡——全票通过＝整组绿卡；有失败票＝N 张红卡 + 其余绿卡；
     不再输出「本轮 N 张失败票 / 全票通过」文字。进行中不知道票的归属，牌内一律不写座位号。 */
  var _allApprove = !(fails > 0);
  for (var i = 0; i < size; i++) {
    var num = nums[i];
    var isBad = !!redSeats[num];
    if (_noSeat) {
      var _fillCls = (_allApprove || i >= fails) ? 'sv-tile-ok' : 'sv-tile-bad';
      h += '<span class="sv-tile ' + _fillCls + '" aria-hidden="true"></span>';
      continue;
    }
    var tip = num + '号 · ' + (isBad ? '失败票' : '成功票');
    h += '<span class="sv-tile ' + (isBad ? 'sv-tile-bad' : 'sv-tile-ok') + '" title="' + escAttr(tip) + '" aria-label="' + escAttr(tip) + '">' + num + '</span>';
  }
  /* v272：用剑说明统一放进牌组后的括号里（opts.excalRound 为本轮轮次索引，opts.rec 为历史记录） */
  var _excalTail = '';
  if (opts.excalRound !== null && opts.excalRound !== undefined && opts.excalRound !== false) {
    if (_noSeat) {
      /* v277：进行中截图只保留「已用剑改票」这类当时已知的说明；「剑：未使用」属事后口径，组队阶段不出现 */
      var _liveExT = excalNoteText(m, opts.excalRound, opts.rec || null);
      _excalTail = _liveExT ? ('<span class="sv-tiles-excal">（' + escAttr(_liveExT) + '）</span>') : '';
    } else {
      _excalTail = excalNoteHTML(m, opts.excalRound, opts.rec || null);
    }
  }
  /* v293：真正用了剑的轮次——牌组上一行出「圆形剑徽 + 持剑者圈号 → 目标座位圈号」图形行，
     原来牌组后的括号说明（剑对N号：…）不再重复；未用剑 / 无剑轮的括号说明保持不变。 */
  var _swordUseRow = '';
  if (opts.excalRound !== null && opts.excalRound !== undefined && opts.excalRound !== false) {
    _swordUseRow = svSwordUseRowHTML(m, opts.excalRound, opts.rec || null);
    if (_swordUseRow) _excalTail = '';
  }
  /* v286：进行中截图的票数改为色卡表达（见上），此处不再追加文字票数说明 */
  return _swordUseRow + '<div class="sv-row sv-tiles-row' + (missionFinalSuccess(m) ? ' sv-tiles-ok' : ' sv-tiles-bad') + '">' + h + _excalTail + '</div>';
}

/* ==================== v229：投票名单统一展示（先赞成、后反对） ==================== */
// 仅展示层格式化：不改变 votes 数据结构、不参与统计口径计算。
// kind: approve | reject | pending；names 元素顺序完全沿用调用方传入顺序。
// opt: { raw:true 表示 names 元素已是 HTML 片段；sep 纯文本连接符；empty 空态文案（'' 表示不输出空态） }
function voteSeqRow(kind, tag, names, itemClass, opt) {
  opt = opt || {};
  var sep = (opt.sep !== undefined) ? opt.sep : '、';
  var empty = (opt.empty !== undefined) ? opt.empty : '无';
  var list = names || [];
  var body = '';
  if (list.length) {
    if (opt.raw) body = list.join(sep);
    else if (itemClass) body = list.map(function(n) { return '<span class="' + itemClass + '">' + n + '</span>'; }).join('');
    else body = list.join(sep);
  } else if (empty !== '') {
    body = '<span class="vote-seq-empty">' + empty + '</span>';
  }
  return '<div class="vote-seq-row ' + kind + '"><span class="vote-seq-tag">' + tag + '</span><span class="vote-seq-names">' + body + '</span></div>';
}

/* ---------------- 票型看板公共工具 ---------------- */

function nvLeaderIdx(m) {
  if (!m || m.leader === null || m.leader === undefined) return -1;
  var n = parseInt(m.leader, 10);
  if (isNaN(n)) return -1;
  if (n < 0 || n >= state.playerCount) n = (n - 1 + state.playerCount) % state.playerCount;
  return n;
}

function nvVoteSummary(votes) {
  var a = 0, r = 0, i, v;
  for (i = 0; i < state.playerCount; i++) {
    v = (votes && votes[i] !== undefined) ? votes[i] : (votes ? votes[String(i)] : undefined);
    if (v === 'approve') a++; else if (v === 'reject') r++;
  }
  var pending = (a + r) < state.playerCount;   /* 还有人没投：不能判通过 */
  return { approves: a, rejects: r, pending: pending, passed: !pending && a > r };
}

function nvRoundAttempts(m) {
  var out = [], i, k;
  var la = (m && m.launchAttempts) ? m.launchAttempts : [];
  for (i = 0; i < la.length; i++) {
    out.push({ leader: la[i].leader, team: (la[i].team || []).slice(), votes: la[i].votes || {}, pending: false });
  }
  var hasCur = !!(m && m.votes && Object.keys(m.votes || {}).length > 0);
  if (hasCur) {
    var dup = false;
    if (out.length) {
      var last = out[out.length - 1].votes, same = true;
      for (k = 0; k < state.playerCount; k++) {
        var a = (last[k] !== undefined) ? last[k] : last[String(k)];
        var b = (m.votes[k] !== undefined) ? m.votes[k] : m.votes[String(k)];
        if (a !== b) { same = false; break; }
      }
      dup = same;
    }
    if (!dup) out.push({ leader: m.leader, team: (m.team || []).slice(), votes: m.votes, pending: true });
  }
  return out;
}

/* ---------------- 功能C：局内实时票型看板---------------- */

function nvBoardOpenState() {
  try { return localStorage.getItem(NV_BOARD_LS_KEY) === '1'; } catch (e) { return false; }
}
function nvToggleBoard() {
  var next = !nvBoardOpenState();
  try { localStorage.setItem(NV_BOARD_LS_KEY, next ? '1' : '0'); } catch (e) {}
  nvRenderVoteBoard();
}

function nvRenderVoteBoard() {
  var el = document.getElementById('nv-vote-board');
  if (!el) return;
  if (!state.missions || !state.missions.length) { el.style.display = 'none'; el.innerHTML = ''; return; }
  el.style.display = 'block';

  var open = nvBoardOpenState();
  var pc = state.playerCount;
  var rounds = [], i;

  for (i = 0; i < state.missions.length; i++) {
    var m = state.missions[i];
    if (!m) continue;
    var ats = nvRoundAttempts(m);
    var hasResult = !!m.result;
    if (!ats.length && !hasResult && i !== state.currentRound) continue;
    rounds.push({ idx: i, m: m, ats: ats });
  }

  var h = '';
  h += '<div class="nv-vb-head' + (open ? ' open' : '') + '" onclick="nvToggleBoard()">';
  h += '<span class="nv-vb-title">票型看板</span>';
  h += '<span class="nv-vb-count">已记录' + rounds.length + ' 轮</span>';
  h += '<span class="nv-vb-arrow">' + (open ? '收起' : '展开') + '</span>';
  h += '</div>';

  if (open) {
    h += '<div class="nv-vb-body">';
    if (!rounds.length) {
      h += '<div class="nv-vb-empty">本局还没有投票记录</div>';
    }
    for (i = 0; i < rounds.length; i++) {
      var r = rounds[i], mm = r.m;
      var resCls = missionFinalSuccess(mm) ? 'ok' : (mm.result ? 'bad' : 'run');
      var resTxt = missionFinalSuccess(mm) ? '任务成功' : (mm.result ? '任务失败' : '进行中');
      h += '<div class="nv-vb-round">';
      h += '<div class="nv-vb-round-h"><span class="nv-vb-round-idx">第' + (r.idx + 1) + ' 轮</span>'
        + '<span class="nv-vb-round-size">需 ' + (mm.size || '?') + ' 人</span>'
        + '<span class="nv-vb-badge ' + resCls + '">' + resTxt + '</span></div>';

      if (!r.ats.length) {
        h += '<div class="nv-vb-line nv-vb-dim">暂无组队投票记录</div>';
      }
      for (var k = 0; k < r.ats.length; k++) {
        var a = r.ats[k];
        var s = nvVoteSummary(a.votes);
        var passed = s.passed;
        var voting = a.pending || s.pending;
        var li2 = (a.leader === null || a.leader === undefined) ? -1 : parseInt(a.leader, 10);
        if (li2 !== null && (li2 < 0 || li2 >= pc)) li2 = (li2 - 1 + pc) % pc;
        var teamTxt = (a.team && a.team.length) ? a.team.map(nvSeatShort).join(' · ') : '未组队';
        h += '<div class="nv-vb-att' + ((passed && !voting) ? ' att-passed' : '') + '">';
        h += '<div class="nv-vb-line"><b>组队 ' + (k + 1) + '</b>　队长 ' + (li2 >= 0 ? escAttr(nvSeatName(li2)) : '未知') + '</div>';
        h += '<div class="nv-vb-line nv-vb-team">队伍：' + escAttr(teamTxt) + '</div>';
        h += '<div class="nv-vb-line">投票 ' + (voting ? '<span class="nv-vb-dim">（投票中 ' + (s.approves + s.rejects) + '/' + pc + '）</span>' : '')
          + '赞成 <b class="nv-vb-a">' + s.approves + '</b> / 反对 <b class="nv-vb-r">' + s.rejects + '</b>'
          + '，' + (voting ? '<span class="nv-vb-dim">待定</span>' : (passed ? '<span class="nv-vb-ok">通过</span>' : '<span class="nv-vb-no">否决</span>')) + '</div>';
        var apList = [], rjList = [], pdList = [];
        for (var p = 0; p < pc; p++) {
          var vv = (a.votes[p] !== undefined) ? a.votes[p] : a.votes[String(p)];
          if (vv === 'approve') apList.push(escAttr(nvSeatShort(p)) + ' \u2713');
          else if (vv === 'reject') rjList.push(escAttr(nvSeatShort(p)) + ' \u2717');
          else pdList.push(escAttr(nvSeatShort(p)) + ' ?');
        }
        // v229：先赞成、后反对，未投单独一行
        h += '<div class="vote-seq">';
        h += voteSeqRow('approve', '赞成(' + s.approves + '人)', apList, 'nv-vb-vote y');
        h += voteSeqRow('reject', '反对(' + s.rejects + '人)', rjList, 'nv-vb-vote n');
        if (pdList.length) h += voteSeqRow('pending', '未投(' + pdList.length + '人)', pdList, 'nv-vb-vote u');
        h += '</div>';
        h += '</div>';
      }

      if (mm.result) {
        /* v271：结果行只按「用剑之后」的净结果展示，剑的过程不进结果行 */
        var _vbFin = missionFinalSuccess(mm);
        var _vbNet = missionEffectiveFailCount(mm);
        var extra = (!_vbFin && _vbNet > 0) ? ('，' + _vbNet + ' 张失败票') : '';
        h += '<div class="nv-vb-line nv-vb-result ' + (_vbFin ? 'ok' : 'bad') + '">任务' +
          (_vbFin ? '成功' : '失败') + extra + '</div>';
        if (mm.failVoters && mm.failVoters.length) {
          h += '<div class="nv-vb-line nv-vb-dim">失败票：' + escAttr(mm.failVoters.join('、')) + '</div>';
        }
      }
      h += '</div>';
    }
    h += '</div>';
  }

  el.innerHTML = h;
}

/* ==================== v203：全员胜率清单导出（好人/反方分开） ==================== */
function rvCollectWinRates() {
  var history = loadNormalizedHistory();
  var agg = {};
  if (!history || !history.length) return null;
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    if (!rec || !rec.identities) continue;
    for (var j = 0; j < rec.identities.length; j++) {
      var id = rec.identities[j];
      var nm = (id.name || '').trim();
      if (!nm) continue;
      var fl = rec.lancelotFlips ? !!rec.lancelotFlips[id.index] : false;
      var rname = id.role;
      if (rname === '红兰斯洛特') rname = '兰斯洛特(红)';
      else if (rname === '蓝兰斯洛特') rname = '兰斯洛特(蓝)';
      var fac = getFinalFaction(rname, fl);
      if (rname === '混子') fac = resolveHuntFaction(rec, rec.huntFollow);
      var win = (rec.winner === fac) ? 1 : 0;
      if (!agg[nm]) {
        agg[nm] = { name: nm, total: 0, win: 0, good: 0, goodWin: 0, evil: 0, evilWin: 0, neutral: 0, neutralWin: 0, roles: {} };
      }
      var c = agg[nm];
      c.total++;
      c.win += win;
      if (fac === 'good') { c.good++; c.goodWin += win; }
      else if (fac === 'evil') { c.evil++; c.evilWin += win; }
      else { c.neutral++; c.neutralWin += win; }
      var rk = rname + '|' + fac;
      if (!c.roles[rk]) c.roles[rk] = { role: rname, fac: fac, total: 0, win: 0 };
      c.roles[rk].total++;
      c.roles[rk].win += win;
    }
  }
  var rows = [];
  for (var k in agg) {
    if (Object.prototype.hasOwnProperty.call(agg, k)) rows.push(agg[k]);
  }
  rows.sort(function(a, b) {
    var ra = a.total ? a.win / a.total : 0;
    var rb = b.total ? b.win / b.total : 0;
    if (rb !== ra) return rb - ra;
    return b.total - a.total;
  });
  return rows;
}

function exportWinRateList() {
  var rows = rvCollectWinRates();
  if (!rows || !rows.length) { toast('暂无对局记录', 'warn'); return; }
  function pct(a, b) { return b > 0 ? Math.round(a / b * 100) + '%' : '-'; }
  var csv = '\ufeff';
  csv += '玩家,总场次,胜,负,总胜率,好人场次,好人胜,好人负,好人胜率,反方场次,反方胜,反方负,反方胜率,中立场次,中立胜\n';
  var totalGames = 0, totalWin = 0;
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    totalGames += r.total;
    totalWin += r.win;
    csv += [
      '"' + r.name.replace(/"/g, '""') + '"',
      r.total, r.win, r.total - r.win, pct(r.win, r.total),
      r.good, r.goodWin, r.good - r.goodWin, pct(r.goodWin, r.good),
      r.evil, r.evilWin, r.evil - r.evilWin, pct(r.evilWin, r.evil),
      r.neutral, r.neutralWin
    ].join(',') + '\n';
  }
  csv += '\n角色明细\n玩家,身份,阵营,场次,胜,负,胜率\n';
  for (var i2 = 0; i2 < rows.length; i2++) {
    var r2 = rows[i2];
    var keys = Object.keys(r2.roles).sort(function(x, y) { return r2.roles[y].total - r2.roles[x].total; });
    for (var m = 0; m < keys.length; m++) {
      var d = r2.roles[keys[m]];
      csv += [
        '"' + r2.name.replace(/"/g, '""') + '"',
        d.role,
        d.fac === 'good' ? '好人' : d.fac === 'evil' ? '反方' : '中立',
        d.total, d.win, d.total - d.win, pct(d.win, d.total)
      ].join(',') + '\n';
    }
  }
  var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'avalon-winrate-' + _bjDate() + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  try { if (URL && URL.revokeObjectURL) URL.revokeObjectURL(url); } catch (e) { /* 部分环境无该方法 */ }
  toast('胜率清单已导出（' + rows.length + ' 名玩家 / ' + aggGameCount(rows) + ' 人次）');
}

function aggGameCount(rows) {
  var n = 0;
  for (var i = 0; i < rows.length; i++) n += rows[i].total;
  return n;
}

/* ==================== v205：全量导出（逐局 / 逐轮 / 逐身份 CSV + 分析型 JSON） ==================== */
function _csvCell(v) {
  var s = (v === null || v === undefined) ? '' : String(v);
  if (s.indexOf('"') !== -1 || s.indexOf(',') !== -1 || s.indexOf('\n') !== -1 || s.indexOf('\r') !== -1) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function _csvRow(arr) {
  var out = [];
  for (var i = 0; i < arr.length; i++) out.push(_csvCell(arr[i]));
  return out.join(',') + '\r\n';
}

function _downloadText(text, filename, mime) {
  var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  try { if (URL && URL.revokeObjectURL) setTimeout(function() { URL.revokeObjectURL(url); }, 1500); } catch (e) { /* ignore */ }
}

// 记录内的索引字段 → 玩家名（历史记录用 identities 反查）
function recNameByIdx(rec, idx) {
  if (idx === null || idx === undefined || idx === '') return '';
  if (!rec || !rec.identities) return String(idx);
  for (var i = 0; i < rec.identities.length; i++) {
    if (rec.identities[i] && rec.identities[i].index === idx) return rec.identities[i].name || ('玩家' + (idx + 1));
  }
  return (idx + 1) + '号';
}

function recMissionsBrief(rec) {
  if (!rec || !rec.missions || !rec.missions.length) return '';
  var arr = [];
  for (var i = 0; i < rec.missions.length; i++) {
    var m = rec.missions[i];
    if (!m || !m.result) continue;
    arr.push(missionFinalSuccess(m, rec) ? '成' : '败');
  }
  return arr.join('-');
}

function recFailTicketSum(rec) {
  var n = 0;
  if (!rec || !rec.missions) return 0;
  for (var i = 0; i < rec.missions.length; i++) {
    var m = rec.missions[i];
    if (!m || missionFinalSuccess(m, rec)) continue;
    n += missionEffectiveFailCount(m, rec);   // v271：失败票按用剑后的净数
  }
  return n;
}

// 逐局 + 逐轮 + 逐身份 CSV
function exportAllGamesCSV() {
  var history = loadNormalizedHistory();
  if (!history || !history.length) { toast('暂无对局记录', 'warn'); return; }
  var csv = '\ufeff';
  csv += '序号,日期,开始时间,结束时间,人数,胜方,轮次结果,成功轮数,失败轮数,失败票总数,刺杀目标,刺杀结果,兰斯洛特翻转,湖中女神次数,王者之剑次数,身份已录入,强制结束\r\n';
  var i, j;
  for (i = 0; i < history.length; i++) {
    var rec = history[i] || {};
    var succ = 0, fail = 0;
    if (rec.missions) {
      for (j = 0; j < rec.missions.length; j++) {
        var m0 = rec.missions[j];
        if (!m0 || !m0.result) continue;
        if (missionFinalSuccess(m0, rec)) succ++; else fail++;
      }
    }
    csv += _csvRow([
      i + 1,
      rec.date || '',
      rec.startTime || '',
      rec.endTime || '',
      rec.playerCount || '',
      rec.winner === 'good' ? '好人方' : (rec.winner === 'evil' ? '反方' : '未判定'),
      recMissionsBrief(rec),
      succ, fail,
      recFailTicketSum(rec),
      rec.assassinTarget !== null && rec.assassinTarget !== undefined && rec.assassinTarget !== '' ? recNameByIdx(rec, rec.assassinTarget) : '未进入刺杀',
      rec.assassinTarget !== null && rec.assassinTarget !== undefined && rec.assassinTarget !== '' ? (rec.assassinSuccess ? '成功' : '失败') : '',
      rec.lancelotFlips ? Object.keys(rec.lancelotFlips).length : 0,
      rec.ladyCheckHistory ? rec.ladyCheckHistory.length : 0,
      rec.excaliburHistory ? rec.excaliburHistory.length : 0,
      (rec.identities && rec.identities.length) ? '是' : '否',
      rec.forceEnded ? '是' : '否'
    ]);
  }
  csv += '\r\n逐轮明细\r\n序号,日期,轮次,队长,队伍人数,队伍,结果,失败票,失败票归属,提案次数\r\n';
  for (i = 0; i < history.length; i++) {
    var rc = history[i] || {};
    if (!rc.missions) continue;
    for (j = 0; j < rc.missions.length; j++) {
      var mm = rc.missions[j];
      if (!mm || !mm.result) continue;
      var teamArr = [];
      if (mm.team) {
        for (var t = 0; t < mm.team.length; t++) {
          if (mm.team[t] === null || mm.team[t] === undefined || mm.team[t] < 0) continue;
          teamArr.push(recNameByIdx(rc, mm.team[t]));
        }
      }
      var voterArr = [];
      if (mm.failVoters) {
        for (var fvI = 0; fvI < mm.failVoters.length; fvI++) voterArr.push(recNameByIdx(rc, mm.failVoters[fvI]));
      }
      var ft = failTicketText(mm);
      csv += _csvRow([
        i + 1,
        rc.date || '',
        j + 1,
        recNameByIdx(rc, mm.leader),
        mm.team ? mm.team.length : '',
        teamArr.join('、'),
        missionFinalSuccess(mm, rc) ? '成功' : '失败',
        missionFinalSuccess(mm, rc) ? '' : ('×' + missionEffectiveFailCount(mm, rc)),
        voterArr.join('、'),
        mm.launchAttempts ? mm.launchAttempts.length : ''
      ]);
    }
  }
  csv += '\r\n逐身份明细\r\n序号,日期,玩家,身份,最终阵营,结果\r\n';
  for (i = 0; i < history.length; i++) {
    var ri = history[i] || {};
    if (!ri.identities) continue;
    for (j = 0; j < ri.identities.length; j++) {
      var pid = ri.identities[j];
      if (!pid || !pid.role) continue;
      var flipped = ri.lancelotFlips ? !!ri.lancelotFlips[pid.index] : false;
      var fac = getFinalFaction(pid.role, flipped);
      if (pid.role === '混子') fac = resolveHuntFaction(ri, ri.huntFollow);
      var res;
      if (!ri.winner) res = '未判定';
      else if (fac === 'neutral') res = '中立不计';
      else res = (ri.winner === fac) ? '胜' : '负';
      csv += _csvRow([
        i + 1,
        ri.date || '',
        pid.name || '',
        pid.role,
        fac === 'good' ? '好人' : (fac === 'evil' ? '反方' : '中立'),
        res
      ]);
    }
  }
  _downloadText(csv, 'avalon-all-games-' + _bjDate() + '.csv', 'text/csv;charset=utf-8');
  toast('已导出 ' + history.length + ' 局全量数据（逐局 / 逐轮 / 逐身份）');
}

// 分析型 JSON：局 + 玩家聚合 + 角色聚合
function exportAllGamesJSON() {
  var history = loadNormalizedHistory();
  if (!history || !history.length) { toast('暂无对局记录', 'warn'); return; }
  var games = [];
  var players = {};
  var roles = {};
  var i, j;
  for (i = 0; i < history.length; i++) {
    var rec = history[i] || {};
    var missions = [];
    if (rec.missions) {
      for (j = 0; j < rec.missions.length; j++) {
        var m = rec.missions[j];
        if (!m || !m.result) continue;
        var teamNames = [];
        if (m.team) {
          for (var t = 0; t < m.team.length; t++) {
            if (m.team[t] === null || m.team[t] === undefined || m.team[t] < 0) continue;
            teamNames.push(recNameByIdx(rec, m.team[t]));
          }
        }
        var voterNames = [];
        if (m.failVoters) {
          for (var v = 0; v < m.failVoters.length; v++) voterNames.push(recNameByIdx(rec, m.failVoters[v]));
        }
        missions.push({
          round: j + 1,
          leader: recNameByIdx(rec, m.leader),
          team: teamNames,
          result: m.result,
          failCount: (m.failCount === null || m.failCount === undefined) ? null : m.failCount,
          failVoters: voterNames,
          launchAttempts: m.launchAttempts ? m.launchAttempts.length : 0
        });
      }
    }
    var ids = [];
    if (rec.identities) {
      for (j = 0; j < rec.identities.length; j++) {
        var pid = rec.identities[j];
        if (!pid || !pid.role) continue;
        var flipped2 = rec.lancelotFlips ? !!rec.lancelotFlips[pid.index] : false;
        var fac2 = getFinalFaction(pid.role, flipped2);
        if (pid.role === '混子') fac2 = resolveHuntFaction(rec, rec.huntFollow);
        var win2 = !!rec.winner && fac2 !== 'neutral' && rec.winner === fac2;
        ids.push({ name: pid.name || '', role: pid.role, faction: fac2, win: win2 });
        // 玩家聚合
        var pk = pid.name || '未命名';
        if (!players[pk]) players[pk] = { name: pk, games: 0, wins: 0, goodGames: 0, goodWins: 0, evilGames: 0, evilWins: 0, roles: {} };
        var pp = players[pk];
        pp.games++;
        if (win2) pp.wins++;
        if (fac2 === 'good') { pp.goodGames++; if (win2) pp.goodWins++; }
        else if (fac2 === 'evil') { pp.evilGames++; if (win2) pp.evilWins++; }
        if (!pp.roles[pid.role]) pp.roles[pid.role] = { games: 0, wins: 0 };
        pp.roles[pid.role].games++;
        if (win2) pp.roles[pid.role].wins++;
        // 角色聚合
        if (!roles[pid.role]) roles[pid.role] = { role: pid.role, games: 0, wins: 0, goodGames: 0, goodWins: 0, evilGames: 0, evilWins: 0 };
        var rr2 = roles[pid.role];
        rr2.games++;
        if (win2) rr2.wins++;
        if (fac2 === 'good') { rr2.goodGames++; if (win2) rr2.goodWins++; }
        else if (fac2 === 'evil') { rr2.evilGames++; if (win2) rr2.evilWins++; }
      }
    }
    games.push({
      index: i + 1,
      date: rec.date || '',
      startTime: rec.startTime || '',
      endTime: rec.endTime || '',
      playerCount: rec.playerCount || 0,
      winner: rec.winner || '',
      missions: missions,
      assassinTarget: (rec.assassinTarget === null || rec.assassinTarget === undefined || rec.assassinTarget === '') ? null : recNameByIdx(rec, rec.assassinTarget),
      assassinSuccess: !!rec.assassinSuccess,
      lancelotFlipCount: rec.lancelotFlips ? Object.keys(rec.lancelotFlips).length : 0,
      ladyCheckCount: rec.ladyCheckHistory ? rec.ladyCheckHistory.length : 0,
      excaliburCount: rec.excaliburHistory ? rec.excaliburHistory.length : 0,
      forceEnded: !!rec.forceEnded,
      identities: ids
    });
  }
  var playerArr = [];
  for (var k in players) {
    if (!Object.prototype.hasOwnProperty.call(players, k)) continue;
    var p0 = players[k];
    p0.roleList = [];
    for (var rn in p0.roles) {
      if (!Object.prototype.hasOwnProperty.call(p0.roles, rn)) continue;
      p0.roleList.push({ role: rn, games: p0.roles[rn].games, wins: p0.roles[rn].wins });
    }
    delete p0.roles;
    playerArr.push(p0);
  }
  var roleArr = [];
  for (var rk in roles) {
    if (!Object.prototype.hasOwnProperty.call(roles, rk)) continue;
    roleArr.push(roles[rk]);
  }
  var payload = {
    app: 'avalon-pwa',
    schema: 'avalon-export-v1',
    version: 'v205',
    exportedAt: _bjDate() + ' ' + posterNowTime(),
    gameCount: games.length,
    playerCount: playerArr.length,
    games: games,
    players: playerArr,
    roles: roleArr
  };
  _downloadText(JSON.stringify(payload, null, 2), 'avalon-full-' + _bjDate() + '.json', 'application/json;charset=utf-8');
  toast('已导出全量 JSON（' + games.length + ' 局 / ' + playerArr.length + ' 名玩家）');
}

/* ==================== v205：角色细分战绩（角色战绩榜 + 个人主页角色专属指标） ==================== */
// 汇总所有角色的战绩：场次 / 胜负 / 阵营
function collectRoleBoard() {
  var history = statsHistoryFiltered();
  var board = {};
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    if (!rec || !rec.identities) continue;
    for (var j = 0; j < rec.identities.length; j++) {
      var pid = rec.identities[j];
      if (!pid || !pid.role) continue;
      var flipped = rec.lancelotFlips ? !!rec.lancelotFlips[pid.index] : false;
      var fac = getFinalFaction(pid.role, flipped);
      if (pid.role === '混子') fac = resolveHuntFaction(rec, rec.huntFollow);
      if (!board[pid.role]) board[pid.role] = { role: pid.role, total: 0, wins: 0, goodTotal: 0, goodWins: 0, evilTotal: 0, evilWins: 0, players: {} };
      var b = board[pid.role];
      if (fac === 'neutral') continue;
      b.total++;
      var win = !!rec.winner && rec.winner === fac;
      if (win) b.wins++;
      if (fac === 'good') { b.goodTotal++; if (win) b.goodWins++; }
      else { b.evilTotal++; if (win) b.evilWins++; }
      var pn = pid.name || '未命名';
      if (!b.players[pn]) b.players[pn] = { name: pn, total: 0, wins: 0 };
      b.players[pn].total++;
      if (win) b.players[pn].wins++;
    }
  }
  var arr = [];
  for (var k in board) {
    if (!Object.prototype.hasOwnProperty.call(board, k)) continue;
    arr.push(board[k]);
  }
  arr.sort(function(a, b) { return b.total - a.total; });
  return arr;
}

// 角色专属指标（群体维度）
function collectRoleSpecial() {
  var history = statsHistoryFiltered();
  var merlinGames = 0, merlinKilled = 0;
  var assassinTries = 0, assassinHits = 0;
  var flipGames = 0;
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    if (!rec || !rec.identities) continue;
    var hasMerlin = false, hasAssassin = false, hasLancelot = false;
    for (var j = 0; j < rec.identities.length; j++) {
      var r0 = rec.identities[j].role;
      if (r0 === '梅林') hasMerlin = true;
      if (r0 === '刺客') hasAssassin = true;
      if (r0 === '兰斯洛特(蓝)' || r0 === '兰斯洛特(红)') hasLancelot = true;
    }
    // v234：梅林被刺率改与刺客命中率同分母（进入刺杀环节的局），两率可直接互相对照
    if (hasMerlin && hasAssassinStage(rec)) {
      merlinGames++;
      if (rec.assassinSuccess === true) merlinKilled++;
    }
    if (hasAssassin && hasAssassinStage(rec)) {
      assassinTries++;
      if (rec.assassinSuccess) assassinHits++;
    }
    if (hasLancelot && rec.lancelotFlips && Object.keys(rec.lancelotFlips).length > 0) flipGames++;
  }
  return {
    merlinGames: merlinGames,
    merlinKilled: merlinKilled,
    assassinTries: assassinTries,
    assassinHits: assassinHits,
    flipGames: flipGames
  };
}

function roleRateColor(rate) {
  return rate >= 60 ? 'var(--green-bright)' : (rate >= 40 ? 'var(--gold-light)' : 'var(--red-bright)');
}

function showRoleLeaderboard() {
  var board = collectRoleBoard();
  if (!board.length) { toast('暂无已录入身份的对局', 'warn'); return; }
  var sp = collectRoleSpecial();
  var h = '<h2>&#127917; 角色战绩榜</h2>';
  h += '<p style="font-size:12px;color:var(--text-dim);margin-bottom:8px">按身份统计所有已录入身份的对局，阵营按最终状态判定（兰斯洛特看翻转、混子看跟随目标）。梅林被刺率与刺客命中率同口径：分母均为已进入刺杀环节（选定刺杀目标）的局。</p>';
  h += '<div class="stat-grid" style="grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">';
  var merlinRate = sp.merlinGames ? Math.round(sp.merlinKilled / sp.merlinGames * 100) : 0;
  var asRate = sp.assassinTries ? Math.round(sp.assassinHits / sp.assassinTries * 100) : 0;
  h += '<div style="background:rgba(255,102,102,0.06);border:1px solid rgba(255,102,102,0.2);border-radius:var(--radius-sm);padding:10px;text-align:center"><div style="font-size:11px;color:var(--text-dim)">梅林被刺率</div><div style="font-size:22px;font-weight:700;color:#ff6666">' + merlinRate + '%</div><div style="font-size:10px;color:var(--text-dim)">' + sp.merlinKilled + '/' + sp.merlinGames + ' 局</div></div>';
  h += '<div style="background:rgba(153,255,153,0.05);border:1px solid rgba(153,255,153,0.18);border-radius:var(--radius-sm);padding:10px;text-align:center"><div style="font-size:11px;color:var(--text-dim)">刺客命中率</div><div style="font-size:22px;font-weight:700;color:var(--green-bright)">' + asRate + '%</div><div style="font-size:10px;color:var(--text-dim)">' + sp.assassinHits + '/' + sp.assassinTries + ' 次</div></div>';
  h += '</div>';
  h += '<div style="max-height:52vh;overflow-y:auto">';
  h += '<table style="width:100%;border-collapse:collapse;font-size:13px">';
  h += '<thead><tr style="color:var(--text-dim);font-size:12px"><th style="text-align:left;padding:6px 4px">身份</th><th style="text-align:right;padding:6px 4px">场次</th><th style="text-align:right;padding:6px 4px">胜-负</th><th style="text-align:right;padding:6px 4px">胜率</th></tr></thead><tbody>';
  for (var i = 0; i < board.length; i++) {
    var b = board[i];
    var rate = b.total ? Math.round(b.wins / b.total * 100) : 0;
    var facTxt = (b.goodTotal && b.evilTotal) ? '混' : (b.goodTotal ? '蓝' : '红');
    h += '<tr style="border-top:1px solid var(--border)">';
    h += '<td style="padding:8px 4px">' + escAttr(b.role) + ' <span style="font-size:10px;color:var(--text-dim)">' + facTxt + '方</span></td>';
    h += '<td style="text-align:right;padding:8px 4px">' + b.total + '</td>';
    h += '<td style="text-align:right;padding:8px 4px;color:var(--text-dim)">' + b.wins + '-' + (b.total - b.wins) + '</td>';
    h += '<td style="text-align:right;padding:8px 4px;font-weight:700;color:' + roleRateColor(rate) + '">' + rate + '%</td>';
    h += '</tr>';
  }
  h += '</tbody></table></div>';
  h += '<div class="modal-actions"><button class="btn" onclick="closeModal()">关闭</button></div>';
  showModal(h);
}

// 个人主页：单角色专属指标（该玩家在该身份下的表现）
function profileRoleExtra(role, name) {
  if (!role || !name) return '';
  var history = statsHistoryFiltered();
  var assassinTries = 0, assassinHits = 0, flips = 0;
  for (var i = 0; i < history.length; i++) {
    var rec = history[i];
    if (!rec || !rec.identities) continue;
    var me = null;
    for (var j = 0; j < rec.identities.length; j++) {
      if (rec.identities[j] && rec.identities[j].name === name) { me = rec.identities[j]; break; }
    }
    if (!me || me.role !== role) continue;
    if (role === '刺客' && rec.assassinTarget !== null && rec.assassinTarget !== undefined && rec.assassinTarget !== '') {
      assassinTries++;
      if (rec.assassinSuccess) assassinHits++;
    }
    if ((role === '兰斯洛特(蓝)' || role === '兰斯洛特(红)') && rec.lancelotFlips && rec.lancelotFlips[me.index]) {
      flips++;
    }
  }
  if (role === '刺客' && assassinTries) return '刺杀命中 ' + assassinHits + '/' + assassinTries;
  if ((role === '兰斯洛特(蓝)' || role === '兰斯洛特(红)') && flips) return '翻转 ' + flips + ' 次';
  return '';
}

/* ==================== v240 ==================== */
// v240：夜间播报设置面板布局调整——「名字放慢」单独占一行，不再与「播报倍速」同行（宽屏/网页/iPad 一致）。
//   实现：名字放慢所在段加类 nv-common-seg-full，CSS 中 flex-basis:100% 强制换行；播报逻辑、档位、持久化均未改动。

/* ==================== v241 ==================== */
// 1) 名字放慢：删除 0.60 / 0.70 两档，按钮不再显示选中标记（仅保留选项）
// 2) 发言阶段剩余 30 秒时语音提示「三十秒」（每轮计时一次）


/* ==================== v264 ==================== */
// v264：修复压缩版（app-v253.min.js）中「点击删除对局没有反应」。
// 原因：下面这几个函数只被 HTML 字符串里的 onclick / onkeydown 引用（源码中没有任何直接调用点），
//   terser 压缩时会重命名它们，而字符串里的函数名不会同步改名，运行时直接抛
//   "deleteGameRecord is not defined"，表现为点删除完全没反应（直接跑源码则正常）。
//   这里显式挂到 window，压缩后仍可按原名访问，函数内部引用会跟着同步改名。
window.deleteGameRecord = deleteGameRecord;
window.submitHistoryDeletePassword = submitHistoryDeletePassword;
window.confirmDeleteGame = confirmDeleteGame;
/* APPEND_MARK_v264 */
