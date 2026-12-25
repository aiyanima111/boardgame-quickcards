/* ============================================================
   桌游速查卡 — 交互逻辑
   负责：多游戏切换、四大板块导航、扩展开关、按人数组件、
         卡片渲染/切换、视角、主题、回合计数、队长颜色图
   ============================================================ */

(function () {
  'use strict';

  var games = window.GAMES || [window.GAME_DATA];
  var cards = [];

  var SECTIONS = [
    { id: 'setup', label: '开局设置', icon: '🎴' },
    { id: 'learn', label: '规则教学', icon: '📖' },
    { id: 'reference', label: '对局速查', icon: '⚡' },
    { id: 'resources', label: '规则资料', icon: '📚' }
  ];

  var GROUP_ORDER = {
    setup: ['按人数组件', '开局摆桌'],
    learn: ['流程详解', '回合结束', '策略要点'],
    reference: ['FAQ', '回合流程图', '关键信息速查'],
    resources: ['规则资料']
  };

  var STORE = {
    theme: 'cc_theme',
    game: 'cc_game',
    board: 'cc_codenames_board'
  };

  var state = {
    gameId: load(STORE.game, games[0].id),
    section: 'setup',
    group: '',
    index: 0,
    view: 'player',       // 'player' | 'host'
    theme: load(STORE.theme, 'light'),
    round: 1,
    playerCount: 0,      // 组件清单按人数筛选
    modules: [],         // 当前游戏已启用的扩展 id
    board: null
  };

  var el = {
    title: document.getElementById('game-title'),
    meta: document.getElementById('game-meta'),
    gamePicker: document.getElementById('game-picker'),
    modulePicker: document.getElementById('module-picker'),
    sectionBar: document.getElementById('section-bar'),
    groupBar: document.getElementById('group-bar'),
    roundbar: document.getElementById('roundbar'),
    card: document.getElementById('card'),
    icon: document.getElementById('card-icon'),
    cardGroup: document.getElementById('card-group'),
    cardTitle: document.getElementById('card-title'),
    cardSubtitle: document.getElementById('card-subtitle'),
    cardCount: document.getElementById('card-count'),
    body: document.getElementById('card-body'),
    tabbar: document.getElementById('tabbar'),
    viewToggle: document.getElementById('view-toggle'),
    viewLabel: document.getElementById('view-label'),
    themeToggle: document.getElementById('theme-toggle'),
    roundLabel: document.getElementById('round-label'),
    roundPlusLabel: document.getElementById('round-plus-label'),
    roundNumber: document.getElementById('round-number'),
    roundPlus: document.getElementById('round-plus'),
    roundMinus: document.getElementById('round-minus'),
    roundReset: document.getElementById('round-reset'),
    swipeHint: document.getElementById('swipe-hint')
  };

  /* ---------- 小工具 ---------- */
  function load(key, fallback) {
    try { return localStorage.getItem(key) || fallback; }
    catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function gameKey(suffix) { return 'cc_' + state.gameId + '_' + suffix; }

  function currentGame() {
    for (var i = 0; i < games.length; i++) {
      if (games[i].id === state.gameId) return games[i];
    }
    return games[0];
  }

  function enabledModules() {
    var avail = (currentGame().modules || []).map(function (m) { return m.id; });
    return ['base'].concat(state.modules.filter(function (m) { return avail.indexOf(m) >= 0; }));
  }

  function matchModule(entry) {
    if (!entry.module) return true;
    var mods = Array.isArray(entry.module) ? entry.module : [entry.module];
    var on = enabledModules();
    return mods.some(function (m) { return on.indexOf(m) >= 0; });
  }

  function matchPlayers(entry) {
    if (entry.minPlayers && state.playerCount < entry.minPlayers) return false;
    if (entry.maxPlayers && state.playerCount > entry.maxPlayers) return false;
    return true;
  }

  function visibleEntries(arr) {
    return (arr || []).filter(function (e) { return matchModule(e) && matchPlayers(e); });
  }

  function sectionCards(sec) {
    var on = enabledModules();
    return currentGame().cards.filter(function (c) {
      if ((c.section || 'reference') !== sec) return false;
      if (!c.modules) return true;
      return c.modules.some(function (m) { return on.indexOf(m) >= 0; });
    });
  }

  function visibleCards() {
    var list = sectionCards(state.section);
    if (state.group) {
      list = list.filter(function (c) { return c.group === state.group; });
    }
    return list;
  }

  function sectionGroups(sec) {
    var found = [], out = [];
    sectionCards(sec).forEach(function (c) {
      var g = c.group || '';
      if (found.indexOf(g) < 0) found.push(g);
    });
    (GROUP_ORDER[sec] || []).forEach(function (g) {
      if (found.indexOf(g) >= 0) out.push(g);
    });
    found.forEach(function (g) { if (out.indexOf(g) < 0) out.push(g); });
    return out;
  }

  /* ---------- 初始化 ---------- */
  function init() {
    var valid = games.some(function (g) { return g.id === state.gameId; });
    if (!valid) {
      state.gameId = games[0].id;
      save(STORE.game, state.gameId);
    }

    document.documentElement.setAttribute('data-theme', state.theme);
    el.themeToggle.textContent = state.theme === 'dark' ? '☀️' : '🌙';

    loadGameState();
    applyGameHeader();
    renderSelectors();
    renderSectionBar();
    renderGroupBar();
    renderTabs();
    renderCard();
    renderRound();
    renderView();
    bindEvents();

    // 看过了就淡出滑动提示
    setTimeout(function () { el.swipeHint.style.opacity = '0'; }, 5000);
  }

  function loadGameState() {
    var g = currentGame();
    var round = parseInt(load(gameKey('round'), '1'), 10) || 1;
    state.round = Math.max(1, round);
    state.view = load(gameKey('view'), 'player');

    var mods = [];
    try { mods = JSON.parse(load(gameKey('modules'), '[]')) || []; } catch (e) {}
    var avail = (g.modules || []).map(function (m) { return m.id; });
    state.modules = mods.filter(function (m) { return avail.indexOf(m) >= 0; });

    var sec = load(gameKey('section'), 'setup');
    state.section = SECTIONS.some(function (s) { return s.id === sec; }) ? sec : 'setup';
    state.group = '';

    var pc = parseInt(load(gameKey('players'), String(g.minPlayers)), 10);
    state.playerCount = Math.min(g.maxPlayers, Math.max(g.minPlayers, pc || g.minPlayers));

    state.board = null;
    if (g.id === 'codenames') {
      try {
        var raw = localStorage.getItem(STORE.board);
        if (raw) state.board = JSON.parse(raw);
      } catch (e) {}
    }
    var groups = sectionGroups(state.section);
    state.group = groups[0] || '';
    cards = visibleCards();
  }

  /* ---------- 游戏与扩展选择 ---------- */
  function renderSelectors() {
    var g = currentGame();

    el.gamePicker.innerHTML = '';
    games.forEach(function (item) {
      var b = document.createElement('button');
      b.className = 'chip' + (item.id === state.gameId ? ' active' : '');
      b.textContent = item.name;
      b.addEventListener('click', function () { switchGame(item.id); });
      el.gamePicker.appendChild(b);
    });

    el.modulePicker.innerHTML = '';
    if (!g.modules || !g.modules.length) {
      el.modulePicker.classList.add('hidden');
      return;
    }
    el.modulePicker.classList.remove('hidden');

    var base = document.createElement('span');
    base.className = 'chip static';
    base.textContent = '基础';
    el.modulePicker.appendChild(base);

    g.modules.forEach(function (m) {
      var on = state.modules.indexOf(m.id) >= 0;
      var b = document.createElement('button');
      b.className = 'chip toggle' + (on ? ' active' : '');
      b.textContent = (on ? '✓ ' : '+ ') + m.label;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.addEventListener('click', function () { toggleModule(m.id); });
      el.modulePicker.appendChild(b);
    });
  }

  function applyGameHeader() {
    var g = currentGame();
    el.title.textContent = g.name;
    el.meta.textContent = g.subtitle + ' · ' + g.minPlayers + '–' + g.maxPlayers + ' 人 · ' + g.duration;
    document.documentElement.style.setProperty('--accent', g.accent || '#e8543f');
  }

  function switchGame(id) {
    if (id === state.gameId) return;
    state.gameId = id;
    save(STORE.game, id);
    loadGameState();
    state.index = 0;
    applyGameHeader();

    renderSelectors();
    renderSectionBar();
    renderGroupBar();
    renderTabs();
    renderCard();
    renderRound();
    renderView();
  }

  function toggleModule(id) {
    var i = state.modules.indexOf(id);
    if (i >= 0) state.modules.splice(i, 1);
    else state.modules.push(id);
    save(gameKey('modules'), JSON.stringify(state.modules));
    if (sectionGroups(state.section).indexOf(state.group) < 0) {
      state.group = sectionGroups(state.section)[0] || '';
    }
    cards = visibleCards();
    if (state.index >= cards.length) state.index = cards.length - 1;
    if (state.index < 0) state.index = 0;
    renderSelectors();
    renderGroupBar();
    renderTabs();
    renderCard();
  }

  /* ---------- 四大板块 / 子分类 ---------- */
  function renderSectionBar() {
    el.sectionBar.innerHTML = '';
    SECTIONS.forEach(function (s) {
      var b = document.createElement('button');
      b.className = 'section-btn' + (s.id === state.section ? ' active' : '');
      b.innerHTML = '<span>' + s.icon + '</span>' + s.label;
      b.addEventListener('click', function () { selectSection(s.id); });
      el.sectionBar.appendChild(b);
    });
  }

  function renderGroupBar() {
    var groups = sectionGroups(state.section);
    el.groupBar.innerHTML = '';
    if (groups.length < 2) {
      el.groupBar.classList.add('hidden');
      return;
    }
    el.groupBar.classList.remove('hidden');
    groups.forEach(function (g) {
      var b = document.createElement('button');
      b.className = 'group-chip' + (g === state.group ? ' active' : '');
      b.textContent = g;
      b.addEventListener('click', function () { selectGroup(g); });
      el.groupBar.appendChild(b);
    });
  }

  function selectSection(id) {
    if (id === state.section) return;
    state.section = id;
    save(gameKey('section'), id);
    state.group = sectionGroups(id)[0] || '';
    state.index = 0;
    cards = visibleCards();
    renderSectionBar();
    renderGroupBar();
    renderTabs();
    renderCard();
    renderRound();
    renderView();
  }

  function selectGroup(group) {
    if (group === state.group) return;
    state.group = group;
    state.index = 0;
    cards = visibleCards();
    renderGroupBar();
    renderTabs();
    renderCard();
  }

  /* ---------- 底部 tab ---------- */
  function renderTabs() {
    el.tabbar.innerHTML = '';
    cards.forEach(function (card, i) {
      var b = document.createElement('button');
      b.className = 'tab' + (i === state.index ? ' active' : '');
      b.innerHTML = '<span class="tab-icon">' + card.icon + '</span><span class="tab-text">' + esc(card.title) + '</span>';
      b.addEventListener('click', function () { goTo(i); });
      el.tabbar.appendChild(b);
    });
  }

  function updateTabActive() {
    var tabs = el.tabbar.querySelectorAll('.tab');
    tabs.forEach(function (t, i) {
      t.classList.toggle('active', i === state.index);
    });
    var active = tabs[state.index];
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }

  /* ---------- 卡片渲染（按 type 分发） ---------- */
  function renderCard() {
    var card = cards[state.index];
    el.cardGroup.textContent = card ? (card.group || '') : '';
    el.cardGroup.classList.toggle('hidden', !card || !card.group);
    if (!card) {
      el.body.innerHTML = '<div class="board-locked"><p>当前设置下没有卡片，试试切换扩展。</p></div>';
      return;
    }
    el.icon.textContent = card.icon;
    el.cardTitle.textContent = card.title;
    el.cardSubtitle.textContent = card.subtitle;
    el.cardCount.textContent = (state.index + 1) + ' / ' + cards.length;

    var html = '';
    switch (card.type) {
      case 'list':       html = renderList(card); break;
      case 'goal':       html = renderGoal(card); break;
      case 'steps':      html = renderSteps(card); break;
      case 'table':      html = renderTable(card); break;
      case 'spymaster':  html = renderSpymaster(card); break;
      case 'components': html = renderComponents(card); break;
      case 'faq':        html = renderFaq(card); break;
      case 'flow':       html = renderFlow(card); break;
      case 'resources':  html = renderResources(card); break;
      default:           html = '<p>' + esc(card.subtitle || '') + '</p>';
    }
    el.body.innerHTML = html;

    // 重播入场动画
    el.card.style.animation = 'none';
    void el.card.offsetWidth;
    el.card.style.animation = '';

    bindCardEvents();
  }

  function renderComponents(card) {
    var g = currentGame();
    var picker = '';
    for (var n = g.minPlayers; n <= g.maxPlayers; n++) {
      picker += '<button class="count-chip' + (n === state.playerCount ? ' active' : '') +
        '" data-count="' + n + '">' + n + ' 人</button>';
    }
    var items = visibleEntries(card.items).map(function (item) {
      return '<div class="list-item"><span class="tag">' + esc(item.tag) + '</span>' +
             '<span class="text">' + item.text + '</span></div>';
    }).join('');
    return '<div class="comp-bar"><span class="comp-label">本局人数</span><div class="comp-chips">' +
      picker + '</div></div>' +
      '<div class="comp-note">已按 <b>' + state.playerCount + ' 人</b>' +
      (state.modules.length ? ' · 已开启扩展' : '') + ' 同步下列配件</div>' +
      '<div class="list">' + items + '</div>';
  }

  function renderFaq(card) {
    return '<div class="faq">' + visibleEntries(card.items).map(function (item, i) {
      return '<details class="faq-item"' + (i === 0 ? ' open' : '') + '>' +
        '<summary><span class="faq-q">Q</span>' + esc(item.q) + '</summary>' +
        '<div class="faq-a">' + item.a + '</div></details>';
    }).join('') + '</div>';
  }

  function renderFlow(card) {
    var nodes = visibleEntries(card.nodes).map(function (n) {
      return '<div class="flow-node"><span class="flow-num">' + esc(n.n) + '</span>' +
        '<div><div class="flow-title">' + esc(n.title) + '</div>' +
        '<div class="flow-sub">' + esc(n.sub) + '</div></div></div>';
    }).join('<div class="flow-arrow">↓</div>');
    return '<div class="flow">' + nodes + '</div>' +
      (card.note ? '<p class="flow-note">' + esc(card.note) + '</p>' : '');
  }

  function renderResources(card) {
    var links = visibleEntries(card.links).map(function (l) {
      return '<a class="res-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="res-icon">' + esc(l.icon) + '</span>' +
        '<span class="res-text"><strong>' + esc(l.title) + '</strong>' +
        '<small>' + esc(l.desc) + '</small></span>' +
        '<span class="res-tag">' + esc(l.tag) + '</span></a>';
    }).join('');
    return '<div class="res-list">' + links + '</div>' +
      (card.localNote ? '<p class="res-note">' + esc(card.localNote) + '</p>' : '');
  }

  function renderList(card) {
    return '<div class="list">' + visibleEntries(card.items).map(function (item) {
      return '<div class="list-item"><span class="tag">' + esc(item.tag) + '</span>' +
             '<span class="text">' + item.text + '</span></div>';
    }).join('') + '</div>';
  }

  function renderGoal(card) {
    return '<div class="goal-headline">' + esc(card.headline) + '</div>' +
      '<div class="point-grid">' + visibleEntries(card.points).map(function (p) {
        return '<div class="point ' + esc(p.cls) + '"><div class="label">' + esc(p.label) +
               '</div><div class="value">' + esc(p.value) + '</div></div>';
      }).join('') + '</div>';
  }

  // detail 与 list 的 text 一样允许内嵌 <span class="hl"> / <b> 富文本，不做转义
  function renderSteps(card) {
    return '<div class="steps">' + visibleEntries(card.steps).map(function (s) {
      return '<div class="step"><span class="phase">' + esc(s.phase) + '</span>' +
             '<div><div class="title">' + esc(s.title) + '</div>' +
             '<div class="detail">' + (s.detail || '') + '</div></div></div>';
    }).join('') + '</div>';
  }

  function renderTable(card) {
    var head = '<thead><tr>' + card.columns.map(function (c) {
      return '<th>' + esc(c) + '</th>';
    }).join('') + '</tr></thead>';
    var body = '<tbody>' + visibleEntries(card.rows).map(function (r) {
      return '<tr>' + r.cells.map(function (cell) {
        return '<td>' + esc(cell) + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody>';
    return '<div class="table-wrap"><table class="ref-table">' + head + body + '</table></div>';
  }

  function renderSpymaster(card) {
    if (state.view !== 'host') {
      return '<div class="board-locked"><div class="lock-icon">🔒</div>' +
             '<p>这张卡只有主持人能看。<br>点右上角切换到「主持人视角」解锁。</p></div>';
    }
    if (!state.board) generateBoard();

    var cells = state.board.map(function (cell, i) {
      return '<div class="cell ' + cell.color + (cell.revealed ? ' revealed' : '') +
             '" data-i="' + i + '">' + esc(cell.word) + '</div>';
    }).join('');

    return '<p class="spymaster-note">' + esc(card.note) + '</p>' +
      '<div class="board">' + cells + '</div>' +
      '<div class="board-actions">' +
        '<button class="board-btn" id="board-clear">清除翻开标记</button>' +
        '<button class="board-btn shuffle" id="board-shuffle">🔀 重新洗牌</button>' +
      '</div>' +
      '<div class="board-legend">' +
        '<span><i class="dot red"></i>红 9</span>' +
        '<span><i class="dot blue"></i>蓝 8</span>' +
        '<span><i class="dot black"></i>刺客 1</span>' +
        '<span><i class="dot white"></i>中立 7</span>' +
      '</div>';
  }

  /* ---------- 队长颜色图：生成 / 洗牌 ---------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function generateBoard() {
    var g = currentGame();
    var colors = []
      .concat(Array(9).fill('red'), Array(8).fill('blue'), Array(1).fill('black'), Array(7).fill('white'));
    var words = shuffle(g.wordPool || []).slice(0, 25);
    var shuffledColors = shuffle(colors);
    state.board = words.map(function (w, i) {
      return { word: w, color: shuffledColors[i], revealed: false };
    });
    saveBoard();
  }

  function saveBoard() {
    try { localStorage.setItem(STORE.board, JSON.stringify(state.board)); } catch (e) {}
  }

  /* ---------- 卡片内事件 ---------- */
  function bindCardEvents() {
    el.body.querySelectorAll('.count-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        state.playerCount = parseInt(b.getAttribute('data-count'), 10);
        save(gameKey('players'), String(state.playerCount));
        renderCard();
      });
    });
    var shuffleBtn = document.getElementById('board-shuffle');
    if (shuffleBtn) shuffleBtn.addEventListener('click', function () {
      generateBoard(); renderCard();
    });
    var clearBtn = document.getElementById('board-clear');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      state.board.forEach(function (c) { c.revealed = false; });
      saveBoard(); renderCard();
    });
    el.body.querySelectorAll('.cell').forEach(function (cell) {
      cell.addEventListener('click', function () {
        var i = parseInt(cell.getAttribute('data-i'), 10);
        state.board[i].revealed = !state.board[i].revealed;
        saveBoard(); renderCard();
      });
    });
  }

  /* ---------- 导航 ---------- */
  function goTo(index) {
    if (index < 0) index = 0;
    if (index >= cards.length) index = cards.length - 1;
    state.index = index;
    renderCard();
    updateTabActive();
  }

  /* ---------- 回合 ---------- */
  function renderRound() {
    var show = state.section === 'learn' || state.section === 'reference';
    el.roundbar.classList.toggle('hidden', !show);
    var label = currentGame().roundLabel || '回合';
    el.roundLabel.textContent = label;
    el.roundPlusLabel.textContent = '+1 ' + label;
    el.roundNumber.textContent = state.round;
  }
  function setRound(n) {
    state.round = Math.max(1, n);
    save(gameKey('round'), String(state.round));
    renderRound();
  }

  /* ---------- 视角 ---------- */
  function renderView() {
    var hostOnly = !!currentGame().hasHostOnly;
    el.viewToggle.classList.toggle('hidden', !hostOnly);
    if (!hostOnly) return;

    var host = state.view === 'host';
    el.viewToggle.classList.toggle('host-mode', host);
    el.viewLabel.textContent = host ? '主持人视角' : '玩家视角';
    el.viewToggle.querySelector('.toggle-icon').textContent = host ? '🎩' : '👁';

    // 底部 tab 上的锁提示
    el.tabbar.querySelectorAll('.tab').forEach(function (t, i) {
      t.classList.toggle('host-locked', !!cards[i].hostOnly && !host);
    });
  }

  function toggleView() {
    state.view = state.view === 'host' ? 'player' : 'host';
    save(gameKey('view'), state.view);
    renderView();
    renderCard();
  }

  /* ---------- 事件绑定 ---------- */
  function bindEvents() {
    el.viewToggle.addEventListener('click', toggleView);

    el.themeToggle.addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      el.themeToggle.textContent = state.theme === 'dark' ? '☀️' : '🌙';
      save(STORE.theme, state.theme);
    });

    el.roundPlus.addEventListener('click', function () { setRound(state.round + 1); });
    el.roundMinus.addEventListener('click', function () { setRound(state.round - 1); });
    el.roundReset.addEventListener('click', function () {
      if (confirm('把回合数重置为 1？')) setRound(1);
    });

    // 键盘左右切换
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') goTo(state.index + 1);
      if (e.key === 'ArrowLeft') goTo(state.index - 1);
    });

    // 触摸滑动
    var startX = 0, startY = 0;
    el.card.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.card.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        goTo(state.index + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  }

  /* ---------- PWA（仅在本地服务/线上生效，file:// 自动跳过） ---------- */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      var hadController = !!navigator.serviceWorker.controller;
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        // 旧 Service Worker 被新版接管时自动刷新一次，避免停留在缓存旧页面
        if (hadController && !reloaded) {
          reloaded = true;
          window.location.reload();
        }
      });
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
    });
  }

  init();
})();
