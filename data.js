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
        id: 'setup',
        icon: '🎴',
        title: '开局设置',
        subtitle: '两分钟摆好',
        type: 'list',
        items: [
          { tag: '01', text: '分成两队，每队选一名<span class="hl">队长</span>（Spymaster），只有队长能看颜色图。' },
          { tag: '02', text: '桌面摆出 <span class="hl">25 张词卡</span>，排成 5×5 网格。' },
          { tag: '03', text: '颜色分配：先手队 <span class="dot red"></span><b>9 张</b>，后手队 <span class="dot blue"></span><b>8 张</b>，刺客 <span class="dot black"></span><b>1 张</b>，中立 <span class="dot white"></span><b>7 张</b>。' },
          { tag: '04', text: '队长拿到本队颜色的密码图，其余人是<span class="hl">猜手</span>。' }
        ]
      },
      {
        id: 'goal',
        icon: '🎯',
        title: '游玩目标',
        subtitle: '怎样算赢',
        type: 'goal',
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
        steps: [
          { phase: 'STEP 1', title: '队长出提示', detail: '说一个提示词 + 一个数字，暗示场上有几张己方词卡。例如「水果 3」。' },
          { phase: 'STEP 2', title: '队友猜词', detail: '猜手可以猜「数字 + 1」张词卡（多出来的那张叫额外一猜）。' },
          { phase: 'STEP 3', title: '翻牌判定', detail: '猜中己方色 → 可继续猜；猜到对方色或白卡 → 回合结束；踩刺客 → 立即失败。' },
          { phase: 'STEP 4', title: '换队', detail: '轮到另一队队长出提示。先手队始终先开始。' }
        ]
      },
      {
        id: 'actions',
        icon: '⚡',
        title: '行动速查',
        subtitle: '队长能说什么',
        type: 'list',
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
        id: 'setup',
        icon: '🎴',
        title: '开局设置',
        subtitle: '基础版 · 摆桌顺序',
        type: 'list',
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
        id: 'goal',
        icon: '🎯',
        title: '胜利条件',
        subtitle: '何时结束 · 怎么算赢',
        type: 'goal',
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
        steps: [
          { phase: 'STEP 1', title: '揭示全部手牌', detail: '公开剩余手牌，执行其揭示效果；此前特使回合打出的牌不执行揭示效果。' },
          { phase: 'STEP 2', title: '花招募点数买牌', detail: '买帝国供应区 5 张或储备区「厄拉科斯使团 / 香料永流传」；新牌<span class="hl">直接进弃牌堆</span>；招募点数不跨轮，用完即弃。' },
          { phase: 'STEP 3', title: '设置战力', detail: '冲突区每支军队 <b>2 点</b> + 揭示的每个剑刃 <b>1 点</b>；冲突区若无军队，战力立即为 <b>0</b>；超过 20 用指示物翻面记录。' },
          { phase: 'STEP 4', title: '清理', detail: '本轮特使回合与揭示回合打出的全部卡牌进弃牌堆；本阶段之后不再行动。' }
        ]
      },
      {
        id: 'combat',
        icon: '⚔️',
        title: '战斗与奖励',
        subtitle: '战力 · 平局 · 控制地点',
        type: 'list',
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
  }
];

/* 兼容旧引用（如外部脚本仍读 GAME_DATA） */
window.GAME_DATA = window.GAMES[0];
