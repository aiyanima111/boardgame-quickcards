/* ============================================================
 * 规则数据层
 * 每个游戏 = 一个对象，统一放在 window.GAMES 中；
 * 卡片可带 modules（属于哪些扩展），条目可带 module（仅某扩展启用时显示）。
 * 加新桌游只需往 window.GAMES 里加对象，界面代码不用动。
 * ============================================================ */

window.GAMES = [
  {
    id: 'codenames',
    name: 'Codenames 行动代号',
    subtitle: '猜词 · 团队 · 派对',
    minPlayers: 4,
    maxPlayers: 8,
    duration: '15–30 分钟',
    accent: '#e8543f',
    roundLabel: '回合',
    hasHostOnly: true,

    /* 卡片顺序 = 玩家浏览顺序 */
    cards: [
      {
        id: 'resources',
        icon: '📚',
        title: '规则资料',
        subtitle: '规则书 · BGG · 出版社',
        type: 'resources',
        section: 'resources',
        group: '规则资料',
        links: [
          { icon: '🌐', title: 'BoardGameGeek · Codenames', desc: '评分、版本、规则文件与讨论区', url: 'https://boardgamegeek.com/boardgame/178900/codenames', tag: 'BGG' },
          { icon: '🏢', title: 'Czech Games Edition 官网', desc: '出版社与官方资源', url: 'https://czechgames.com/en/codenames/', tag: '官网' }
        ],
        localNote: '本地无单独规则书 PDF；中文规则以盒内说明书为准，本页速查卡据官方规则整理。'
      },
      {
        id: 'components',
        icon: '🧰',
        title: '组件清单',
        subtitle: '按人数同步需要的配件',
        type: 'components',
        section: 'setup',
        group: '按人数组件',
        items: [
          { tag: '共用', text: '25 张代号词卡摆成 5×5、卡片架、40 张密钥卡、1 支沙漏；红 / 蓝特工卡各 8 张、双面特工卡 1 张、中立卡 7 张、刺客卡 1 张，放在两位队长之间。' },
          { tag: '先手', text: '抽 1 张密钥卡插进卡架（任意一面朝上，不要挑），四边亮灯决定先手队；双面特工卡翻到先手颜色，先手队 9 张、后手队 8 张。' },
          { tag: '4–8', text: '标准局：分两队，每队选 1 名<span class="hl">队长</span>，其余为猜手；两队各至少 2 人，人数尽量均等。', minPlayers: 4, maxPlayers: 8 },
          { tag: '2', text: '双人变体：两人同队轮流当队长与猜手，按规则书双人模式由一人代管对方队伍并计分。', minPlayers: 2, maxPlayers: 2 },
          { tag: '3', text: '三人变体：一人固定当队长，另两人猜手并轮换；详见规则书三人模式。', minPlayers: 3, maxPlayers: 3 }
        ]
      },
      {
        id: 'setup',
        icon: '🎴',
        title: '开局设置',
        subtitle: '两分钟摆好',
        type: 'list',
        section: 'setup',
        group: '开局摆桌',
        items: [
          { tag: '01', text: '分成两队，每队选一名<span class="hl">队长</span>（Spymaster），只有队长能看颜色图。' },
          { tag: '02', text: '桌面摆出 <span class="hl">25 张词卡</span>，排成 5×5 网格。' },
          { tag: '03', text: '颜色分配：先手队 <span class="dot red"></span><b>9 张</b>，后手队 <span class="dot blue"></span><b>8 张</b>，刺客 <span class="dot black"></span><b>1 张</b>，中立 <span class="dot white"></span><b>7 张</b>。' },
          { tag: '04', text: '队长拿到本队颜色的密码图，其余人是<span class="hl">猜手</span>。' }
        ]
      },
      {
        id: 'tips',
        icon: '💡',
        title: '策略要点',
        subtitle: '给队长与猜手的几条建议',
        type: 'list',
        section: 'learn',
        group: '策略要点',
        items: [
          { tag: '1', text: '队长第一件事：先在密钥卡上找到<span class="hl">刺客</span>对应的词，出提示前过一遍会不会误伤。' },
          { tag: '2', text: '新手队长从「<span class="hl">2</span>」起步：稳稳吃下两个词、干净交出回合，比赌 4 更不容易翻车。' },
          { tag: '3', text: '猜手摸对后可以<span class="hl">主动收手</span>；次数用不完不浪费，摸错却会立刻结束回合，甚至帮对方推进。' },
          { tag: '4', text: '开局前花一分钟约定<span class="hl">谐音、组词、专有名词</span>算不算合法，避免现场扯皮。' }
        ]
      },
      {
        id: 'goal',
        icon: '🎯',
        title: '游玩目标',
        subtitle: '怎样算赢',
        type: 'goal',
        section: 'learn',
        group: '回合结束',
        headline: '先找齐己方全部词卡的一方获胜',
        points: [
          { label: '红队', value: '找齐 9 张红卡', cls: 'red' },
          { label: '蓝队', value: '找齐 8 张蓝卡', cls: 'blue' },
          { label: '危险', value: '翻到刺客立即判负', cls: 'black' },
          { label: '中立', value: '白卡不影响胜负', cls: 'white' }
        ]
      },
      {
        id: 'turnflow',
        icon: '🔄',
        title: '回合流程',
        subtitle: '一轮四步',
        type: 'steps',
        section: 'learn',
        group: '流程详解',
        steps: [
          { phase: 'STEP 1', title: '队长出提示', detail: '说一个提示词 + 一个数字，暗示场上有几张己方词卡。例如「水果 3」。' },
          { phase: 'STEP 2', title: '队友猜词', detail: '猜手可以猜「数字 + 1」张词卡（多出来的那张叫额外一猜）。' },
          { phase: 'STEP 3', title: '翻牌判定', detail: '猜中己方色 → 可继续猜；猜到对方色或白卡 → 回合结束；踩刺客 → 立即失败。' },
          { phase: 'STEP 4', title: '换队', detail: '轮到另一队队长出提示。先手队始终先开始。' }
        ]
      },
      {
        id: 'faq',
        icon: '❓',
        title: '常见问题 FAQ',
        subtitle: '点开看答案',
        type: 'faq',
        section: 'reference',
        group: 'FAQ',
        items: [
          { q: '猜满提示数字之后还能继续猜吗？', a: '可以。猜满数字且全中时，可选择再猜 1 次「额外一猜」，也可以随时主动收手。额外一猜猜错照样结束回合；踩到刺客则直接判负。' },
          { q: '提示词能不能说桌上还看得见的词？', a: '不能。提示不能是桌上任何仍可见的代号词，也不能说它的谐音或变体；已被盖住的词才解禁。' },
          { q: '猜到对方颜色的词算谁的？', a: '由队长把对方颜色的特工卡盖上去，等于帮对方推进 1 张，且本队回合立刻结束。' },
          { q: '沙漏是强制计时器吗？', a: '不是。谁想太久，任何人都可以翻沙漏催他在漏完前决定；想严格计时可另用官方 App。' }
        ]
      },
      {
        id: 'flow',
        icon: '🧭',
        title: '回合流程图',
        subtitle: '一眼看清顺序',
        type: 'flow',
        section: 'reference',
        group: '回合流程图',
        nodes: [
          { n: '1', title: '摆桌', sub: '5×5 词卡 · 队长看密钥卡' },
          { n: '2', title: '队长提示', sub: '一个词 + 一个数字' },
          { n: '3', title: '队友猜词', sub: '最多「数字 + 1」次' },
          { n: '4', title: '翻牌判定', sub: '猜中继续 / 猜错换边 / 刺客即负' },
          { n: '5', title: '换队', sub: '先找齐己方全部词卡获胜' }
        ],
        note: '两位队长坐同侧，其余猜手坐对面；队长除提示词外不能给任何暗示。'
      },
      {
        id: 'actions',
        icon: '⚡',
        title: '行动速查',
        subtitle: '队长能说什么',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        items: [
          { tag: '✓', text: '提示 = <span class="hl">一个词 + 一个数字</span>，数字代表相关的己方词卡数量。' },
          { tag: '✗', text: '不能说出词卡上的原词，也不能说它的<span class="hl">谐音或变体</span>。' },
          { tag: '✗', text: '不能用手势、声音、眼神暗示，也不能和队友<span class="hl">商量</span>。' },
          { tag: '✗', text: '队长本人<span class="hl">不能猜</span>；猜手也不能反过来给队长提示。' },
          { tag: '!', text: '每队队长每局可用一次「<span class="hl">0 提示</span>」：不限猜词数，但风险极高。' },
          { tag: '!', text: '翻到<span class="hl">对方颜色</span>的词卡 → 那张算对方得分，且本回合立刻结束。' }
        ]
      },
      {
        id: 'scoring',
        icon: '🏆',
        title: '得分与胜负',
        subtitle: '关键判定一览',
        type: 'list',
        section: 'learn',
        group: '回合结束',
        items: [
          { tag: '红', text: '红队找齐全部 <span class="hl">9 张红卡</span> → 红队获胜。' },
          { tag: '蓝', text: '蓝队找齐全部 <span class="hl">8 张蓝卡</span> → 蓝队获胜。' },
          { tag: '黑', text: '任何一队翻到 <span class="hl">刺客（黑卡）</span> → 该队当场判负。' },
          { tag: '白', text: '翻到中立卡 → 无事发生，但本回合结束。' },
          { tag: ' tip', text: '猜手翻到对方颜色的卡，等于<span class="hl">帮对方推进</span>，出提示时要格外小心。' }
        ]
      },
      {
        id: 'board',
        icon: '🗺️',
        title: '队长颜色图',
        subtitle: '仅主持人可见',
        type: 'spymaster',
        section: 'reference',
        group: '关键信息速查',
        hostOnly: true,
        note: '把主持人的手机/平板拿给自己看，别让猜手瞄到颜色。点「重新洗牌」可重开一局。'
      }
    ],

    /* 队长图生成用的词库（可随意增减） */
    wordPool: [
      '天空', '海洋', '森林', '山脉', '河流', '花朵', '太阳', '月亮',
      '星星', '云朵', '火焰', '冰雪', '雷电', '彩虹', '风暴', '沙漠',
      '岛屿', '桥梁', '城堡', '宝藏', '钥匙', '地图', '罗盘', '望远镜',
      '灯笼', '马车', '楼梯', '镜子', '时钟', '书本', '咖啡', '钢琴',
      '火箭', '齿轮', '羽毛', '珊瑚', '瀑布', '沙漠'
    ]
  },

  {
    id: 'dune-imperium',
    name: '沙丘：帝国',
    subtitle: '牌库构筑 · 工人放置 · 权谋',
    minPlayers: 1,
    maxPlayers: 4,
    duration: '60–120 分钟',
    accent: '#c4843a',
    roundLabel: '轮',
    hasHostOnly: false,
    modules: [
      { id: 'ix', label: '伊克斯崛起' },
      { id: 'immortality', label: '不朽之躯' }
    ],

    cards: [
      {
        id: 'resources',
        icon: '📚',
        title: '规则资料',
        subtitle: '规则书 · BGG · 出版社',
        type: 'resources',
        section: 'resources',
        group: '规则资料',
        links: [
          { icon: '🌐', title: 'BoardGameGeek · Dune: Imperium', desc: '评分、版本、官方 FAQ 与规则文件', url: 'https://boardgamegeek.com/boardgame/316549/dune-imperium', tag: 'BGG' },
          { icon: '🏢', title: 'Dire Wolf Digital 官网', desc: '出版社与游戏介绍', url: 'https://direwolfdigital.com/dune-imperium/', tag: '官网' }
        ],
        localNote: '本地规则书（不上传公开仓库）：rules/沙丘：帝国/ 下含基础版、伊克斯崛起、不朽之躯三本中文 PDF。'
      },
      {
        id: 'components',
        icon: '🧰',
        title: '组件清单',
        subtitle: '按人数同步需要的配件',
        type: 'components',
        section: 'setup',
        group: '按人数组件',
        items: [
          { tag: '共用', text: '主版图、门泰特标记、4 个派系结盟标记、帝国牌与密谋牌、储备区三叠、冲突牌库（4 张 3 级 + 5 张 2 级 + 1 张 1 级）、公共香料 / 宇宙索 / 水供应区。' },
          { tag: '每人', text: '领袖牌 1 张 + 10 张起始牌库、2 个特使放领袖牌上（第 3 个剑术大师放版图旁）、4 个影响力方块、12 个军队方块（取 3 个进军营）、1 水资源。' },
          { tag: '分数', text: '起始分数：<b>4 人局从 1 分起</b>，其余人数从 0 分起；战力 0；影响力方块各放 1 格。', minPlayers: 4, maxPlayers: 4 },
          { tag: '1–2', text: '单人或双人游戏需另按《哈葛尔家族说明书》设置劲敌（Automa）；双人也可按规则书改用自己的对抗规则。', minPlayers: 1, maxPlayers: 2 },
          { tag: '3–4', text: '常规对抗，随机决定起始玩家；冲突奖励 4 人局发到第三名，其余人数只发前两名。', minPlayers: 3, maxPlayers: 4 },
          { tag: '伊', module: 'ix', text: '伊克斯版图、18 块技术板块分 3 叠、巨贸联会覆盖板块、35 张帝国牌、17 张密谋牌、6 张领袖牌、每人 2 个无畏舰标记、运输舰记录条。' },
          { tag: '特', module: 'immortality', text: '贝尼·特莱拉版图与研究站覆盖板块、41 张帝国牌、26 张密谋牌、记录条第 4 格放 3 香料；每人 2 个特莱拉指示物 + 1 个家族原子标记，起始牌移出 3 张厄拉科斯、加入 3 张实验。' }
        ]
      },
      {
        id: 'setup',
        icon: '🎴',
        title: '开局设置',
        subtitle: '基础版 · 摆桌顺序',
        type: 'list',
        section: 'setup',
        group: '开局摆桌',
        items: [
          { tag: '01', text: '版图居中：放上<span class="hl">门泰特</span>标记与 4 个派系结盟标记；帝国牌洗匀翻开 <b>5 张</b>作供应区，密谋牌洗匀，储备区按「厄拉科斯使团 / 香料永流传 / 空间折叠」分三叠。' },
          { tag: '02', text: '冲突牌库：<b>4 张 3 级</b>垫底 → 随机 <b>5 张 2 级</b> → 随机 <b>1 张 1 级</b>，共 10 张；多余的不看、放回盒中。' },
          { tag: '03', text: '每人选 1 张<span class="hl">领袖</span>（首次建议只带 1 个图标的：保罗 / 拉班 / 梅农 / 伊尔班），拿 10 张起始牌库洗匀放领袖牌左侧。' },
          { tag: '04', text: '拿玩家配件：<b>2 个特使</b>放领袖牌上，第 3 个（剑术大师）放版图旁；分数 4 人局从 <b>1</b> 起、其余从 0 起，战力 0；4 个方块各放 1 格派系影响力，12 个方块当军队取 <b>3 个</b>进军营；拿 1 水资源。' },
          { tag: '05', text: '随机定起始玩家；公共供应区备好香料、宇宙索、水资源（用完后可自行代替，无数量上限）。' },
          { tag: '!', text: '单人或双人游戏需另按《哈葛尔家族说明书》设置劲敌。卡牌 text 与规则书冲突时，<span class="hl">以卡牌为准</span>。' }
        ]
      },
      {
        id: 'setup-addon',
        icon: '🧩',
        title: '扩展开局增量',
        subtitle: '按已开启的扩展叠加',
        type: 'list',
        section: 'setup',
        group: '开局摆桌',
        modules: ['ix', 'immortality'],
        items: [
          { tag: '伊', module: 'ix', text: '放<span class="hl">伊克斯版图</span>于右侧；18 块技术板块洗匀分 3 叠、每叠 6 块，翻开每叠顶块；巨贸联会覆盖板块盖住原兰兹拉德/巨贸联会位置。' },
          { tag: '伊', module: 'ix', text: '冲突牌库仍为 <b>1 张 1 级 + 5 张 2 级 + 4 张 3 级</b>；因新增冲突牌，设置后会多出 1 张 3 级，放回盒中、不要查看。' },
          { tag: '伊', module: 'ix', text: '洗入 35 张帝国牌、17 张密谋牌、6 张领袖牌；每人拿 <b>2 个无畏舰标记</b>，运输舰指示物放记录条最底端。' },
          { tag: '特', module: 'immortality', text: '放<span class="hl">贝尼·特莱拉版图</span>于帝国供应区与储备区上方，并用研究站覆盖板块盖住研究站；记录条第 4 格放 <b>3 香料</b>。' },
          { tag: '特', module: 'immortality', text: '洗入 41 张帝国牌、26 张密谋牌；起始牌库移出 <b>3 张沙漠星球厄拉科斯</b>、加入 <b>3 张实验</b>；每人拿 2 个特莱拉指示物（记录条与科研区各 1）与 1 个家族原子标记。' },
          { tag: '叠', module: ['ix', 'immortality'], text: '两个扩展按「先基础 → 伊克斯 → 不朽」依次叠加；若在伊克斯史诗模式中再加不朽之躯，把「控制香料」<span class="hl">直接放弃牌堆</span>，不替换起始牌。' }
        ]
      },
      {
        id: 'tips',
        icon: '💡',
        title: '策略要点',
        subtitle: '给新玩家的几条建议',
        type: 'list',
        section: 'learn',
        group: '策略要点',
        items: [
          { tag: '1', text: '特使回合先算<span class="hl">费用与需求</span>再拿效果：位置费用必须在拿到任何效果之前付清。' },
          { tag: '2', text: '冲突区有军队 / 战斗单位才能打<span class="hl">战斗密谋牌</span>；战力 0 拿不到任何奖励，别白送兵进去。' },
          { tag: '3', text: '派系影响力到 <b>2</b> 立即 +1 VP，到 <b>4</b> 上记录条并抢结盟标记；跌破 2 会掉分，4 点的记录条奖励不退回。' },
          { tag: '4', text: '招募点数不跨轮，买到的牌<span class="hl">直接进弃牌堆</span>；本轮洗不到就别硬堆招募。' },
          { tag: '5', text: '卡牌 text 与规则书冲突时<span class="hl">以卡牌为准</span>；音言封锁的位置连渗透也进不去。' }
        ]
      },
      {
        id: 'goal',
        icon: '🎯',
        title: '胜利条件',
        subtitle: '何时结束 · 怎么算赢',
        type: 'goal',
        section: 'learn',
        group: '回合结束',
        headline: '轮次结束时达到 10 胜利点数，或冲突牌库抽空',
        points: [
          { label: '10 点', value: '达到即触发游戏结束', cls: 'red' },
          { label: '牌库空', value: '冲突牌库抽空即结束', cls: 'blue' },
          { label: '终局', value: '先打终局密谋牌，再比分数', cls: 'black' },
          { label: '平手', value: '香料→宇宙索→水→军营军队', cls: 'white' },
          { label: '史诗', value: '伊克斯史诗模式目标 12 点', cls: 'red', module: 'ix' },
          { label: '长局', value: '不朽之躯变体目标 22 点', cls: 'blue', module: 'immortality' }
        ]
      },
      {
        id: 'round',
        icon: '🔄',
        title: '一轮五阶段',
        subtitle: '阶段 1 → 5',
        type: 'steps',
        section: 'learn',
        group: '流程详解',
        steps: [
          { phase: '阶段 1', title: '轮次开始', detail: '从冲突牌库顶揭示 1 张新冲突牌；每位玩家从牌库抽 5 张牌作手牌。' },
          { phase: '阶段 2', title: '玩家回合', detail: '从起始玩家顺时针，每人做若干<span class="hl">特使回合</span>再做 1 个<span class="hl">揭示回合</span>；揭示后跳过本阶段余下回合。可随时打阴谋密谋牌。' },
          { phase: '阶段 3', title: '战斗', detail: '冲突区有军队/战斗单位的玩家依次打战斗密谋牌（可跳过，全员连续跳过即结算）；按战力分第一/二/三名发奖；军队回供应区、战力归 0。' },
          { phase: '阶段 4', title: '造物主', detail: '大平原、哈戈盆地、帝国盆地若无任何特使，各从公共供应区拿 1 香料囤积（已有则叠放）。' },
          { phase: '阶段 5', title: '召回', detail: '收回所有特使与门泰特，起始玩家标记顺延给下一位；若 10 VP 或冲突牌库空，则进入游戏结束。' }
        ]
      },
      {
        id: 'envoy',
        icon: '🏛️',
        title: '特使回合',
        subtitle: '打牌 → 派人 → 拿效果',
        type: 'steps',
        section: 'learn',
        group: '流程详解',
        steps: [
          { phase: 'STEP 1', title: '打 1 张牌', detail: '正面打出，选卡上<span class="hl">一个特使图标</span>，把领袖牌上一名特使派到同图标且无人占据的版图位置。' },
          { phase: 'STEP 2', title: '付费用 / 满足需求', detail: '位置费用必须在拿到任何效果<span class="hl">之前</span>支付；特殊需求如泰布穴地需 2 点弗雷曼影响力。' },
          { phase: 'STEP 3', title: '结算效果', detail: '位置效果 + 卡牌特使效果 + 派系位置 +1 影响力，顺序自选；此回合<span class="hl">不执行</span>卡牌的揭示效果区。' },
          { phase: 'STEP 4', title: '部署（战斗位置）', detail: '派往战斗位置时，可部署本回合征兵的全部 + 军营额外至多 <b>2 个战斗单位</b>到冲突区；非战斗位置不能部署，征兵进军营。' }
        ]
      },
      {
        id: 'reveal',
        icon: '🃏',
        title: '揭示回合',
        subtitle: '收尾 · 买牌 · 设战力',
        type: 'steps',
        section: 'learn',
        group: '流程详解',
        steps: [
          { phase: 'STEP 1', title: '揭示全部手牌', detail: '公开剩余手牌，执行其揭示效果；此前特使回合打出的牌不执行揭示效果。' },
          { phase: 'STEP 2', title: '花招募点数买牌', detail: '买帝国供应区 5 张或储备区「厄拉科斯使团 / 香料永流传」；新牌<span class="hl">直接进弃牌堆</span>；招募点数不跨轮，用完即弃。' },
          { phase: 'STEP 3', title: '设置战力', detail: '冲突区每支军队 <b>2 点</b> + 揭示的每个剑刃 <b>1 点</b>；冲突区若无军队，战力立即为 <b>0</b>；超过 20 用指示物翻面记录。' },
          { phase: 'STEP 4', title: '清理', detail: '本轮特使回合与揭示回合打出的全部卡牌进弃牌堆；本阶段之后不再行动。' }
        ]
      },
      {
        id: 'faq',
        icon: '❓',
        title: '常见问题 FAQ',
        subtitle: '点开看答案',
        type: 'faq',
        section: 'reference',
        group: 'FAQ',
        items: [
          { q: '一局什么时候结束？', a: '任一玩家达到 10 VP 或冲突牌库抽空即触发结束；先打完终局密谋牌，再比最终分数。平局依次比香料、宇宙索、水、军营里的军队。' },
          { q: '新买的牌什么时候能用到？', a: '买牌时直接进弃牌堆，本轮不会进手牌；招募点数也不跨轮，轮末弃掉。' },
          { q: '并列第一怎么发冲突奖励？', a: '并列第一无人获胜，所有并列者拿第二栏（4 人局其余人仍争第三）；并列第二都拿第三栏；战力 0 者不拿奖。' },
          { q: '战斗结束后军队去哪？', a: '冲突区所有军队回个人供应区（不是军营），所有战力指示物归 0。' },
          { q: '一回合能打几张特使牌？', a: '特使回合可以连续打多张牌、派多名特使，但每人一回合只做 1 个揭示回合；揭示之后本阶段余下回合跳过。' }
        ]
      },
      {
        id: 'flow',
        icon: '🧭',
        title: '回合流程图',
        subtitle: '一眼看清顺序',
        type: 'flow',
        section: 'reference',
        group: '回合流程图',
        nodes: [
          { n: '1', title: '轮次开始', sub: '揭示 1 张新冲突牌；每人抽 5 张' },
          { n: '2', title: '玩家回合', sub: '若干特使回合 + 1 次揭示回合' },
          { n: '3', title: '战斗', sub: '打战斗密谋 → 按战力发奖 → 军队回供应区' },
          { n: '4', title: '造物主', sub: '三个大盆地无特使则各囤 1 香料' },
          { n: '5', title: '召回', sub: '收回特使与门泰特，起始玩家顺延' }
        ],
        note: '达到 10 VP 或冲突牌库抽空时，在召回阶段进入终局：先打终局密谋牌，再比总分。'
      },
      {
        id: 'combat',
        icon: '⚔️',
        title: '战斗与奖励',
        subtitle: '战力 · 平局 · 控制地点',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        items: [
          { tag: '1', text: '战力最高者拿冲突牌<span class="hl">第一栏</span>，第二拿第二栏，4 人局第三拿第三栏；战力 <b>0</b> 者不获任何奖励。' },
          { tag: '=', text: '并列第一：<span class="hl">无人获胜</span>，全部平局者拿第二栏（4 人时其余人仍争第三）；并列第二都拿第三栏；并列第三无奖。' },
          { tag: '密', text: '只有冲突区有军队/战斗单位才能打<span class="hl">战斗密谋牌</span>；打牌导致军队或战力变化时立即调整指示物。「赢得冲突时」的牌在结算后由胜者决定。' },
          { tag: '旗', text: '奖励含<span class="hl">控制地点</span>时放控制标记：厄拉奇恩 / 迦太格城给控制者 1 宇宙索，帝国盆地给 1 香料（任何人派特使去都触发）；对应冲突牌翻开时控制者可从供应区部署 1 军队（防御奖励）。' },
          { tag: '收', text: '结算后，冲突区军队回<span class="hl">个人供应区</span>（不是军营），所有战力指示物归 0。' }
        ]
      },
      {
        id: 'factions',
        icon: '🤝',
        title: '派系与结盟',
        subtitle: '四大派系 · 影响力阈值',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        items: [
          { tag: '4', text: '皇帝、宇航公会、贝尼·杰瑟里特姐妹会、弗雷曼人；派特使去对应派系位置即 <b>+1 影响力</b>。' },
          { tag: '2', text: '达到 <span class="hl">2 点</span> → 立即 <b>+1 VP</b>；之后跌破 2 点则失去这 1 点。' },
          { tag: '4+', text: '达到 <span class="hl">4 点</span> → 获得记录条奖励（跌破不退回）；首位到 4 点还拿<span class="hl">结盟标记</span>与其 VP，之后被更高影响力者超过则转移。' },
          { tag: '图', text: '7 种特使图标：皇帝 / 宇航公会 / 姐妹会 / 弗雷曼人 / 兰兹拉德 / 城市 / 香料贸易。' }
        ]
      },
      {
        id: 'board',
        icon: '🗺️',
        title: '版图位置速查',
        subtitle: '⚔ = 战斗位置，可部署军队',
        type: 'table',
        section: 'reference',
        group: '关键信息速查',
        columns: ['位置', '图标 / 条件', '效果'],
        rows: [
          { cells: ['厄拉奇恩', '城市 ⚔', '征兵1、抽1牌；控制者+1宇宙索'] },
          { cells: ['迦太格城', '城市 ⚔', '征兵1、抽1密谋；控制者+1宇宙索'] },
          { cells: ['共谋', '皇帝 · 4香料', '+1皇帝影响力；5宇宙索、征兵2、抽1密谋'] },
          { cells: ['财富', '皇帝', '+1皇帝影响力、2宇宙索'] },
          { cells: ['空间折叠', '宇航公会', '+1宇航公会影响力；取1张空间折叠牌'] },
          { cells: ['远航机', '宇航公会 ⚔ · 6香料', '+1宇航公会影响力；征兵5、2水'] },
          { cells: ['秘密', '姐妹会', '+1姐妹会影响力；抽1密谋，持≥4密谋的对手各交1张'] },
          { cells: ['育种计划', '姐妹会 · 2香料', '+1姐妹会影响力；销毁1牌抽2牌'] },
          { cells: ['善战勇士', '弗雷曼 ⚔ · 1水', '+1弗雷曼影响力；征兵2'] },
          { cells: ['蒸馏服', '弗雷曼 ⚔', '+1弗雷曼影响力；1水'] },
          { cells: ['泰布穴地', '城市 ⚔ · 需2弗雷曼', '征兵1、1水'] },
          { cells: ['大平原', '香料贸易 ⚔ · 2水', '3香料 + 本位置囤积香料'] },
          { cells: ['哈戈盆地', '香料贸易 ⚔ · 1水', '2香料 + 本位置囤积香料'] },
          { cells: ['帝国盆地', '香料贸易 ⚔', '1香料 + 囤积香料；控制者+1香料'] },
          { cells: ['缔约', '香料贸易', '3宇宙索'] },
          { cells: ['出售美琅脂', '香料贸易 · 2–5香料', '每1香料换1宇宙索；同回合仅一次'] },
          { cells: ['辩论厅', '兰兹拉德', '征兵1；揭示回合有特使在此额外+1招募'] },
          { cells: ['门泰特', '兰兹拉德 · 2宇宙索', '抽1牌；雇门泰特作本轮额外特使'] },
          { cells: ['部队集结', '兰兹拉德 · 4宇宙索', '征兵4'] },
          { cells: ['最高委员会', '兰兹拉德 · 5宇宙索', '每局限1次；之后每揭示回合+2招募'] },
          { cells: ['研究站', '城市 ⚔ · 2水', '抽3牌（不朽之躯启用时改用新版）'] },
          { cells: ['剑术大师', '兰兹拉德 · 8宇宙索', '每局限1次；获得第3名特使'] },
          { cells: ['星际运输', '宇航公会 · 需2宇航公会', '移动或召回运输舰 2 次'], module: 'ix' },
          { cells: ['走私', '香料贸易', '1宇宙索，移动或召回运输舰 1 次'], module: 'ix' },
          { cells: ['无畏舰', '兰兹拉德 · 3宇宙索', '雇1无畏舰，并/或获得技术'], module: 'ix' },
          { cells: ['技术交流', '兰兹拉德', '以 -1 折扣获得技术，或放1中间人；揭示回合额外+1招募'], module: 'ix' },
          { cells: ['研究站（新）', '城市 ⚔ · 3水', '抽2牌、科研2次'], module: 'immortality' }
        ]
      },
      {
        id: 'icons',
        icon: '🔤',
        title: '图标与关键词',
        subtitle: '基础 + 已开启扩展',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        items: [
          { tag: '招', text: '<span class="hl">招募点数</span>：用于买牌，不跨轮；新买的牌先进弃牌堆。' },
          { tag: '兵', text: '<span class="hl">征兵</span>：从供应区取 1 军队进军营；若本回合派往战斗位置可直接部署。' },
          { tag: '剑', text: '<span class="hl">剑刃</span>：揭示回合每 1 个 +1 战力。' },
          { tag: '印', text: '<span class="hl">印戒</span>：特使回合打出印戒牌时，发动领袖右侧印戒能力。' },
          { tag: '门', text: '<span class="hl">门泰特</span>：本轮额外特使，从兰兹拉德对应位置雇用，召回阶段放回。' },
          { tag: '音', text: '<span class="hl">音言</span>：用控制标记封锁一个位置至下个回合开始，阻止对手派人（含魁萨茨·哈德拉克）。' },
          { tag: '毁', text: '<span class="hl">销毁</span>：移出本局；除作为费用外均为可选。' },
          { tag: '技', module: 'ix', text: '<span class="hl">获得技术</span>：执行技术图标后选三叠顶块之一、付香料公开持有、翻开下一块。' },
          { tag: '折', module: 'ix', text: '<span class="hl">技术折扣</span>：图标左上角 -1/-2，同次不叠加；<span class="hl">中间人</span>可与之叠加，费用最低为 0。' },
          { tag: '运', module: 'ix', text: '<span class="hl">运输舰</span>：推进一格，或召回底端领取经过的所有奖励。' },
          { tag: '弃', module: 'ix', text: '<span class="hl">弃置 / 卸除</span>：弃 1 张非密谋手牌；带卸除的揭示效果在揭示、弃置、销毁时都会触发。' },
          { tag: '渗', module: 'ix', text: '<span class="hl">渗透</span>：可无视对手已在该位置的特使派人，不能无视音言，也不能渗透自己。' },
          { tag: '科', module: 'immortality', text: '<span class="hl">科研</span>：科研指示物向右推进（多为右上/右下二选一），到达新位置立即拿效果。' },
          { tag: '基', module: 'immortality', text: '<span class="hl">基因样本</span>：2 个方块放再生箱，用于支付特莱拉牌与效果；随时可取回他用。' },
          { tag: '特', module: 'immortality', text: '<span class="hl">特莱拉</span>：记录条指示物向右推进一格，到达奖励格立即领取。' },
          { tag: '造', module: 'immortality', text: '<span class="hl">基因图标</span>：科研到达对应竖排后相关卡牌效果才生效；单基因可把特莱拉牌放牌库顶，双基因后科研改为抽 1 牌。' }
        ]
      },
      {
        id: 'ix',
        icon: '⚙️',
        title: '伊克斯崛起',
        subtitle: '技术 · 运输舰 · 无畏舰 · 史诗',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        modules: ['ix'],
        items: [
          { tag: '技', text: '<span class="hl">技术板块</span>：18 块分 3 叠，执行技术图标可选三叠顶块之一、付香料后公开持有；数量无上限，拿完不补。部分板块每轮限一次：执行时翻面，阶段 1 翻回。' },
          { tag: '折', text: '<span class="hl">折扣与中间人</span>：技术折扣（图标左上角 -1/-2）同次不叠加；技术交流放下的中间人可叠加，获得板块时收回任意数量、每个减 1 香料。' },
          { tag: '运', text: '<span class="hl">运输舰记录条</span>：执行图标二选一——推进一格，或召回底端并按任意顺序领取经过的奖励：①立即获技术（含 -2 折扣）②征兵 2 次 + 任意 1 影响力 ③<b>5 宇宙索分红</b>（其他对手各 +1）或 <b>2 香料</b>。' },
          { tag: '无', text: '<span class="hl">无畏舰</span>：每人同时至多 <b>2 艘</b>；每艘 3 战力，且即使冲突区无其他军队，战力也不为 0、剑刃与战斗密谋照常生效；败则回军营，胜则须控制厄拉奇恩/迦太格城/帝国盆地之一至下个战斗阶段结束。' },
          { tag: '词', text: '<span class="hl">战斗单位</span>＝军队或无畏舰；基础规则中写「军队」的效果对无畏舰不生效。「分红」给 5 宇宙索、其余对手各 1。' },
          { tag: '史', text: '<span class="hl">史诗模式</span>：目标 <b>12 VP</b>；冲突库改为 5 张 3 级上盖 5 张 2 级；起始牌移出 1 张厄拉科斯、换入「控制香料」；每人抽 1 张密谋牌、军营初始 5 支军队。' }
        ]
      },
      {
        id: 'immortality',
        icon: '🧬',
        title: '不朽之躯',
        subtitle: '科研 · 特莱拉 · 改造 · 原子标记',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        modules: ['immortality'],
        items: [
          { tag: '科', text: '<span class="hl">科研区域</span>：执行科研图标向右推进（多数有右上/右下两选，不可左或直上直下），到达新格立即拿效果；单基因竖排后可将新获特莱拉牌放牌库顶，双基因竖排后科研改为<span class="hl">抽 1 张牌</span>。' },
          { tag: '条', text: '<span class="hl">特莱拉记录条</span>：执行特莱拉图标右移一格，到奖励格立即领取；到达 <b>2 VP</b> 格时 +2 VP，首位到达者另拿设置时放的 <b>3 香料</b>。' },
          { tag: '样', text: '<span class="hl">基因样本与特莱拉牌</span>：获得样本图标＝2 方块放再生箱；供应区常驻 3 张特莱拉牌与「再生军队」（付费二选一：征兵 3 次，或推进记录条，不拿牌）；用<span class="hl">基因样本</span>而非招募点数买牌，新牌进弃牌堆。' },
          { tag: '改', text: '<span class="hl">改造</span>：特使回合须<b>正好打出 2 张牌</b>（2 张改造，或 1 改造 + 1 非改造）；任选其一上的特使图标派 <b>1 名特使</b>，两张牌的特使效果与版图效果全拿、顺序自选；一同打出的牌互为「被改造」，可触发额外效果。' },
          { tag: '原', text: '<span class="hl">家族原子标记</span>：每局一次，销毁自己的家族原子标记，立即清空帝国牌供应区全部卡牌，再从帝国牌库补满。' },
          { tag: '变', text: '<span class="hl">长局变体</span>：可改目标为 22 VP（5 人局每人从 1 起、目标 21 VP），让牌库有更多时间成长。' }
        ]
      }
    ]
  },

  {
    id: 'greenwood',
    name: '苍林秘境 Greenwood',
    subtitle: '行动选择 · 版图移动 · 潜伏救援',
    minPlayers: 1,
    maxPlayers: 4,
    duration: '40–160 分钟',
    accent: '#3f7d4a',
    roundLabel: '轮',
    hasHostOnly: false,
    modules: [
      { id: 'clans', label: '氏族模式' }
    ],

    cards: [
      {
        id: 'resources',
        icon: '📚',
        title: '规则资料',
        subtitle: '规则书 · BGG · 出版社',
        type: 'resources',
        section: 'resources',
        group: '规则资料',
        links: [
          { icon: '🌐', title: 'BoardGameGeek · Greenwood', desc: '评分、版本、规则文件与讨论区', url: 'https://boardgamegeek.com/boardgame/469383/greenwood', tag: 'BGG' },
          { icon: '🏢', title: 'Capstone Games 官网', desc: '英文版出版社', url: 'https://capstonegames.com/', tag: '官网' },
          { icon: '🏢', title: 'Feuerland Spiele 官网', desc: '德文版出版社', url: 'https://feuerland-spiele.de/', tag: '官网' }
        ],
        localNote: '本地规则书（不上传公开仓库）：rules/苍林秘境/Greenwood-Rules_EN_Capstone_V1-1_web_2.pdf（英文 Capstone 版）。'
      },
      {
        id: 'components',
        icon: '🧰',
        title: '组件清单',
        subtitle: '按人数同步需要的配件',
        type: 'components',
        section: 'setup',
        group: '按人数组件',
        items: [
          { tag: '共用', text: '图板（昼夜两面任选，效果相同）、55 张基础同伴牌、5 张威胁牌（第 I 轮 1 张明放，第 II / III 轮各 2 张暗放）、高塔标记 I / II / III（I、II 轮各 1 个，III 轮 2 个）。' },
          { tag: '共用', text: '被囚生物按 A 小型 / B 大型分两叠，各随机翻 1 只；供应区备好远足标记、获救生物、光精灵、威胁指示物、知识、守护标记；黄昏标记先放基本板旁。' },
          { tag: '每人', text: '基本板 1 块（氏族模式换氏族板）、潜艇 1 艘（首局建议「0」号）、按板色 2 个能量 + 1 个间谍放板上、另 2 个能量 + 1 个间谍放供应区、力量 / 寻路标记各 1、分数标记放 5 分起点、原初之灵立绘。' },
          { tag: '手牌', text: '每人抽 6 张，选 1 张面朝上放同伴区当起始同伴，剩 <b>5 张</b>为起始手牌；见过「琥珀灵」的人当起始玩家。' },
          { tag: '1', text: '单人按 2 人设置，另一位是「假想玩家」：只拿 1 块基本板和 <b>3 个能量标记</b>，不需要其他标记。', minPlayers: 1, maxPlayers: 1 },
          { tag: '2–4', text: '每人各拿一套个人配件与潜艇；归返时起始玩家标记交给左边玩家。', minPlayers: 2, maxPlayers: 4 },
          { tag: '氏', module: 'clans', text: '每人抽 1 张氏族牌定参战氏族，拿对应氏族板替换基本板、氏族标记与远古法术；把在场氏族全部同伴牌 + 所有无氏族归属同伴牌一起洗成牌库。起始同伴上放 1 个远足标记。' },
          { tag: '配', module: 'clans', text: '酿酒大师局每人另拿 1 个药水架 + 5 瓶药水；飞鸟学者局每人 5 本年鉴；自由思想者洗匀魔法物品，根须反叛者摆出罗盘，菌菇海盗摆出补给；喵拟族不拿专属配件。' }
        ]
      },
      {
        id: 'setup',
        icon: '🎴',
        title: '开局设置',
        subtitle: '基础版 · 摆桌顺序',
        type: 'list',
        section: 'setup',
        group: '开局摆桌',
        items: [
          { tag: '01', text: '只拿右下角带<span class="hl">基础游戏图标</span>的 55 张同伴牌，洗匀面朝下放图板旁，留出弃牌堆位置。' },
          { tag: '02', text: '图板居中，昼夜两面任选（除插画外完全相同）。见过「琥珀灵」的人当起始玩家，拿起始玩家标记。' },
          { tag: '03', text: '威胁牌共 5 张：第 I 轮 1 张<span class="hl">面朝上</span>，第 II、III 轮各 2 张面朝下；首局按 1→5 的顺序放，其余放回盒内。' },
          { tag: '04', text: '高塔标记 I / II / III 洗匀：第 I、II 轮的空位各随机面朝下放 1 个，第 III 轮放 2 个，其余放回盒内。' },
          { tag: '05', text: '被囚生物按 <b>A 小型 / B 大型</b>分两叠放灰色标记位，各随机翻 1 只；远足标记、获救生物、光精灵、威胁指示物、知识放到供应区。' },
          { tag: '06', text: '每人随机拿 1 张基本板（氏族模式改用氏族板）；选一艘潜艇放旁边（首局建议「0」号，难度最低）。' },
          { tag: '07', text: '按基本板颜色拿 <b>2 个能量标记 + 1 个间谍</b>放到指定格；<span class="hl">黄昏标记先放在基本板旁</span>，其余 2 个能量和 1 个间谍放供应区。' },
          { tag: '08', text: '力量标记放力量轨道起始格（让左侧图标可见），寻路标记放寻路轨道起点（左侧图标可见），魔力标到 0；原初之灵立绘放图板起始格，分数标记放分数轨道上红框标出的 5 分格（起点）。' },
          { tag: '09', text: '守护标记放威胁旁的指定格；按当前威胁牌的触发器，拿 1 个对应的<span class="hl">威胁指示物</span>放在基本板右侧。' },
          { tag: '10', text: '每人抽 6 张，选 1 张面朝上放同伴区当同伴，剩 <b>5 张</b>为起始手牌。' },
          { tag: '氏', module: 'clans', text: '氏族模式：从起始玩家起顺时针每人抽 1 张氏族牌，抽到的氏族本局参战；把<span class="hl">在场氏族的全部同伴牌</span>（含带氏族标记的）和<span class="hl">所有无氏族归属的同伴牌</span>（能量格无图标）一起洗成牌库。接着在起始同伴上放 1 个远足标记。' },
          { tag: '喵', module: 'clans', text: '喵拟族没有自己的同伴牌，也不往牌库里加牌；它参战时只用其他在场氏族的同伴牌。' },
          { tag: '古', module: 'clans', text: '把参战氏族的<span class="hl">远古法术</span>放到图板「标准法术」下方；4 人局且没有喵拟族时，用盖住第 1 格的「保持警觉」。' },
          { tag: '塔', module: 'clans', text: '高塔标记全部加入第 I / II 轮来抽；自由思想者参战洗匀魔法物品，根须反叛者摆出罗盘，菌菇海盗摆出补给。' },
          { tag: '板', module: 'clans', text: '每人拿所选氏族的氏族板，正面朝上插进基本板左下角缺口替换原板；酿酒大师局每人另拿 1 个药水架 + 5 瓶药水，飞鸟学者局每人拿 5 本年鉴。' }
        ]
      },
      {
        id: 'tips',
        icon: '💡',
        title: '策略要点',
        subtitle: '给新玩家的几条建议',
        type: 'list',
        section: 'learn',
        group: '策略要点',
        items: [
          { tag: '1', text: '只有 <b>3 轮</b>，结束比想象中快：出发阶段把魔力花在<span class="hl">移除远足标记</span>上，往往比硬凑法术更划算。' },
          { tag: '2', text: '黎明每个未用的能量与间谍各得 <b>1 分</b>；第 3 轮留着不用，有时比冒险行动更稳。' },
          { tag: '3', text: '间谍能复制对手同伴的能力，且<span class="hl">不给对方加分</span>（氏族模式带装备 / 灵感时才给 2 分），是低成本跟车的钥匙。' },
          { tag: '4', text: '行动前先看<span class="hl">本轮威胁触发器</span>：冥界法球、暗月、刺骨之风都会改变学习 / 移动 / 高塔的收益。' },
          { tag: '5', text: '潜艇拼放兼顾<span class="hl">即时奖励</span>与完成奖励；金蜂鸟占 2 格，提前留好位置。' }
        ]
      },
      {
        id: 'goal',
        icon: '🎯',
        title: '游戏目标',
        subtitle: '三个夜晚 · 分数最高者胜',
        type: 'goal',
        section: 'learn',
        group: '回合结束',
        headline: '3 轮（三个夜晚）结束后，分数最高的玩家获胜',
        points: [
          { label: '救援', value: '获救生物按标记上的分数计分', cls: 'red' },
          { label: '寻路', value: '沿寻路轨道前进拿加分', cls: 'blue' },
          { label: '力量', value: '力量轨道末格的奖励', cls: 'white' },
          { label: '黎明', value: '每个未用能量 / 间谍各 1 分', cls: 'black' },
          { label: '平局', value: '比获救生物数，再比潜艇顶部被囚生物', cls: 'white' }
        ]
      },
      {
        id: 'round',
        icon: '🔄',
        title: '一轮流程',
        subtitle: '黄昏 → 出发 → 深夜 → 黎明 → 归返',
        type: 'steps',
        section: 'learn',
        group: '流程详解',
        steps: [
          { phase: '阶段 1', title: '黄昏阶段（同时）', detail: '第 1 轮把黄昏标记放到任一黄昏效果上，之后每轮移到另一个效果；执行除标记所在以外的 <b>2 个</b>可见效果。' },
          { phase: '阶段 2', title: '出发阶段（同时）', detail: '每个魔力可移除 1 个远足标记或施放法术；不必全花，<span class="hl">本阶段获得的魔力不能用</span>。' },
          { phase: '阶段 3', title: '深夜阶段（轮流）', detail: '从起始玩家起顺时针，轮到你时用 1 个能量 / 间谍 / 远足标记行动，或弃权；弃权后本阶段不再行动。' },
          { phase: '阶段 4', title: '黎明阶段', detail: '每个未用的能量标记和未用的间谍各得 <b>1 分</b>；酿酒大师在场时还有「掠夺药水架」。第三轮在这里结束游戏。' },
          { phase: '轮间', title: '归返（同时）', detail: '收回能量、放回间谍、换高塔标记、翻开新威胁、调整手牌（可任意弃；少于 5 张抽到 5，正好 5 张不动，多于 5 张弃到 5），起始玩家标记交给左边玩家。' }
        ]
      },
      {
        id: 'dusk',
        icon: '🌆',
        title: '黄昏阶段',
        subtitle: '同时进行 · 标记放哪就不做哪',
        type: 'list',
        section: 'learn',
        group: '流程详解',
        items: [
          { tag: '标', text: '第 1 轮：黄昏标记放到任一黄昏效果上；之后每轮移到<span class="hl">另一个</span>效果（第 3 轮可以放回第 1 轮那个）。' },
          { tag: '选', text: '执行 3 个可见效果中除标记所在以外的 2 个，顺序任意；不想做的直接跳过，视为放弃。' },
          { tag: '①', text: '<span class="hl">出 1 位同伴</span>：手牌面朝上放到基本板同伴区空位；原初之灵所在格也算被占。' },
          { tag: '②', text: '<span class="hl">生成魔力</span>：弃 1 张手牌，魔力 +1（上限 5）。' },
          { tag: '③', text: '<span class="hl">守护同伴</span>：把 1 个守护标记放到没有标记的威胁上，<b>立即</b>拿该威胁的守护奖励；若这是你最后一个未受保护的该触发器威胁，把威胁指示物放回供应区。' },
          { tag: '③+', text: '守护标记已全部用完：可把 1 个已放标记移到另一个无标记的威胁上，之后不再受原威胁保护；必要时把指示器放回供应区。' },
          { tag: '④', text: '<span class="hl">强化同伴</span>：力量标记在力量轨道上前进 1 格。' }
        ]
      },
      {
        id: 'departure',
        icon: '🌅',
        title: '出发阶段',
        subtitle: '魔力能做什么 · 什么算法术',
        type: 'list',
        section: 'learn',
        group: '流程详解',
        items: [
          { tag: '×1', text: '每个魔力二选一：<span class="hl">移除远足标记</span>（从同伴上拿回供应区）或<span class="hl">施放法术</span>；可多次移除。' },
          { tag: '!', text: '不必花光魔力；没有魔力就什么都不做；本阶段获得的魔力<span class="hl">不能在本阶段使用</span>。' },
          { tag: '呼', text: '标准法术·<span class="hl">呼救</span>：抽 1 张牌，得 1 分。图板上可无限施放。' },
          { tag: '守', text: '标准法术·<span class="hl">守望</span>：弃 1 张手牌，得 1 寻路。图板上可无限施放。' },
          { tag: '伴', text: '<span class="hl">同伴法术</span>：本阶段每张同伴牌限 1 次，不放任何标记；仅限基本板上的同伴（能量格或原初之灵上方）。' },
          { tag: '能', text: '深夜用能量标记激活同伴时，可<span class="hl">先、后或同时</span>施放其法术；用间谍复制时同样可施放该同伴的法术。' },
          { tag: '限', text: '远足标记所在格没有同伴法术；只有远足标记、没放同伴时，不能施放该同伴的法术。' },
          { tag: '古', module: 'clans', text: '<span class="hl">远古法术</span>（任意氏族）：本阶段限 1 次，即使有多个魔力也最多施放 1 个。' }
        ]
      },
      {
        id: 'night',
        icon: '🌙',
        title: '深夜阶段',
        subtitle: '轮流用标记 · 直到全员弃权',
        type: 'list',
        section: 'learn',
        group: '流程详解',
        items: [
          { tag: '序', text: '从起始玩家起顺时针轮流；轮到你时用 1 个标记或弃权，然后换下一位；<span class="hl">弃权后本阶段不再行动</span>，全员弃权进入黎明。' },
          { tag: '能', text: '<span class="hl">能量标记</span>：放到自己某位同伴（或原初之灵）上方的能量格，使用该同伴的能力；该同伴上尚不能有能量或远足标记。' },
          { tag: '间', text: '<span class="hl">间谍</span>：放到其他玩家基本板某同伴的能量格，或无标记的原初之灵格，使用其能力；该同伴须无能量标记、间谍格须空，且不能选自己。' },
          { tag: '远', text: '<span class="hl">远足标记</span>：放到自己一位同伴上（无能量 / 远足标记，且不是原初之灵），执行一次森林行动。' },
          { tag: '段', text: '能力分多段：各段<span class="hl">顺序任意、可跳段</span>；有费用的段先付再拿效果；开始新段后不能回头；段内个别效果可省略，但不能付了钱不拿效果。' },
          { tag: '限', text: '原初之灵也算同伴，但<span class="hl">只能用能量标记</span>激活；每个原初之灵每轮最多被 2 个间谍使用。' }
        ]
      },
      {
        id: 'dawn',
        icon: '🌅',
        title: '黎明阶段',
        subtitle: '清点未用标记 · 第三轮到此结束',
        type: 'list',
        section: 'learn',
        group: '流程详解',
        items: [
          { tag: '分', text: '每个<span class="hl">未用掉的能量标记</span>和<span class="hl">未用掉的间谍</span>各得 <b>1 分</b>。' },
          { tag: '药', module: 'clans', text: '掠夺药水架（仅酿酒大师在场）：药水架上还有药水时，可任意喝下其中几瓶，按「药水效果」执行；喝掉的药水从架上弃置，空出的格子留空即可。' },
          { tag: '终', text: '第 3 轮的黎明阶段结束后<span class="hl">游戏结束</span>，此时结算最终分数。' }
        ]
      },
      {
        id: 'forest',
        icon: '🌲',
        title: '森林行动',
        subtitle: '放标记 → 移动 → 执行终点行动',
        type: 'steps',
        section: 'learn',
        group: '流程详解',
        steps: [
          { phase: 'STEP 1', title: '放远足标记', detail: '放到自己一位同伴上：该同伴<span class="hl">既无能量标记也无远足标记</span>，且不是原初之灵。若是因同伴能力（用能量 / 间谍）才得以执行森林行动，则跳过这一步。' },
          { phase: 'STEP 2', title: '移动', detail: '原初之灵最多移动<span class="hl">寻路值</span>步；可以少走，但中途不能停、不能做别的事；不能停在有其他原初之灵的格子（它们不影响你的移动路线）。' },
          { phase: 'STEP 3', title: '执行终点行动', detail: '执行所到格子的行动：可只做一部分或全做；多段行动可只执行一段或整体放弃。之后你的回合结束。四种行动：<span class="hl">学习 / 救援 / 光精灵 / 高塔</span>。' }
        ]
      },
      {
        id: 'study',
        icon: '🔍',
        title: '学习与知识',
        subtitle: '弃牌换知识 · 三种颜色',
        type: 'list',
        section: 'learn',
        group: '流程详解',
        items: [
          { tag: '学', text: '<span class="hl">学习</span>：弃 1 张手牌，拿对应知识放到基本板底部空着的知识库；每个知识库只放 1 个知识，满了可先弃 1 个旧知识腾位。' },
          { tag: '识', text: '3 种知识：<span class="dot red"></span>红·<b>破除魔咒</b>、<span class="dot blue"></span>蓝·<b>洞察陷阱</b>、黄·<b>看破幻象</b>。' },
          { tag: 'X', text: '「学习 X 次」＝弃 X 张牌、拿 X 个知识，<span class="hl">即使文字没明写</span>；拿知识前要先腾出空知识库。' },
          { tag: '免', text: '「<span class="hl">免费</span>」：拿任意 1 个知识，不用弃牌。' },
          { tag: '顶', text: '「<span class="hl">从牌库顶</span>」：翻开牌库顶 1 张，拿与其知识图标匹配的知识放上，再把牌放进弃牌堆。' }
        ]
      },
      {
        id: 'rescue',
        icon: '🐾',
        title: '救援与潜艇',
        subtitle: '弃知识得分 · 板块拼放拿奖励',
        type: 'list',
        section: 'learn',
        group: '流程详解',
        items: [
          { tag: '需', text: '被囚生物标明救援所需的知识；只有<span class="hl">标有 B（来自 B 叠）</span>的生物才额外需要 1 个知识。标记还显示获救后得分与形状。' },
          { tag: '救', text: '从基本板弃掉对应数量、种类的知识；<span class="hl">立即得分</span>，再把获救生物放进潜艇。金蜂鸟是 1 对，要放 2 块。' },
          { tag: '补', text: '然后从被救生物对应的 <span class="hl">A 叠或 B 叠</span>顶部翻 1 只，放到刚空出的位置；对应叠空了就不补，位置留空。' },
          { tag: '放', text: '潜艇放置：第 1 块盖住<span class="hl">起始格</span>；每块至少一边贴已有块；不出格、不重叠；已放的不能移动；不可用格算已覆盖。' },
          { tag: '奖', text: '<span class="hl">即时奖励</span>：放下的那一刻就拿。<span class="hl">完成奖励</span>：盖满一列（3 号艇）/ 一条斜线（1 号艇）/ 标记区域（2 号艇）即触发；若所选潜艇有不可用格，视为已覆盖。' },
          { tag: '链', text: '奖励触发后续奖励时，<span class="hl">先把连锁奖励全部拿完</span>，再继续潜艇后续的奖励。' }
        ]
      },
      {
        id: 'lumen',
        icon: '🧚',
        title: '光精灵与高塔',
        subtitle: '两种森林行动的细节',
        type: 'list',
        section: 'learn',
        group: '流程详解',
        items: [
          { tag: '灵', text: '<span class="hl">光精灵行动</span>：拿 1 个光精灵（颜色不限），按潜艇规则放置，立即拿奖励。' },
          { tag: '换', text: '此外可把 1 个知识换成任意其他知识：从知识库移走 1 个，拿 1 个新知识放上；这<span class="hl">不算获得知识</span>（如威胁）。' },
          { tag: '塔', text: '<span class="hl">高塔行动</span>：必得 1 寻路，并做「基础寻路」——高塔标记前进 1 格，该格有奖励就立即拿。' },
          { tag: '序', text: '每个高塔行动另有一个独特效果，可在基础寻路之前或之后使用，<span class="hl">每次高塔行动限 1 次</span>；有费用的先付清再执行。' }
        ]
      },
      {
        id: 'tracks',
        icon: '🧭',
        title: '寻路 · 力量 · 能量 · 间谍',
        subtitle: '基本板上的几条轨道',
        type: 'list',
        section: 'learn',
        group: '流程详解',
        items: [
          { tag: '寻', text: '<span class="hl">寻路轨道</span>（图板底）：等级决定一回合最多走几步，范围越大走得越远；经过环形轨道末尾的加分格<span class="hl">立即</span>拿，绕回后可再拿；等级不累加。' },
          { tag: '力', text: '<span class="hl">力量轨道</span>：每次「强化」前进 1 格；走到最后一格还要再强化，改为拿该轨道最后一格的奖励。' },
          { tag: '知', text: '力量轨道下方是<span class="hl">知识库</span>，每库放 1 个知识；没有空库时拿到的新知识直接进弃牌堆。' },
          { tag: '能', text: '<span class="hl">能量标记</span>：开局 2 个，最多再得 2 个（力量轨道 / 寻路轨道 / 潜艇）；已有 4 个再得 → 改为 <b>4 分</b>；本回合拿的可留到以后用。' },
          { tag: '间', text: '<span class="hl">间谍</span>：可再得 1 个；首次在轨道上拿到时从供应区放到基本板空格；之后间谍奖励 → <b>4 分</b>。' }
        ]
      },
      {
        id: 'faq',
        icon: '❓',
        title: '常见问题 FAQ',
        subtitle: '点开看答案',
        type: 'faq',
        section: 'reference',
        group: 'FAQ',
        items: [
          { q: '出发阶段刚获得的魔力能马上用吗？', a: '不能。出发阶段获得的魔力只能留到之后的轮次；已有魔力也不必花光。' },
          { q: '哪些生物救援时要多花 1 个知识？', a: '只有标记上带 B（来自 B 叠）的大型生物才额外需要 1 个知识；A 叠小型生物按标记上写的算。' },
          { q: '救出生物后从哪叠翻牌补位？', a: '从被救生物对应的 A 叠或 B 叠顶部翻 1 只补到空位；对应叠空了就不补，位置留空。' },
          { q: '魔力有上限吗？', a: '有，上限 5；到达上限后不再增加。' },
          { q: '「每当…」能力能用本回合刚拿到的东西触发吗？', a: '不能。回合开始时必须已满足条件，本回合才拿到的不算。' },
          { q: '氏族模式里喵拟族参战怎么组牌库？', a: '喵拟族没有自己的同伴牌、远古法术和独特能力，也不往牌库加牌；只用其他在场氏族的全部同伴牌 + 所有无氏族归属的同伴牌。', module: 'clans' }
        ]
      },
      {
        id: 'flow',
        icon: '🧭',
        title: '回合流程图',
        subtitle: '一眼看清顺序',
        type: 'flow',
        section: 'reference',
        group: '回合流程图',
        nodes: [
          { n: '1', title: '黄昏阶段', sub: '同时 · 标记放哪就不做哪，其余 2 个效果任选' },
          { n: '2', title: '出发阶段', sub: '同时 · 花魔力移除远足标记或施法（新得魔力不可用）' },
          { n: '3', title: '深夜阶段', sub: '轮流 · 用能量 / 间谍 / 远足标记行动，或弃权' },
          { n: '4', title: '黎明阶段', sub: '未用能量 / 间谍各 1 分；第 3 轮到此结束' },
          { n: '5', title: '归返', sub: '同时 · 收回标记、换高塔、翻威胁、调手牌至 5、换起始玩家' }
        ],
        note: '第 3 轮黎明结束后结算最终分数；平局先比获救生物数，再比潜艇顶部被囚生物格数。'
      },
      {
        id: 'potions',
        icon: '🧪',
        title: '药水效果',
        subtitle: '喝下后执行',
        type: 'table',
        section: 'reference',
        group: '关键信息速查',
        modules: ['clans'],
        columns: ['药水', '效果'],
        rows: [
          { cells: ['1 · 洞见', '得 2 分，或学习 1 次'] },
          { cells: ['2 · 远望', '得 1 寻路'] },
          { cells: ['3 · 光视', '救援 1 个光精灵放进潜艇，并得 1 分'] },
          { cells: ['4 · 夜视', '强化一次，或保护氏族免受一个威胁'] },
          { cells: ['5 · 预见', '得 1 分，并执行药水 1–4 中 1 个的效果（不需要拥有那瓶药水）'] }
        ]
      },
      {
        id: 'rules',
        icon: '📜',
        title: '通用规则',
        subtitle: '弃牌 · 分数 · 每当 · 终局',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        items: [
          { tag: '弃', text: '「弃牌」默认指<span class="hl">手牌</span>；要弃别的牌会写明（如「弃 1 个氏族标记」）；弃掉的牌都进弃牌堆。' },
          { tag: '满', text: '5 个同伴位都满了还要出同伴：放到任意一位同伴的位置上，<span class="hl">旧同伴进弃牌堆</span>，其身上的标记全部归还。' },
          { tag: '牌', text: '同伴能力产牌时只付牌上写的费用，额外牌不另加价；允许抽牌而牌库已空时，洗弃牌堆面朝下当新牌库。' },
          { tag: '分', text: '只有分数 <span class="hl">≥ 0</span> 时才能花分；获得 / 花费分数时，分数标记前进 / 后退相应格数。' },
          { tag: '每', text: '「每当…」能力：回合开始时就必须已满足条件，不能靠本回合才拿到的东西来触发。' },
          { tag: '有', text: '除非另有说明，<span class="hl">只能用已有的东西</span>；游戏配件有限，获救生物 / 光精灵用完就不能再拿。' },
          { tag: '移', text: '「移动 X 步（不行动）」：原初之灵在森林里走 X 步，但不执行行动。' },
          { tag: '终', text: '第三轮黎明后终局；平局先比<span class="hl">获救生物数</span>（不含光精灵），再比各自潜艇顶部被囚生物的格数，仍平则共享胜利。' }
        ]
      },
      {
        id: 'threats',
        icon: '⚠️',
        title: '威胁一览',
        subtitle: '负面效果 · 行动前先看触发器',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        items: [
          { tag: '1', text: '<b>末日使者</b>：用间谍时 −2 分；不足 2 分不能用间谍。' },
          { tag: '2', text: '<b>邪恶预言</b>：高塔行动时须弃 1 张牌。' },
          { tag: '3', text: '<b>隐形锁链</b>：救援大型生物（B）少得 2 分；金蜂鸟按大型生物计。' },
          { tag: '4', text: '<b>永恒黑暗</b>：使用原初之灵须弃 1 张牌；弃不了就既不能用自己的原初之灵（能量标记），也不能用别人的（间谍）。' },
          { tag: '5', text: '<b>冥界法球</b>：每回合首次获得知识须弃 1 张牌，每回合最多为此弃 1 张；阶段 1、2、4 里首次获得知识同样要弃。' },
          { tag: '6', text: '<b>暗月</b>：每获得 1 个知识 −1 分，所有阶段都算；没分可扣就不能再获得知识。' },
          { tag: '7', text: '<b>心智控制</b>：救援大型生物（B）须弃 2 张牌；弃不了就不能救；金蜂鸟按大型生物计。' },
          { tag: '8', text: '<b>毒土</b>：救援小型生物（A）时改放 1 个光精灵，而不是获救生物；照常放潜艇、照常计分（狩猎能力同样适用）。' },
          { tag: '9', text: '<b>亡者之声</b>：使用任何原初之灵须至少有 1 个幻象（黄）知识；否则自己的（能量标记）和别人的（间谍）都不能用。' },
          { tag: '10', text: '<b>恶意背叛</b>：用间谍须至少有 1 个破咒（红）知识；否则间谍什么都不能做。' },
          { tag: '11', text: '<b>秽臭之徒</b>：高塔行动要拿基础寻路须至少有 1 个陷阱（蓝）知识；至少有 1 个知识时可照常做行动其余部分；用带罗盘的同伴仍能拿罗盘给的寻路。' },
          { tag: '12', text: '<b>暴虐之地</b>：救援时只能选离当前位置步数最少的生物；距离相同可任选；走不到的格子上的生物不能选。' },
          { tag: '13', text: '<b>月亡</b>：高塔行动只能选离你最近的高塔；几座同样近可任选。' },
          { tag: '14', text: '<b>刺骨之风</b>：所有移动少走 1 步（例：范围 3 加「+1 执行行动」本应 4 步，只能走 3 步）。' },
          { tag: '15', text: '<b>加固卫队</b>：移动时每跨过 1 个光精灵格须弃 1 张牌；停在光精灵格上不用弃；不能弃牌就不能移动。' }
        ]
      },
      {
        id: 'towers',
        icon: '🗼',
        title: '高塔效果',
        subtitle: '图板印刷 · 第 I–II 轮 · 第 III 轮',
        type: 'table',
        section: 'reference',
        group: '关键信息速查',
        columns: ['出处', '高塔效果'],
        rows: [
          { cells: ['图板', '弃 2 张牌，得 1 寻路'] },
          { cells: ['图板', '基本板上有 2 / 4 个知识时，各得 1 / 2 寻路'] },
          { cells: ['I–II', '花 1 分，救援 1 个光精灵'] },
          { cells: ['I–II', '弃 1 个知识强化，并抽 1 张牌'] },
          { cells: ['I–II', '得 3 分，并移动 2 步（不行动）'] },
          { cells: ['I–II', '花 1 魔力强化、抽 1 张牌并学习 1 次'] },
          { cells: ['I–II', '抽 3 张牌'] },
          { cells: ['I–II', '施放 1 个法术'] },
          { cells: ['I–II', '弃 1 个氏族标记，抽 1 张牌并得 1 寻路'] },
          { cells: ['III', '花 2 魔力，救援 1 个光精灵并得 4 分'] },
          { cells: ['III', '花 1 魔力并弃 1 个知识，打出 1 位同伴'] },
          { cells: ['III', '花 1 魔力并弃 2 张牌强化，并得 1 寻路'] },
          { cells: ['III', '弃 1 张牌，得 5 分'] }
        ]
      },
      {
        id: 'solo',
        icon: '🎲',
        title: '单人规则',
        subtitle: '假想玩家 · 计分等级',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        items: [
          { tag: '设', text: '按 2 人设置；另一位是「假想玩家」：拿 1 块基本板和 <b>3 个能量标记</b>，不需要其他标记。' },
          { tag: '氏', module: 'clans', text: '随机选 2 个氏族，一个给自己，另一个给假想玩家：配氏族板、1 个氏族标记和同伴牌，洗进同一牌库。' },
          { tag: '夜', text: '每轮深夜阶段开始时，从牌库翻牌放到假想玩家的基本板：<b>第 1 轮 1 张、第 2 轮 2 张、第 3 轮 3 张</b>。' },
          { tag: '能', text: '每张牌上放 1 个能量标记，当作「假想玩家已经用过」；这样你就可用间谍复制其原初之灵。' },
          { tag: '弃', text: '深夜阶段结束时，弃掉假想玩家基本板上的所有牌。' },
          { tag: '分', text: '<b>0–45</b> 德鲁伊并不特别在意你 · <b>46–65</b> 德鲁伊被神秘生物的消失搞得一头雾水 · <b>66–85</b> 你的家乡开始注意你 · <b>86–104</b> 你的行动引来众多狂热追随者 · <b>105+</b> 你可以自豪地称自己为「苍林秘境的解放者」。' }
        ]
      },
      {
        id: 'clan-rules',
        icon: '🛡️',
        title: '氏族模式规则',
        subtitle: '各阶段的改动 · 弃牌与花费',
        type: 'list',
        section: 'reference',
        group: '关键信息速查',
        modules: ['clans'],
        items: [
          { tag: '独', text: '每个独特能力都要<span class="hl">弃 1 张牌</span>才能把对应氏族标记放入行动；标明「免费」的不用弃。' },
          { tag: '伴', text: '同伴可获得<span class="hl">装备</span>（罗盘 / 魔法物品）和<span class="hl">灵感</span>：每张同伴最多 1 个罗盘 + 1 个魔法物品，外加 1 个灵感；把标记放到同伴下方对应格。' },
          { tag: '换', text: '替换同伴（弃旧出新）时，把标记还给弃牌堆上的旧同伴，魔法物品放回弃牌堆。' },
          { tag: '出', text: '打出同伴时，<span class="hl">激发</span>它的专属能力。' },
          { tag: '启', text: '出发阶段：可施放同伴法术（限根须反叛者），以及任一氏族的远古法术，<b>每阶段限 1 次</b>。' },
          { tag: '夜', text: '深夜用间谍时，可同时使用对方同伴的装备与灵感；作为交换，被你复制的那位玩家<span class="hl">每个用到的标记得 2 分</span>（可只选用一部分）。' },
          { tag: '黎', text: '黎明：若酿酒大师在场，执行「掠夺药水架」。' },
          { tag: '归', text: '归返：根须反叛者的手牌上限可以更高。' },
          { tag: '弃', text: '所有氏族标记花费 1 张牌，标「免费」除外；使用它们时才弃；<span class="hl">只能弃自己的东西</span>。' },
          { tag: '魔', text: '可用魔法物品弃掉换取效果；魔法物品弃牌堆空了，就洗匀当新的供应堆。' },
          { tag: '药', text: '喝药水（或卡牌另有要求时）不弃氏族标记；从氏族板对应空间弃掉药水和年鉴。' },
          { tag: '何', text: '「每当…」能力同样只能在回合开始已满足条件时使用；本回合才拿到的不行。' },
          { tag: '原', text: '原初之灵的专属能力是「二选一」：基础版两项能力只能选其一执行。' }
        ]
      },
      {
        id: 'clans',
        icon: '🏰',
        title: '七大氏族',
        subtitle: '原初之灵 · 同伴能力 · 独特能力',
        type: 'table',
        section: 'reference',
        group: '关键信息速查',
        columns: ['氏族', '原初之灵 / 远古法术', '同伴专属能力', '独特能力'],
        modules: ['clans'],
        rows: [
          { cells: ['自然元素 · ★', '抽 3 张牌得 2 分；或抽 1 张、范围 +1 并执行森林行动 / 「生命火花」激发任一同伴', '激发任一同伴；守护奖励 +1 分', '「激发同伴」：弃 1 张牌给 1 位同伴放灵感；之后救援时可弃该灵感当任意 1 种知识；间谍使用带灵感的同伴 +2 分'] },
          { cells: ['飞鸟学者 · ★', '抽 1 张牌、写 1 本年鉴、得 1 寻路 / 「认知之羽」免费写 1 本年鉴', '写 1 本年鉴；弃知识', '「写年鉴」：弃 1 张牌拿 1 本年鉴放氏族板最左空位；有年鉴时学习可以不弃牌，也可只填年鉴右侧的知识库'] },
          { cells: ['自由思想者 · ★★', '抽 1 张牌、充能 1 个魔法物品、强化 / 「创造混沌」免费充能 1 个魔法物品', '充能 1 个魔法物品；产生 1 个氏族标记；弃 1 个氏族标记', '「充能魔法物品」：弃 1 张牌，从面朝下的物品堆顶随机拿 1 个放到同伴空位（每人限 1 个）；激活时可耗 1 能量使用其效果，间谍使用 +2 分；「弃氏族标记」可弃 1 件装备 / 灵感 / 年鉴 / 药水'] },
          { cells: ['根须反叛者 · ★★', '抽 4 张牌、产生 1 个罗盘 / 「根源之力」抽 1 张牌、产生 1 个罗盘', '产生 1 个罗盘；同伴法术的一部分可当法术施放', '「产生罗盘」：弃 1 张牌拿 1 个罗盘放到同伴空位（每人限 1 个）；带罗盘的同伴做高塔行动额外 +1 寻路（罗盘须在行动开始前已装备）'] },
          { cells: ['酿造大师 · ★★★', '抽 1 张牌、酿造至多 2 瓶药水 / 「秘方」抽 2 张牌、酿造 1 瓶药水', '酿造 1 瓶药水；喝 1 瓶药水；移除 1 个远足标记', '「酿造药水」：弃 1 张牌拿 1 瓶药水放氏族板最底空位，最多 5 瓶；喝药水 = 弃 1 瓶并执行其效果；黎明阶段多一步「掠夺药水架」'] },
          { cells: ['菌菇海盗 · ★★★', '抽 2 张牌、获取 1 份补给 / 「菌丝霉菌」失去 1 分、获取 1 份补给', '获取 1 份补给；救援 1 个光精灵', '「获取补给」：弃 1 张牌，按所弃牌上的知识图标拿对应补给放潜艇：水 → 1 寻路，果实 → 学习 1 次，根茎 → 2 分或抽 3 张；每格可放 2 份同类，不能有 2 个半满的同类叠'] },
          { cells: ['喵拟族 · ★', '把同一法术施放至多 2 次（含远古法术） / 无', '无', '无独特能力、无同伴、无远古法术；靠复制别家法术吃饭'] }
        ]
      },
      {
        id: 'clan-tracks',
        icon: '🎖️',
        title: '氏族力量轨道奖励',
        subtitle: '各氏族特殊格 · 另含常规能量 / 间谍格',
        type: 'table',
        section: 'reference',
        group: '关键信息速查',
        columns: ['氏族', '力量轨道特殊奖励'],
        modules: ['clans'],
        rows: [
          { cells: ['自然元素', '1 格：范围 +1；3 格：激发 1 位同伴；6 格：救援被囚生物后，可再弃 1 张牌救援 1 只光精灵并放进潜艇（同一行动内）'] },
          { cells: ['飞鸟学者', '1 格：多 2 个已解锁知识库（2 个年鉴共用）；3 格：免费写 1 本年鉴；6 格：救援被囚生物后可弃 1 张牌得 1 寻路'] },
          { cells: ['自由思想者', '2 格：充能魔法物品时可抽 2 张牌；3 格：免费充能 1 个魔法物品；5 格：免费学习 1 次；6 格：带魔法物品的同伴做森林行动时，可在行动前后弃掉该物品并拿取其效果'] },
          { cells: ['根须反叛者', '2 格：手牌上限 +1（回合计分时也按新上限抽 / 弃）；3 格：免费产生 1 个罗盘；6 格：救援时若生物带罗盘，可在救援前后弃掉罗盘并免费学习 1 次'] },
          { cells: ['酿造大师', '2 格：免费学习 1 次；3 格：用间谍时可免费酿造 1 瓶药水；5 格：按同伴规则免费打出 1 位同伴'] },
          { cells: ['菌菇海盗', '2 格：救援 1 个光精灵并放进潜艇；3 格：免费获取 1 份补给；6 格：使用光精灵时可再免费救援 1 只光精灵并放进潜艇'] },
          { cells: ['喵拟族', '2 格：弃 1 张牌得 1 魔力；3 格：用原初之灵施法时，可施放 2 个不同的法术（含 2 个不同的远古法术）；5 格：高塔行动可免费学习 1 次；6 格：得 1 间谍；10 格：得 1 能量'] }
        ]
      }
    ]
  }
];

/* 兼容旧引用（如外部脚本仍读 GAME_DATA） */
window.GAME_DATA = window.GAMES[0];
