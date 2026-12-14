/* v295：反转（兰斯洛特阵营互换）chip 统一前置卡面圆形图标——历史详情、历史对局截图与应用内生成截图
   三处同口径（图标 base64 内联自 images/兰斯洛特转移.png）；CACHE_NAME 升 avalon-pwa-v295，
   预缓存清单同步 './style.css?v=v295' 与 './app-v295.min.js?v=v307'。 */
/* v294：两项改动——
   ①队长必须在车上：组队页与「队长调整上车名单」阶段都不允许取消队长，成队前再做一次兜底校验；
     并避免队伍为空时的脏 flag 清洗把发言/调整中的面板清掉（此前取消已选队员后面板整块消失）。
   CACHE_NAME = avalon-pwa-v294；预缓存清单同步 './style.css?v=v294' 与 './app-v294.min.js?v=v294'。 */
/* v293：王者之剑用剑图形行——任务牌组上一行输出「圆形剑徽 + 持剑者圈号 → 目标座位圈号」，
用了剑的轮次不再重复牌组后的文字括号；CACHE_NAME = avalon-pwa-v293；
预缓存清单同步 './style.css?v=v294' 与 './app-v294.min.js?v=v294'。 */
// v291：三项改动——
//   ①倒数 10 秒的「十秒」补真实音频（manifest 漏登记，此前一直掉 TTS）；十…一 同批补登记；
//   ②到点静音：321 后不再有「嘀嘀嘀」与结束叮，只保留震动；
//   ③历史对局截图局次按所属日期编号（今日第X局 / 当日第X局）。
//   CACHE_NAME = avalon-pwa-v291；预缓存清单同步 './style.css?v=v291'、'./app-v291.min.js?v=v291' 与两段 3xcag.mp3。
// v290：两项改动——
//   ①发言倒数：剩余 10 秒的提醒文案由「十」改为「十秒」，仍每轮只播一次；最后 3 秒「三 / 二 / 一」慢速不变。
//   ②统计-历史对局-生成截图：在「阿瓦隆对局复盘」标题下一行显示「今日第 X 局」，
//     只统计未被删除的今日对局并按开局时间升序编号，删除中间某局后其后局次顺延；
//     仅作用于历史对局截图，历史详情弹窗与进行中截图不受影响。
//   CACHE_NAME 升 avalon-pwa-v290；预缓存清单同步 './style.css?v=v290' 与 './app-v290.min.js?v=v290'。
// v289：三项改动——
//   ①删除「今日第几局」设定（localStorage 自增计数 / #daily-game-info / renderDailyGameInfo 全部移除，
//     新记录不再写 dailyGameNo、gameNoText，旧记录仍兼容读取）；局次改为只按已保存的历史对局推算，
//     进行中截图的标题栏显示「今日第 N 局」，N = 今日历史已保存局数 + 1。
//   ②修正游戏过程截图任务牌没有颜色：当轮未结算时整轮被跳过（不是色值丢失），
//     现在进行中记录/截图会渲染当前进行中的这一轮，未结算牌输出实心米金「待定」牌（.sv-tile-pending），
//     标题显示「进行中」；已结束对局的历史详情口径不变。
//   ③发言倒数语音：剩余 10 秒单独提醒一次「十」，最后 3 秒播「三 / 二 / 一」，三条链路统一 0.85 倍速放慢。
//   CACHE_NAME 升 avalon-pwa-v289；预缓存清单同步 './style.css?v=v289' 与 './app-v289.min.js?v=v289'。
// v288：时区修正——`_bjNow()` 旧写法在 UTC+8 设备上把 getTimezoneOffset 与 +8h 相互抵消，
//   等于直接输出 UTC，导致对局开始/结束时间、记录日期整体比北京时间早 8 小时；
//   现改为 `Date.now() + 8h` 后由 getUTC* 读取，任何系统时区都输出北京时间；
//   同时给新记录打「已是北京时间」标记（v2 `_tm`），并让迁移逻辑识别 `_tm` 后直接跳过，
//   避免把正确时间再次 +8h。
// v288：发言阶段新增「顺序轮流发言」——队长先按号码选定发言起点（队长左右两侧邻座二选一），
//   从该号码起沿座位绕一圈，每人只发言一次，队长固定最后；队长发言结束后可调整上车名单，
//   调整完直接进入投票（不再走原有自动投票）。CACHE_NAME 升 avalon-pwa-v288；
//   预缓存清单同步 './style.css?v=v288' 与 './app-v288.min.js?v=v288'。
// v287：iPhone「倒数计时没有声音、但语音播报正常」的修复——
//   ①音频播放顺序改为「已解锁的 <audio> 元素 → WebAudio 缓冲 → 系统 TTS」，逐级在本次播报内降级
//     （旧实现把 WebAudio 放第一，而 iPhone 上 AudioContext 会「state=running 但不出声」，调用不报错，
//     被误判为成功，元素与 TTS 两条能出声的链路全被跳过 —— 正是「界面在倒数、完全没声音」的原因）；
//   ②云语音正在播报时仍先用 WebAudio，避免两个媒体流互相打断；
//   ③30 秒提示音 / 到点提示音改走 <audio> 媒体通道（内嵌极短 WAV，不受静音开关与 AudioContext 打断影响），
//     元素被拒时回退 WebAudio；
//   ④新增诊断：Safari 控制台执行 __nvCdDiag() 可查看倒计时每一声实际走通的链路与解锁状态。
//   v287 上线时 CACHE_NAME 为 avalon-pwa-v287；预缓存清单同步 './style.css?v=v287' 与 './app-v287.min.js?v=v287'。
// v286：两处表现调整——
//   ①发言阶段信息记录框：湖中女神记录保存后不再重复展示该卡（上方「当前湖中女神」区块已有状态），
//     与原本就「记录即消失」的王者之剑用剑反馈卡保持一致；两卡都记录完 → 整块 #speech-info-area 自动隐藏。
//     仅改显示条件，state.ladyCheckHistory / excaliburHistory 的写入与判定口径完全不变。
//   ②游戏过程截图（进行中，opts.noSeat）票型改为纯色任务牌：全票通过＝整组绿卡（.sv-tile-ok）；
//     有失败票＝N 张红卡（.sv-tile-bad）+ 其余蓝卡（新增 .sv-tile-neutral）；删掉「（本轮 N 张失败票）/（全票通过）」文字。
//     复盘/历史详情的带座位号票型不变。CACHE_NAME 升 avalon-pwa-v286；预缓存清单同步 './style.css?v=v286' 与 './app-v286.min.js?v=v286'。
// v285：三处修正——
//   ①修复「游戏中王者之剑 / 湖中女神反馈不见了」：v278 把发言阶段信息记录框改渲染到 #speech-info-area，
//     但 index.html 里从来没有这个节点，getElementById 取到 null 后直接 return，湖女查验卡与用剑反馈卡整块不显示；
//     本次补上容器，并在 renderSpeechPhaseInfoPanel 增加 ensureSpeechInfoArea() 运行期兜底补建；
//   ②删除对局界面顶部的「今日第 N 局」显示（renderDailyGameInfo 只隐藏不再写入），
//     dailyGameNo / gameNoText 计数与记录字段保持原样，历史数据与统计口径不变；
//   ③同时把任务回顾相关配色核对为与视口无关（214 条 .hci-* 规则全部不在任何 @media 内，393 / 834 视口最终色值一致）。
//   CACHE_NAME 升 avalon-pwa-v285；预缓存清单同步 './style.css?v=v286' 与 './app-v286.min.js?v=v286'。
// v284：截图出图倍率全设备固定（目标宽 1560px / 整数 3 倍），修掉「手机保存的图比电脑/iPad 更糊、颜色更淡」——
//   ①旧逻辑按 16M 面积动态收敛得 4.10 倍，画布 2156x7404 顶到 iOS 上限，失败后被降倍重试腰斩到 0.6 倍只出 1279px；
//   ②改为 Math.round(1560/w) 固定整数倍率，面积上限降到 12M 兜底，两端出图尺寸一致；
//   ③降倍重试系数 0.6 → 0.8（3 → 2.4 → 1.92），不再一次腰斩；版本号与预缓存升 v284，CACHE_NAME=avalon-pwa-v284。
/* v282：历史空轮被写成「成功」的修复（编辑弹窗任务结果补「未进行」空值项 + 保存时空队强制清结果），
   并把历史列表比分与任务牌统一收口到 recEnteredRoundLimit 口径，与复盘详情一致。
   CACHE_NAME 升 avalon-pwa-v282；预缓存清单同步 './style.css?v=v282' 与 './app-v282.min.js?v=v282'。 */
/* v281k：历史记录根治修复（删除黑名单改唯一标识 / 去重指纹补起止时间 / 编辑同步写回 game_data）。
   CACHE_NAME 升 avalon-pwa-v282；预缓存清单同步 './style.css?v=v282' 与 './app-v282.min.js?v=v282'。 */
/* v280k：复盘弹窗顶部改为参考截图结构——
   ①标题条内「阿瓦隆对局复盘」+ 右上胜负徽标（好人方胜利/反方胜利）+ 删除/关闭按钮同排；
   ②基础信息改为 2×2 带标签网格（时间/人数/时长/结果），body 内旧「N 分钟」行移除；
   ③5 轮圆点与「N 成 N 败」回到「身份」标题行内联并整体缩小（22px 圆 / 12px 勾叉 / 12.5px 汇总）；
   ④身份卡改方案 C 单行卡（序号圆 + 姓名 + 角色靠右），2 列网格。
CACHE_NAME = 'avalon-pwa-v280k'；预缓存清单同步 './style.css?v=v280k' 与 './app-v280.min.js?v=v280k'。 */
// v271：任务结果彻底改为「王者之剑用完之后」的最终结果（详见 app-v271.js 头部注释）——
//   ①新增 missionFinalResult/missionFinalSuccess：旧记录若剑已把失败票改成成功（净失败票 0），对外一律按成功；
//   ②全站结果出口（回合面板/复盘/回合详情/回放/历史卡/任务牌组/翻牌结果/战报/结算标题/CSV）统一走净结果，
//     屏蔽 shieldedFails 过程量回退分支；③exFlipInfo 支持传入 rec 读历史剑记录，兼容 m.result='fail' 的旧记录；
//   CACHE_NAME 升 avalon-pwa-v280k；预缓存清单同步为 './app-v280.min.js?v=v280k' 与 './style.css?v=v280k'；缓存策略/路由行为不变。
// v270：任务结果口径——结果行只显示王者之剑改完之后的最终结果（净失败票决定「成功」/「成功（含N张失败票）」），
//   改票过程改为独立说明行（复盘/回放/回合详情），失败票归属与票型汇总按净数判断（详见 app-v270.js 头部注释）；
//   CACHE_NAME 升 avalon-pwa-v270；预缓存清单同步为 './app-v270.min.js' 与 './style.css?v=v270'；缓存策略/路由行为不变。
// v269：王者之剑「改票」入账——结算时把剑目标打出的失败票从 failCount 扣掉并改判成功（不再误记成保护轮抵消）；
//   复盘/历史详情/回合详情/结束页录入统一显示「王者之剑对 X号 使用，N 张失败票改成成功票」；
//   顺带回填历史记录里 launchAttempts 的剑快照（不再停在未确认态）（详见 app-v269.js 头部注释）；
//   CACHE_NAME 升 avalon-pwa-v269；预缓存清单同步为 './app-v269.min.js' 与 './style.css?v=v269'；缓存策略/路由行为不变。
// v268：王者之剑 / 湖中女神取消弹窗，改为组队页与发言环节内联（详见 app-v268.js 头部注释）；
//   CACHE_NAME 升 avalon-pwa-v268；预缓存清单同步为 './app-v268.min.js' 与 './style.css?v=v268'；缓存策略/路由行为不变。
// v267（本地中间版本，未单独发布，已并入 v268）：对局记录号码口径 / 未进入轮次收敛 / 王者之剑持剑者步骤 / 剑归属修正 / 反转结果入账 / 拍刀标注（详见 app-v267.js 头部注释）
﻿/* v292：对局界面恢复「今日第N局」（口径=今日已保存局数+1）+ 历史截图局次按北京时间排序修正。
   CACHE_NAME = avalon-pwa-v292；预缓存清单同步 './style.css?v=v292' 与 './app-v292.min.js?v=v292'。
   ==================== v291 ==================== */
/* ==================== Service Worker v266 ==================== */
// v266：湖中女神回合归属口径修正（详见 app-v266.js 头部注释）——新增 ladyRoundIdxBySeq(seq) 按「第几次查验」固定归属
//   （第1次=第2轮结束前、第2次=第3轮、第3次及以后=第4轮），历史详情/截图/实时页/编辑面板统一该口径，旧数据错存 round 不再影响展示。
//   CACHE_NAME 升 avalon-pwa-v266；预缓存清单同步为 './app-v266.min.js' 与 './style.css?v=v266'；缓存策略/路由行为不变。
/* ==================== Service Worker v265 ==================== */
// v265：修复历史对局「编辑」打不开/内容空白——v264 重构历史详情时误删顶部 var HCE_ROLES 定义，hceRenderBody 抛 ReferenceError: HCE_ROLES is not defined；本次补回该常量。
//   CACHE_NAME 升 avalon-pwa-v265；预缓存清单同步为 './app-v265.min.js' 与 './style.css?v=v265'；缓存策略/路由行为不变。
// v264：发版（详见 app-v264.js 头部注释）：①修复历史记录「删除」点了没反应（块注释漏收尾吞掉整个删除链路）；
//   ②历史详情旧局/新局统一结构（反转按轮归属、剑/反转同结构 chip）；③截图复用记录详情 DOM（本地 html2canvas）；
//   ④截图任务行绿色改浅色方案 C。CACHE_NAME 升 avalon-pwa-v264；预缓存清单同步为 './app-v264.min.js' 与 './style.css?v=v264'；
//   缓存策略/路由行为与 NV_AUDIO_CACHE 音频缓存逻辑完全不变。
// v253：三项改动发版（详见 app-v253.js 头部注释：评分记录丢失修复 + 道具事件按回合归属 + 默认回合跨轮补录）。
//   ①CACHE_NAME 升 avalon-pwa-v253；预缓存清单同步为 './app-v253.min.js' 与 './style.css?v=v253'；
//   ②缓存策略/路由行为与 NV_AUDIO_CACHE 音频缓存逻辑完全不变，纯版本推进，保证旧缓存按既有 prefix 逻辑被清理。
// v251：仅版本号递增 + 一行 Bug 修复（兰斯洛特自动抽卡弹窗误用未定义变量 modeHtml，导致 App.vue 侧 finalize 抛错、第二回合后无法进入第三回合）。
//   ①CACHE_NAME 升 avalon-pwa-v251；预缓存清单同步为 './app-v251.min.js' 与 './style.css?v=v251'；
//   ②无任何缓存策略/路由行为变更，纯版本推进，保证旧缓存按既有 prefix 逻辑被清理。
// v250：单独发版，唯一目的是把 Service Worker 注册接回来（v246 起 index.html 丢了 register 调用，SW 一直未生效）：
//   ①CACHE_NAME 升 avalon-pwa-v250；预缓存清单去掉不存在的路径，补齐 manifest 图标与 style.css 实际引用的图片；
//   ②新增 message 监听 SKIP_WAITING：页面点「有新版本，点击刷新」时让 waiting 的 SW 立即接管；
//   ③导航 network-first 的离线回退补 ignoreSearch，并兜底命中预缓存的 './index.html'，保证断网 reload 可用；
//   ④install skipWaiting / activate 清理旧前缀缓存 + clients.claim / 静态 cache-first / 音频运行时 cache-first 策略保持不变。
// v249：本轮累积改动发版（详见 app-v249.js 头部注释）：①统计页挡刀分母口径修复与 assassinTarget 空串判定修复（!hasAssassinStage / normRoleName）；②统计页历史记录卡牌成功勾/失败叉 SVG 图标；③历史卡牌失败牌改米白底 #FFF8E8 配勾叉；④红色体系 #B2402F→#BE002F 全站统一（派生色重算 ink #7E1B33 / line #9C3851 / soft #F7D9E0 / 阴影 #7A1830）；⑤投票「反对」选中态对齐「同意」金色，从否定组红色规则摘出；⑥拍刀/撤销/截图三按钮恢复 fixed 浮动态，由 renderGame() 统一重绘。
// v247：四项改动发版（详见 app-v247.js 头部注释）：①否定语义按钮红色实心选中态（投票不同意/任务失败/失败票数）；②回合详情弹窗（openRoundModal）替换原「复盘回放」常驻区块与票型看板，七段信息一次展示且不泄漏身份角色名；③统计页历史记录 .ms-chip 卡牌成功绿/失败红实心配色；④v246 既有内容不变。样式均在 index.html 内联 style 块。
// v246（历史）：本轮累积改动统一发版（详见 app-v246.js 头部注释）：互评面板两行分组/显式确认/评分清零/导出全部合并、王者之剑标题修复、比分修正文案；版面调优（湖中女神与王者之剑上下堆叠、票型看板置底、全站金色选中态）均在 index.html 内联 style。
// v245：恢复个人主页（v225 统计页功能删减时被整体移除）：统计页「个人数据」表格点击任一玩家行 → 打开该玩家个人主页弹窗，CSS 与 computePlayerMetrics 原样复用
// v244：回滚 v243 的个人数据表首行「合计」行，表格恢复 v242 结构与样式
// v243：个人数据表格首行新增「合计」行（固定在表头下第一行，不参与排序与展开收起；口径=达标玩家逐列分子/分母求和后再取百分比）
// v242：①发言计时剩余 30 秒「三十秒」播报改为走真人音色音频（新增 voice/<音色>/3kirmp.mp3 并纳入预解码），
//        不再依赖 tick 内 TTS（会被自动播放策略静默拦掉，表现就是「到 30 秒没声」）；
//        ②名字放慢档位改为 0.80 / 0.90 / 1.00 / 1.10（删 0.82、增 1.10），按钮 UI 与「播报倍速」完全一致（含选中高亮）
// v241：①名字放慢删除 0.60/0.70 两档并取消选中标记（详见 app-v241.js 末尾注释）；②发言阶段剩余 30 秒语音提示「三十秒」
// v240：夜间播报设置面板「名字放慢」单独占一行（详见 app-v240.js 末尾注释）
// v239：夜间行动播报「名字放慢 + 名字独占一行」（详见 app-v239.js 头部注释）
// v238：夜间行动播报「有时整场没声音 / 有时播到一半停住」修复（详见 app-v238.js 头部注释）：
//   ①看门狗由「按清单时长盲判超时」改为「播放进度停滞」判定，弱网/首播不再误判，
//     失败计数在任意片段真实播完后清零，杜绝「连续 5 次 → 整场禁用音频 → 系统语音也没声音」；
//   ②回退系统语音时从当前片段续读，不再整句重头再来（消除「播到一半停了又重来」）；
//   ③不再每句重复手势解锁重置静音源；播放前预热余下片段与下一句，弱网下也能连贯播完。
/* ==================== Service Worker v237 ==================== */
// v237：继续修反倒计数语音不稳（有时有声有时没声）+数字发音不完整：改用 WebAudio 预解码缓存，手势内建 AudioContext，逐秒用独立 BufferSource 播十…一；HTMLAudio 仅作缓存未就绪时的兑底，且 AbortError 不再误判为手势失效；TTS 不再无条件 cancel，避免自己打断自己。
// v236：修复发言计时最后 10 秒没有语音倒数——v234/v235 每秒 new Audio(url).play() 发生在 setInterval 回调里，已脱离用户手势栈被自动播放策略拦截（catch 静默吞掉）；改为共享单一 Audio 元素，首次点击用手势解锁静音 wav，之后切 src 播放 10..1，play() 被拒时回退浏览器 TTS，且 TTS 也不可用时退化为短提示音。
// v235：①修复开局夜间语音两个预设音色没动静、系统语音把「、」「。」读出来的问题——v234 每音色音频段 129→139，
//       老缓存永远差段导致整场播报被降级成浏览器 TTS；现改为在线按句走音频、缺片段才逐句回退，补下结束即解除降级；
//       ②系统语音兜底文本统一去掉顿号句号等标点，纯标点片段只留停顿不出声；③缺片段不计入连续失败计数（阈值 3→5）
// v234：①任务回顾失败轮标题把失败票归属并入括号（第X轮 · 任务失败 ×1（1号 名字）），不再单独占一行；
//       ②梅林被刺率与刺客命中率统一口径——分母均为「已进入刺杀环节（assassinTarget 非空）」的局，
//         统计页概览格、角色战绩榜、个人数据「梅林被刺」三处一致（原角色榜分母含未进刺杀环节的局，数值偏低）；
//       ③历史旧角色名归一：读完记录即把 蓝兰斯洛特/红兰斯洛特 统一为 兰斯洛特(蓝)/兰斯洛特(红)，
//         历史详情不再转回旧短名；同时按新名修正 2026-06-17 那场的历史数据；
//       ④个人数据表玩家名称与表头首列居中（名称仍完整显示）；
//       ⑤下架「补录对局」功能（按钮、弹窗、内部 38 个函数），历史仅保留导入；
//       ⑥填写反馈入口收为一个：删除计时器按钮行那个，发言阶段入口仅在确实有待填反馈时出现；
//       ⑦计时最后 10 秒语音逐秒倒数（十、九、八 … 一），复用夜间播报两套真人音色，缺音频时回退 TTS；
//       语音段更新不影响缓存名，升级后旧缓存里的语音会迁移，新增 10 段按需下载
/* ==================== v233（历史） ==================== */
// v233：修复历史记录「编辑记录」弹窗整片空白打不开——hceRenderBody 渲染胜负下拉框时误用了未定义变量 mm.res
//       （mm 仅在任务循环内声明，函数作用域提升后为 undefined，抛 TypeError 中断整个渲染），
//       改为按 E.w === 'evil' 判断并修正选项值（原 value="fail" 与写回的 good/evil 不一致，选「失败」会被存成好人方胜）；
//       纯渲染层修复，不改历史存储结构、统计口径与其它字段
//       同时修复保存写回：旧版直接深拷贝原始记录再追加 v2 字段，编辑 v1 老记录（date/winner/missions/identities）后，
//       同一条记录同时带 date/winner 与 d/w，isRecordV2 判为 v2，fromRecordV2 只读映射字段，
//       导致 activeRoles/roundTendencies/identityMarks/currentRound 等未映射数据在下次读取时被丢弃；
//       现改为写回前统一转纯 v2（v1 走 toRecordV2 迁移并保留 _uuid），v2 记录则清掉历史遗留的 v1 冗余键
// v231：截图与战报文案去掉「第几局」——canvas 对局图标题只留「阿瓦隆」、导出文件名不再带局号、战报日期行不再带「本日第N局」；
// v230：补齐 v229 遗留——canvas 截图（局内截图/对局结束复盘图）内的投票记录也改为「先赞成、后反对」两行；
//       删除 style.css 中旧左右两列（.vote-result-split/.vote-col-*/.replay-event-votes/.replay-vote-col）全部死规则；
//       html 补 color-scheme:dark 与深色底兜底，避免系统浅色偏好下画布/原生控件发白
// v229：投票记录展示统一改为「先赞成、后反对」——游戏中复盘卡、游戏结束复盘时间线、历史记录详情/复盘、局内实时票型看板
//       均拆成上下两行：上行为赞成名单、下行为反对名单，各自带「赞成(n人)/反对(n人)」标签；行内名单顺序沿用原顺序；
//       新增公用 voteSeqRow() 统一结构；纯展示层改造，不改历史存储结构、统计口径、失败票归属与弃权字段
// v228：统计页「个人数据」新增第 10 列「首轮上车」（本人参与局中第 1 轮组队投票通过且本人在通过队伍中的比例，
//       副值显示 上车局数/总局数）；口径 approve 票严格大于 reject 才算通过、平票不算，首轮同轮多次提案取最后一次通过者；
//       历史缺首轮队伍或投票的局计为不可判定（不计分子）；同步 CSS grid 10 列与各断点列宽字号；纯读取侧展示层改造
// v227：修复夜间播报台词重复（天亮段重复、天黑/梅林/派西维尔段错位）；「开始语音播报」改为只进面板不自动开口
// v226：参赛记录弹窗布局修复（列表项不被压缩、列表占满剩余高度、关闭按钮常驻底部）；
// v225：统计页个人数据表取消胜率绿色重点色、玩家名称完整显示（不省略）；删除个人主页弹窗与入口；删除历史对局日期/胜负/玩家查询筛选；
//       释放的头像宽度分给 8 个数据列，各断点重新分配列宽并小幅放大主值/副值字号；纯展示层改造
// v223：统计页「个人数据」新增第 9 列「队长成队」（本人担任队长提出的队伍通过率，副值显示 通过数/提案数，分母 0 显示 —）；
//       同时把「关键投票」与「梅林被刺」两列互换位置，最终列序：玩家/场次/胜率/蓝方/红方/掩护/梅林被刺/关键投票/队长成队；
//       队长成队率由历史 missions[].launchAttempts 读取（leader 命中本人、票数 approve > reject 计通过），与阵营胜负无关；
//       纯读取侧展示层改造，不改 keyVote/merlin 口径、不改历史录入与存储结构
// v222：统计页「个人数据」表头改清晰两行命名（玩家/名称、蓝方/胜率、掩护/梅林等），各百分比列下方括号显示分子/分母，手机竖屏重新分配列宽并强化小屏字号。
// v221：统计页「个人数据」表格掩护/关键票/梅林三列由 n/m 分数改为百分比（四舍五入取整，分母为 0 显示 —），
//       梅林列排序改按「梅林局 > 0」判断分母，避免无梅林局玩家混入；纯展示层改造，口径与存储不变
// v220：统计页「个人数据」过滤场次 < 10 场的低样本玩家，底部附「已隐藏 N 名」说明；沿用 v219 表格结构与排序
// v219：统计页「个人数据」由清单式改为 Excel 式表格 —— 表头 8 列（玩家/场次/胜率/蓝方/红方/掩护/关键票/梅林），
//       点击任意列头排序（再次点击切换升/降序，排序状态记在 state._pdSortKey/_pdSortDir），默认按场次降序；
//       默认只显示前 8 行，底部「展开全部／收起」切换；行内仍保留头像、胜率配色、点击钻取完整主页；
//       纯读取侧展示层改造，不改统计口径与 computePlayerMetrics、不改历史录入与存储结构
// v218：统计页「个人数据」区块下移到「历史对局」之后（今日胜率之前），与个人主页区块分离层级；
//       展示由卡片网格改为清单式 —— 整块细边容器 + 行分隔线，手机/平板/桌面统一单列逐行，
//       头像、胜率配色、指标标签、点击钻取主页行为全部保留，UI 主题、字体、配色沿用 v216/v217；
//       纯 HTML/CSS 结构层调整，不改统计口径与 computePlayerMetrics、不改历史录入与存储结构
// v217：修复「掩护梅林（被刺率）」统计口径 —— ①分母改按当场最终阵营判定（此前用角色名白名单，
//       导致「兰斯洛特(蓝)」翻转为红、「兰斯洛特(红)」翻转为红时仍被计入好人分母，分母虚高、被刺率被系统性压低），
//       现改为 getFinalFaction(role, flipped) === 'good'，flipped 取 rec.lancelotFlips[id.index]，混子仍按跟随目标解析；
//       ②getFinalFaction 兼容历史旧角色名别名（蓝兰斯洛特 ≡ 兰斯洛特(蓝)、红兰斯洛特 ≡ 兰斯洛特(红)），
//       修正旧别名被误判为坏人导致的胜率/阵营归属错误；卢艺 2026-06-17 一局（持蓝兰斯洛特、未翻转、好人胜）由负变胜；
//       ③能力卡副信息与口径说明同步为新口径，个人主页与统计页「个人数据」中的「掩护被刺」仍共用 computePlayerMetrics；
//       纯读取侧统计与展示层改造，不改历史录入与存储结构，未恢复评分与海报
// v216：统计页「战绩概览」之后新增「个人数据」区块（逐玩家列出总场次/总胜率与蓝方、红方、
//       掩护被刺、关键票、梅林被刺标签，点任意行直接打开该玩家完整主页，指标与个人主页共用同一计算函数）；
//       个人主页「梅林 · 被刺率」分母改回口径修正 —— 分母＝本人拿到梅林的全部局数（不再要求该局进入刺杀环节），
//       分子＝其中刺客选中本人且刺杀成功（或该局恶人胜）的次数；统计页「梅林被刺率」格核对为 39%（9/23）；
//       平板／手机 UI 适配：战绩概览手机 2 列、平板起 4 列，今日胜率手机 1 列、平板起 2 列，筛选栏手机纵向堆叠、
//       日期与下拉框占满整行且触控高度 44px，弹窗手机近全屏（100vw/100vh、内容区独立滚动）、
//       平板 min(720px, 92vw)，能力指标区 320 单列／≥390 两列／≥768 三列；
//       历史对局下方导出类按钮手机重排为 2 列网格（min-height 46px、14px/600、圆角 10px、图标+文字、
//       按压反馈、去除点击高亮），平板恢复横排、桌面 ≥1024 保持 v215 单行观感；
//       纯读取侧统计与展示层改造，不改历史录入与存储结构，未恢复评分与海报
// v215：个人主页能力指标区新增第三张卡「梅林 · 被刺率」（分母＝本人拿到梅林且该局进入刺杀环节的局数，不限胜负；
//       分子＝其中刺客选中本人且刺杀成功的次数；不足 2 局显示「—」并标注样本不足）；能力指标区改为 2 列等宽网格，
//       390px 及以上两列（第三张自动换行）、低于 390px 单列，页面与弹窗均无横向溢出；
//       保留 v214 全部内容与数据块，未恢复评分与海报，不泄露具体身份角色名
// v214：个人主页改版 —— 新增「好人非梅林被刺率」（分母＝当场为好人角色且非梅林且该局有刺杀环节的局数，不限胜负；
//       分子＝其中好人获胜且刺客选中本人的次数；兰斯洛特红/蓝均按好人角色计，混子按跟随目标解析阵营；
//       不足 4 局显示「—」并标注样本不足）；顶部 hero 卡合并头像+名字+总胜率+场次/连胜，蓝红方胜率改为横向进度条，
//       「掩护梅林」与「关键票」统一为等宽能力指标卡（口径说明默认收起、点击展开），320~414px 窄屏能力卡单列；
//       纯读取侧统计与展示层改造，不改历史录入与存储结构，未恢复评分与海报
// v213：设置页玩家名称下拉默认显示名池第一个（原先占位名「玩家N」被追加到末尾，导致下拉显示最后一项）；
//       删除计时条「-30s」「+30s」按钮，保留「本轮」秒数输入框（计时中仍可直接改本轮时长）；
//       彻底删除「大屏模式」（游戏页入口按钮、全屏浮层、nvBig* / nvRenderBig 全部函数与样式），保留局内实时票型看板；
//       再次修复游戏内截图：截图内身份解析不再依赖缺失的 state.identities，像素上限降到 800 万、重试 3 次、
//       toBlob 返回 null 时用 toDataURL 兜底，微信内改用 dataURL 预览以便长按保存/转发，并修正可选规则区标题误写；
//       全局 UI 精修：卡片/按钮/输入框/计时条/浮动按钮视觉与触感统一，弹窗入场动画与安全区适配
// v212：移除数据管理页「清理删除标记」按钮及其说明文本（该入口用于清空 avalon_deleted_keys 本地删除黑名单）；
//       底层黑名单机制完整保留——loadDeletedKeys/saveDeletedKeys 与 avalon_deleted_keys 的写入、云端同步过滤逻辑均不变，
//       已删除的对局记录仍不会被云端同步重新拉回；顺带修正换座按钮二次点击误显示「已清理删除标记」提示的文案。
// v211：发言计时（全体发言 / 轮流发言）支持游戏内调整本轮时长并沿用至本局后续轮次与后续发言人（仅本局，不改设置页默认值），
//       新增暂停 / 继续（沿用剩余秒数，避免 30 秒与最后 10 秒语音提示重复播放）；
//       倒计时数字放大并适配 320~414px 窄屏；
//       修复游戏进行中截图失败（canvas 面积超 1200 万像素上限导致 toBlob 返回 null）：改按内容高度动态缩放、失败降缩放重试，
//       游戏内截图与历史截图统一走「预览 + 分享到微信」，微信内不支持系统分享时引导用浏览器打开
// v210：新增「关键票」能力统计（个人主页）——每局第 3 轮及以后各轮「最后成队」提案的那次投票，
//       按本人当场最终阵营判断是否与任务结果一致，输出参与票数 / 命中票数 / 命中率 / 赞成反对张数；
//       纯读取侧统计，不改历史录入与存储结构，未恢复评分与海报
// v209：彻底删除赛后评分系统（rv 全模块、结束页「本局评分」、历史详情评分区块、胜率清单平均评分列）；
//       删除「生成海报」全部入口与海报模块（与截图功能重叠）；截图改为统一「预览 + 分享到微信」（系统分享面板/保存图片），
//       游戏中浮动截图与历史对局截图均可在手机端直接分享到微信
// v207：删除右下角固定版本号；页脚/设置页版本号一律由 JS 按 SW_VERSION 动态写入（不再写死文本）；
//       导航请求改 no-store，绕过 GitHub Pages 的 HTTP 缓存，避免旧 index.html 被长期缓存导致版本号停在老版本
// v206：生成海报入口从赛后结束页迁移到历史对局——历史列表条目可直接出海报，详情弹窗新增「生成海报」按钮；
//       海报数据改由历史记录读取，默认仍不显示身份
// v205：赛后战绩海报（Canvas 生成 PNG）、全量逐局/逐轮/逐身份 CSV 与全量 JSON 导出、角色战绩榜
// v204：下架发牌模式（删除发牌向导、断点续发、看我的牌及其全部状态与样式），缓存名升级以整体重建
// v203 策略（根因修复：iOS/Android 卡顿白屏）
//  ① install 只预缓存核心壳（HTML / JS / CSS / manifest），不再预缓存 voice 目录下的 mp3
//     —— v201 在 install 阶段硬编码 258 段音频（约 8MB），github.io 实测 39KB/s，等于每次访问先等十几分钟才出首屏
//  ② 音频改为运行时 cache-first：本局念到哪段下哪段，下过的段永久复用（毫秒命中），不再整包下载
//  ③ 升级到本版本时，把旧缓存里已下载的 /voice/ 音频迁移进新缓存，用户不必为换版本重下
//  ④ 沿用 v198 的导航 network-first(1.2s 回退)、静态 cache-first、跨域接口完全不接管
// v201（历史）：音色收敛为晓晓 + 云扬；v199：音频按 pathname 忽略 Range 命中缓存
var CACHE_NAME = 'avalon-pwa-v320';
/* v320：CACHE_NAME 从此不再随版本号变更。
   以前每发一版就换名字 → activate 删旧缓存 → install 重新下载核心壳（含 546KB 主包），
   于是「我发一版、你打开一次」就要重新拉一遍全部字节，在中国连 GitHub Pages 的网络下
   就是每次发版后的第一次打开必卡十几秒。现在缓存名固定，资源按 pathname 存（忽略 ?v=），
   发版只让【下次打开】用后台取回的新字节，这一次打开永远走本地。 */
var CACHE_PREFIX = 'avalon-pwa-';
var VOICE_SEG = '/voice/';
// 核心壳：首屏必显资源。音频一律不进这里（按需下载）
// v313：去掉 './vendor/html2canvas.min.js' —— 它只在点「截图」时才用得到，
//       预缓存等于每次安装都白下 198KB；改为首次点截图时由 perf-boost.js 现取，之后走运行时缓存。
var ASSETS = [
  './',
  './index.html',
  './style.css',
  './app-v295.min.js',
  './stats-fx.js',
  './ui-v332.css',
  './images/parchment-texture.webp',
  './images/castle-silhouette.webp',
  './images/knight-character.webp',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png',
  './manifest.json',
  './perf-boost.css',
  './perf-boost.js',
  './ui-polish.css',
  './merlin-probability.js',
  './offline-banner.js',
  './live.js',
  './spectator.html',
  './replay.js',
  './voice/manifest.json'
];
// v254（本地加固，CACHE_NAME 保持 avalon-pwa-v253 不变）：
// 最后 10 秒倒数（十…一）与「三十秒」提示属于时间敏感音频，冷启动首次点击若还要现场 fetch，
// 弱网/冷缓存下那一秒就直接没声（Safari 不会排队等它）。这 11 段×2 音色合计约 110KB，
// 纳入 install 预缓存即可保证倒数首次点击即出声；其余语音片段仍按需下载（不进这里）。
var COUNTDOWN_ASSETS = [
  './voice/xiaoxiao/3kirmp.mp3',
  './voice/xiaoxiao/49gm.mp3',
  './voice/xiaoxiao/48hu.mp3',
  './voice/xiaoxiao/493k.mp3',
  './voice/xiaoxiao/48fc.mp3',
  './voice/xiaoxiao/493m.mp3',
  './voice/xiaoxiao/48jd.mp3',
  './voice/xiaoxiao/4a68.mp3',
  './voice/xiaoxiao/48fi.mp3',
  './voice/xiaoxiao/48j5.mp3',
  './voice/xiaoxiao/48f9.mp3',
  './voice/yunyang/3kirmp.mp3',
  './voice/yunyang/49gm.mp3',
  './voice/yunyang/48hu.mp3',
  './voice/yunyang/493k.mp3',
  './voice/yunyang/48fc.mp3',
  './voice/yunyang/493m.mp3',
  './voice/yunyang/48jd.mp3',
  './voice/yunyang/4a68.mp3',
  './voice/yunyang/48fi.mp3',
  './voice/yunyang/48j5.mp3',
  './voice/yunyang/48f9.mp3',
  './voice/xiaoxiao/3xcag.mp3',
  './voice/yunyang/3xcag.mp3'
];

function isVoiceRequest(req) {
  try { return new URL(req.url).pathname.indexOf(VOICE_SEG) !== -1; } catch (e) { return false; }
}
// v320：把旧缓存里的条目整体搬进当前缓存（按 pathname 归一化，忽略 ?v=）。
// 这样换 CACHE_NAME、以及后续发版，都不会因为缓存重建而让用户重下 546KB 主包。
function migrateAllFrom(oldKeys, cache) {
  if (!oldKeys.length) return Promise.resolve(0);
  var copied = 0;
  return Promise.all(oldKeys.map(function (key) {
    return caches.open(key).then(function (old) {
      return old.keys().then(function (reqs) {
        var chain = Promise.resolve();
        reqs.forEach(function (req) {
          chain = chain.then(function () {
            var p;
            try { p = new URL(req.url).pathname; } catch (e) { return; }
            return cache.match(p).then(function (hit) {
              if (hit) return;
              return old.match(req, { ignoreSearch: true }).then(function (resp) {
                if (!resp || resp.status !== 200) return;
                return cache.put(p, resp).then(function () { copied++; });
              });
            });
          });
        });
        return chain;
      });
    });
  })).then(function () { return copied; });
}

// 旧缓存里的音频段迁移进新缓存（音频按文本 hash 命名、内容永久有效，迁移可省下数 MB 重下）
function migrateVoiceSegments(oldKeys, cache) {
  if (!oldKeys.length) return Promise.resolve(0);
  var copied = 0;
  return Promise.all(oldKeys.map(function (key) {
    return caches.open(key).then(function (old) {
      return old.keys().then(function (reqs) {
        var list = reqs.filter(isVoiceRequest);
        var chain = Promise.resolve();
        list.forEach(function (req) {
          chain = chain.then(function () {
            return cache.match(req, { ignoreSearch: true }).then(function (hit) {
              if (hit) return;
              return old.match(req, { ignoreSearch: true }).then(function (resp) {
                if (!resp || resp.status !== 200) return;
                return cache.put(new URL(req.url).pathname, resp).then(function () { copied++; });
              });
            });
          }).catch(function () {});
        });
        return chain;
      });
    }).catch(function () { return 0; });
  })).then(function () { return copied; });
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // v202：只预缓存核心壳，install 不与首屏抢带宽
      // v254：额外预缓存倒数 11 段×2 音色（约 110KB），保证最后 10 秒数字首次点击即出声
      // v320：先 match 再 add —— 缓存名固定后，发一版只会补缺，不会把 546KB 主包再下一遍
      return Promise.allSettled(ASSETS.concat(COUNTDOWN_ASSETS).map(function (url) {
        return cache.match(url, { ignoreSearch: true }).then(function (hit) {
          if (hit) return;
          return cache.add(url);
        }).catch(function (err) {
          console.warn('[SW] Failed to cache:', url, err && (err.message || err));
        });
      }));
    }).then(function () {
      // 立即激活新 SW，避免等待旧 SW 释放造成更新循环
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      var oldKeys = keys.filter(function (k) { return k !== CACHE_NAME; });
      var prefixed = oldKeys.filter(function (k) { return k.indexOf(CACHE_PREFIX) === 0; });
      return caches.open(CACHE_NAME).then(function (cache) {
        return migrateAllFrom(prefixed, cache).then(function (copied) {
          if (copied) console.log('[SW] v320 已迁移旧缓存条目：' + copied);
          // 只删本项目前缀的旧缓存，避免同源下其他 PWA（如 ms-exp-calc）的缓存被误删
          return Promise.all(prefixed.map(function (k) { return caches.delete(k); }));
        });
      });
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// v250：页面点「有新版本，点击刷新」时，让处于 waiting 的新 SW 立即接管（配合页面 controllerchange 只 reload 一次）
self.addEventListener('message', function (e) {
  var data = e && e.data;
  if (!data || data.type !== 'SKIP_WAITING') return;
  self.skipWaiting();
});

// 静态资源：cache-first（旧的，v318 之前）
function cacheFirst(cache, request) {
  return cache.match(request).then(function (cached) {
    if (cached) return cached;
    return fetch(request).then(function (resp) {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        cache.put(request, resp.clone());
      }
      return resp;
    });
  });
}

/* v320：静态资源改成「先给缓存、后台换新」。
   key 一律按 pathname 存（忽略 ?v=），所以换版本号不会换 key、不会 miss；
   命中就立刻返回（毫秒级），同时 cache:'reload' 拉一次最新字节写回，
   下一次打开拿到的就是新版 —— 这一次打开永远不等那 546KB。 */
function swrStatic(cache, request) {
  var p;
  try { p = new URL(request.url).pathname; } catch (e) { p = request.url; }
  return cache.match(p).then(function (cached) {
    var refresh = fetch(request, { cache: 'reload' }).then(function (resp) {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        return cache.put(p, resp.clone()).then(function () { return resp; }).catch(function () { return resp; });
      }
      return resp;
    }).catch(function () { return null; });
    if (cached) {
      refresh.catch(function () {});
      return cached;
    }
    return refresh.then(function (resp) {
      if (resp) return resp;
      return cache.match(p, { ignoreSearch: true }).then(function (hit) {
        return hit || Response.error();
      });
    });
  });
}
// v250：导航回退统一走这里——先按完整 URL 命中，再忽略 query 命中，最后兜底预缓存的 './index.html'，
// 保证带 ?v=xxx 破缓存参数或直接落到目录（'./'）的离线 reload 也能出页面
function matchNavigation(cache, request) {
  return cache.match(request).then(function (hit) {
    if (hit) return hit;
    return cache.match(request, { ignoreSearch: true });
  }).then(function (hit) {
    if (hit) return hit;
    return cache.match('./index.html');
  }).then(function (hit) {
    if (hit) return hit;
    return cache.match('./');
  });
}
function networkFirst(cache, request, timeoutMs) {
  return new Promise(function (resolve) {
    var settled = false;
    var done = function (resp) {
      if (settled) return;
      settled = true;
      resolve(resp);
    };
    var timer = setTimeout(function () {
      if (settled) return;
      matchNavigation(cache, request).then(function (cached) {
        if (cached) done(cached);
      }).catch(function () {});
    }, timeoutMs);
    // no-store：绕过 GitHub Pages 的 HTTP 缓存，导航一律以线上最新 HTML 为准
    fetch(request, { cache: 'no-store' }).then(function (resp) {
      clearTimeout(timer);
      if (resp && resp.status === 200 && resp.type === 'basic') {
        cache.put(request, resp.clone());
      }
      done(resp);
    }).catch(function () {
      clearTimeout(timer);
      matchNavigation(cache, request).then(function (cached) {
        if (cached) done(cached);
        else done(Response.error());
      }).catch(function () { done(Response.error()); });
    });
  });
}

/* v318：导航改「先给缓存、后台再更新」——修「每次打开都要等好几秒白屏」。
   旧策略是 networkFirst(3s)：即便本地有缓存，也要先等网络最多 3 秒才回落缓存，
   在国内连 GitHub Pages 的情况下等于每次打开都先干等 3 秒（实测 TTFB 1.9s、单文件 4s）。
   现在：缓存命中立刻返回（几十毫秒出页面），同时后台 no-store 拉一次最新 HTML 写回缓存，
   下一次打开就是最新版；没缓存（首次安装）才走网络优先。 */
function staleWhileRevalidateNav(cache, request) {
  return matchNavigation(cache, request).then(function (cached) {
    var refresh = fetch(request, { cache: 'no-store' }).then(function (resp) {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        return cache.put(request, resp.clone()).then(function () { return resp; }).catch(function () { return resp; });
      }
      return resp;
    }).catch(function () { return null; });
    if (cached) {
      refresh.catch(function () {});
      return cached;
    }
    return refresh.then(function (resp) {
      if (resp) return resp;
      return matchNavigation(cache, request).then(function (hit) {
        return hit || Response.error();
      });
    });
  });
}

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url;
  try { url = new URL(e.request.url); } catch (err) { return; }
  // 跨域（Supabase REST / Realtime 等）一律直连，不写缓存
  if (url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(caches.open(CACHE_NAME).then(function (cache) {
      return staleWhileRevalidateNav(cache, e.request);
    }));
    return;
  }
  // 音频：运行时 cache-first —— 命中直接返回（忽略 Search，兼容 Safari 的 Range 请求），
  // 未命中才回源并写入缓存；下载过的段落永久复用，换版本也会在 activate 里被迁移过来
  if (url.pathname.indexOf(VOICE_SEG) !== -1) {
    e.respondWith(caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(url.pathname, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return fetch(e.request).then(function (resp) {
          if (resp && resp.status === 200 && resp.type === 'basic') cache.put(url.pathname, resp.clone());
          return resp;
        }).catch(function () { return Response.error(); });
      });
    }));
    return;
  }
  e.respondWith(caches.open(CACHE_NAME).then(function (cache) {
    return swrStatic(cache, e.request);
  }));
});
