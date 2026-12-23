/* ============================================================
   桌游速查卡 — 交互逻辑
   负责：卡片渲染/切换、视角切换、主题、回合计数、队长颜色图
   ============================================================ */

(function () {
  'use strict';

  var game = window.GAME_DATA;
  var cards = game.cards;

  var STORE = {
    theme: 'cc_theme',
    round: 'cc_round',
    board: 'cc_board',
    view: 'cc_view'
  };

  var state = {
    index: 0,
    view: load(STORE.view, 'player'),   // 'player' | 'host'
    theme: load(STORE.theme, 'light'),
    round: parseInt(load(STORE.round, '1'), 10) || 1,
    board: null
  };

  var el = {
    title: document.getElementById('game-title'),
    meta: document.getElementById('game-meta'),
    card: document.getElementById('card'),
    icon: document.getElementById('card-icon'),
    cardTitle: document.getElementById('card-title'),
    cardSubtitle: document.getElementById('card-subtitle'),
    cardCount: document.getElementById('card-count'),
    body: document.getElementById('card-body'),
    tabbar: document.getElementById('tabbar'),
    viewToggle: document.getElementById('view-toggle'),
    viewLabel: document.getElementById('view-label'),
    themeToggle: document.getElementById('theme-toggle'),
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

  /* ---------- 初始化 ---------- */
  function init() {
    document.documentElement.setAttribute('data-theme', state.theme);
    el.themeToggle.textContent = state.theme === 'dark' ? '☀️' : '🌙';

    el.title.textContent = game.name;
    el.meta.textContent = game.subtitle + ' · ' + game.minPlayers + '–' + game.maxPlayers + ' 人 · ' + game.duration;
    document.documentElement.style.setProperty('--accent', game.accent || '#e8543f');

    renderTabs();
    renderCard();
    renderRound();
    renderView();
    bindEvents();
    restoreBoard();

    // 看过了就淡出滑动提示
    setTimeout(function () { el.swipeHint.style.opacity = '0'; }, 5000);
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
    el.icon.textContent = card.icon;
    el.cardTitle.textContent = card.title;
    el.cardSubtitle.textContent = card.subtitle;
    el.cardCount.textContent = (state.index + 1) + ' / ' + cards.length;

    var html = '';
    switch (card.type) {
      case 'list':       html = renderList(card); break;
      case 'goal':       html = renderGoal(card); break;
      case 'steps':      html = renderSteps(card); break;
      case 'spymaster':  html = renderSpymaster(card); break;
      default:           html = '<p>' + esc(card.subtitle || '') + '</p>';
    }
    el.body.innerHTML = html;

    // 重播入场动画
    el.card.style.animation = 'none';
    void el.card.offsetWidth;
    el.card.style.animation = '';

    bindCardEvents();
  }

  function renderList(card) {
    return '<div class="list">' + card.items.map(function (item) {
      return '<div class="list-item"><span class="tag">' + esc(item.tag) + '</span>' +
             '<span class="text">' + item.text + '</span></div>';
    }).join('') + '</div>';
  }

  function renderGoal(card) {
    return '<div class="goal-headline">' + esc(card.headline) + '</div>' +
      '<div class="point-grid">' + card.points.map(function (p) {
        return '<div class="point ' + esc(p.cls) + '"><div class="label">' + esc(p.label) +
               '</div><div class="value">' + esc(p.value) + '</div></div>';
      }).join('') + '</div>';
  }

  function renderSteps(card) {
    return '<div class="steps">' + card.steps.map(function (s) {
      return '<div class="step"><span class="phase">' + esc(s.phase) + '</span>' +
             '<div><div class="title">' + esc(s.title) + '</div>' +
             '<div class="detail">' + esc(s.detail) + '</div></div></div>';
    }).join('') + '</div>';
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
    var colors = []
      .concat(Array(9).fill('red'), Array(8).fill('blue'), Array(1).fill('black'), Array(7).fill('white'));
    var words = shuffle(game.wordPool).slice(0, 25);
    var shuffledColors = shuffle(colors);
    state.board = words.map(function (w, i) {
      return { word: w, color: shuffledColors[i], revealed: false };
    });
    saveBoard();
  }

  function saveBoard() {
    try { localStorage.setItem(STORE.board, JSON.stringify(state.board)); } catch (e) {}
  }

  function restoreBoard() {
    try {
      var raw = localStorage.getItem(STORE.board);
      if (raw) state.board = JSON.parse(raw);
    } catch (e) {}
  }

  /* ---------- 卡片内事件 ---------- */
  function bindCardEvents() {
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
  function renderRound() { el.roundNumber.textContent = state.round; }
  function setRound(n) {
    state.round = Math.max(1, n);
    save(STORE.round, String(state.round));
    renderRound();
  }

  /* ---------- 视角 ---------- */
  function renderView() {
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
    save(STORE.view, state.view);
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
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  init();
})();
