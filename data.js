/* ============================================================
 * 规则数据层
 * 每个游戏 = 一个对象。以后加桌游，复制一份改内容即可，
 * 界面代码（app.js / styles.css）完全不用动。
 * ============================================================ */

window.GAME_DATA = {
  id: 'codenames',
  name: 'Codenames 行动代号',
  subtitle: '猜词 · 团队 · 派对',
  minPlayers: 4,
  maxPlayers: 8,
  duration: '15–30 分钟',
  accent: '#e8543f',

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
};
