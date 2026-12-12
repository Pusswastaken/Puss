/* Puss — app */
(function () {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // ---------- Storage ----------
  const store = {
    get(k, def) {
      try {
        const v = localStorage.getItem('puss_' + k);
        return v == null ? def : JSON.parse(v);
      } catch {
        return def;
      }
    },
    set(k, v) {
      localStorage.setItem('puss_' + k, JSON.stringify(v));
    },
  };

  // ---------- Defaults ----------
  const DEFAULT_BOOKMARKS = [
    { id: 'discord', label: 'discord', url: 'https://discord.com/app', icon: '💬', color: '#5865F2' },
    { id: 'reddit', label: 'reddit', url: 'https://reddit.com', icon: '🟠', color: '#FF4500' },
    { id: 'instagram', label: 'instagram', url: 'https://instagram.com', icon: '📷', color: '#E1306C' },
    { id: 'tiktok', label: 'tiktok', url: 'https://tiktok.com', icon: '🎵', color: '#69C9D0' },
    { id: 'youtube', label: 'youtube', url: 'https://youtube.com', icon: '▶️', color: '#FF0000' },
    { id: 'music', label: 'music', url: 'https://music.youtube.com', icon: '🎶', color: '#1DB954' },
    { id: 'games', label: 'games', url: '#games', icon: '🎮', color: '#a78bfa' },
    { id: 'profile', label: 'profile', url: 'https://github.com', icon: '👤', color: '#8b8b9a' },
    { id: 'ai', label: 'ai', url: 'https://chat.openai.com', icon: '✨', color: '#10a37f' },
    { id: 'settings', label: 'settings', url: '#settings', icon: '⚙️', color: '#6b7280' },
  ];

  const GAMES = [
    { title: 'Slope', meta: 'Endless', url: 'https://slope.game', emoji: '🏔️' },
    { title: '2048', meta: 'Puzzle', url: 'https://play2048.co', emoji: '🔢' },
    { title: 'Cookie Clicker', meta: 'Idle', url: 'https://orteil.dashnet.org/cookieclicker/', emoji: '🍪' },
    { title: 'Krunker', meta: 'FPS', url: 'https://krunker.io', emoji: '🔫' },
    { title: 'Shell Shockers', meta: 'FPS', url: 'https://shellshock.io', emoji: '🥚' },
    { title: '1v1.LOL', meta: 'Battle', url: 'https://1v1.lol', emoji: '🏗️' },
    { title: 'Minecraft Classic', meta: 'Sandbox', url: 'https://classic.minecraft.net', emoji: '⛏️' },
    { title: 'Tetris', meta: 'Puzzle', url: 'https://tetris.com/play-tetris', emoji: '🧱' },
    { title: 'Snake', meta: 'Classic', url: 'https://playsnake.org', emoji: '🐍' },
    { title: 'Flappy Bird', meta: 'Arcade', url: 'https://flappybird.io', emoji: '🐦' },
    { title: 'Geometry Dash', meta: 'Rhythm', url: 'https://geometrydash.io', emoji: '💠' },
    { title: 'Subway Surfers', meta: 'Runner', url: 'https://poki.com/en/g/subway-surfers', emoji: '🚇' },
    { title: 'Temple Run 2', meta: 'Runner', url: 'https://poki.com/en/g/temple-run-2', emoji: '🏃' },
    { title: 'Basketball Stars', meta: 'Sports', url: 'https://poki.com/en/g/basketball-stars', emoji: '🏀' },
    { title: 'Soccer Skills', meta: 'Sports', url: 'https://poki.com/en/g/soccer-skills-euro-cup', emoji: '⚽' },
    { title: 'Chess', meta: 'Board', url: 'https://chess.com/play/online', emoji: '♟️' },
    { title: 'Wordle', meta: 'Word', url: 'https://nytimes.com/games/wordle', emoji: '📝' },
    { title: 'Agar.io', meta: 'IO', url: 'https://agar.io', emoji: '🟢' },
    { title: 'Slither.io', meta: 'IO', url: 'https://slither.io', emoji: '🐍' },
    { title: 'Hole.io', meta: 'IO', url: 'https://hole-io.com', emoji: '🕳️' },
    { title: 'Paper.io 2', meta: 'IO', url: 'https://paper-io.com', emoji: '📄' },
    { title: 'Crossy Road', meta: 'Arcade', url: 'https://poki.com/en/g/crossy-road', emoji: '🐔' },
    { title: 'Doodle Jump', meta: 'Arcade', url: 'https://poki.com/en/g/doodle-jump', emoji: '✏️' },
    { title: 'Fireboy & Watergirl', meta: 'Co-op', url: 'https://poki.com/en/g/fireboy-and-watergirl-1-forest-temple', emoji: '🔥' },
  ];

  const AI_LINKS = [
    { id: 'chatgpt', label: 'ChatGPT', url: 'https://chat.openai.com', icon: '🤖', color: '#10a37f' },
    { id: 'claude', label: 'Claude', url: 'https://claude.ai', icon: '🧠', color: '#d97757' },
    { id: 'gemini', label: 'Gemini', url: 'https://gemini.google.com', icon: '💎', color: '#4285f4' },
    { id: 'grok', label: 'Grok', url: 'https://x.com/i/grok', icon: '⚡', color: '#1d9bf0' },
    { id: 'perplexity', label: 'Perplexity', url: 'https://perplexity.ai', icon: '🔍', color: '#20b8cd' },
  ];

  const MUSIC_LINKS = [
    { id: 'ytmusic', label: 'YT Music', url: 'https://music.youtube.com', icon: '🎶', color: '#ff0000' },
    { id: 'spotify', label: 'Spotify', url: 'https://open.spotify.com', icon: '🟢', color: '#1DB954' },
    { id: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com', icon: '☁️', color: '#ff5500' },
    { id: 'radio', label: 'Radio Garden', url: 'https://radio.garden', icon: '📻', color: '#7c3aed' },
  ];

  const QUOTES = [
    'puss is puss',
    'boots on, search on',
    'absolute puss energy',
    'type anything, go anywhere',
    'dark mode default',
    'the cat is watching',
  ];

  // ---------- Cursor cat ----------
  const cat = $('#cursor-cat');
  let catX = window.innerWidth / 2;
  let catY = window.innerHeight / 2;
  let targetX = catX;
  let targetY = catY;
  let catOn = store.get('cursorCat', true);

  function updateCatVisibility() {
    if (catOn && !document.body.classList.contains('no-cat')) {
      cat.classList.remove('hidden');
      document.body.style.cursor = 'none';
    } else {
      cat.classList.add('hidden');
      document.body.style.cursor = 'auto';
    }
  }

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function animateCat() {
    catX += (targetX - catX) * 0.18;
    catY += (targetY - catY) * 0.18;
    cat.style.left = catX + 'px';
    cat.style.top = catY + 'px';
    requestAnimationFrame(animateCat);
  }
  animateCat();
  updateCatVisibility();

  // ---------- Background threads ----------
  const canvas = $('#bg-canvas');
  const ctx = canvas.getContext('2d');
  let mouse = { x: 0.5, y: 0.5 };
  let interactive = store.get('interactiveBg', true);
  let bgMode = store.get('bg', 'threads');
  let reduceMotion = store.get('reduceMotion', false);

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX / window.innerWidth;
    mouse.y = e.clientY / window.innerHeight;
  });

  const lines = [];
  const LINE_COUNT = 48;
  for (let i = 0; i < LINE_COUNT; i++) {
    lines.push({
      y: Math.random(),
      speed: 0.00015 + Math.random() * 0.0004,
      amp: 0.02 + Math.random() * 0.06,
      phase: Math.random() * Math.PI * 2,
      width: 0.3 + Math.random() * 1.2,
    });
  }

  let t = 0;
  function drawBg() {
    if (reduceMotion || bgMode === 'none') {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      requestAnimationFrame(drawBg);
      return;
    }
    t += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const w = canvas.width;
    const h = canvas.height;
    const mx = interactive ? mouse.x : 0.5;
    const my = interactive ? mouse.y : 0.5;

    ctx.lineCap = 'round';
    for (let i = 0; i < lines.length; i++) {
      const L = lines[i];
      const baseY = L.y * h + Math.sin(t * L.speed * 60 + L.phase) * L.amp * h;
      const offset = (mx - 0.5) * 40 * (i / lines.length) + (my - 0.5) * 20;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(255,255,255,${0.03 + (i % 7) * 0.008})`;
      ctx.lineWidth = L.width;
      for (let x = 0; x <= w; x += 8) {
        const y =
          baseY +
          offset +
          Math.sin(x * 0.004 + t * 0.008 + L.phase) * (12 + L.amp * 80) +
          Math.sin(x * 0.0015 - t * 0.004) * 8;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    requestAnimationFrame(drawBg);
  }
  drawBg();

  // ---------- Pages ----------
  function showPage(name) {
    $$('.page').forEach((p) => p.classList.remove('active'));
    $$('.nav-btn').forEach((b) => b.classList.remove('active'));
    const page = $('#page-' + name);
    if (page) page.classList.add('active');
    const btn = $(`.nav-btn[data-page="${name}"]`);
    if (btn) btn.classList.add('active');
  }

  $$('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => showPage(btn.dataset.page));
  });

  // ---------- Bookmarks ----------
  let bookmarks = store.get('bookmarks', DEFAULT_BOOKMARKS);

  function renderBookmarks() {
    const grid = $('#bookmarks-grid');
    if (!grid) return;
    grid.innerHTML = '';
    bookmarks.forEach((b) => {
      const a = document.createElement('a');
      a.className = 'bookmark';
      a.href = b.url;
      a.innerHTML = `
        <div class="bookmark-icon" style="background:${b.color}22;color:${b.color}">${b.icon}</div>
        <div class="bookmark-label">${b.label}</div>
      `;
      a.addEventListener('click', (e) => {
        if (b.url.startsWith('#')) {
          e.preventDefault();
          const page = b.url.slice(1);
          if (page === 'games') showPage('games');
          else if (page === 'settings') showPage('settings');
          else if (page === 'ai') showPage('ai');
          else if (page === 'music') showPage('music');
        } else {
          e.preventDefault();
          openUrl(b.url);
        }
      });
      grid.appendChild(a);
    });
  }

  function renderSimpleGrid(id, items) {
    const grid = $(id);
    if (!grid) return;
    grid.innerHTML = '';
    items.forEach((b) => {
      const a = document.createElement('a');
      a.className = 'bookmark';
      a.href = b.url;
      a.innerHTML = `
        <div class="bookmark-icon" style="background:${b.color}22;color:${b.color}">${b.icon}</div>
        <div class="bookmark-label">${b.label}</div>
      `;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        openUrl(b.url);
      });
      grid.appendChild(a);
    });
  }

  // ---------- Games ----------
  function renderGames(filter = '') {
    const grid = $('#games-grid');
    if (!grid) return;
    const q = filter.trim().toLowerCase();
    grid.innerHTML = '';
    GAMES.filter((g) => !q || g.title.toLowerCase().includes(q) || g.meta.toLowerCase().includes(q)).forEach((g) => {
      const a = document.createElement('a');
      a.className = 'game-card';
      a.href = g.url;
      a.innerHTML = `
        <div class="game-thumb">${g.emoji}</div>
        <div class="game-info">
          <div class="game-title">${g.title}</div>
          <div class="game-meta">${g.meta}</div>
        </div>
      `;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        openUrl(g.url);
      });
      grid.appendChild(a);
    });
  }

  $('#games-filter')?.addEventListener('input', (e) => renderGames(e.target.value));

  // ---------- Browser / search ----------
  const searchEngine = () => store.get('searchEngine', 'google');
  const defaultOpen = () => store.get('defaultOpen', 'iframe');

  function isUrl(str) {
    const s = str.trim();
    if (/^https?:\/\//i.test(s)) return true;
    if (/^[a-z0-9-]+\.[a-z]{2,}/i.test(s) && !s.includes(' ')) return true;
    return false;
  }

  function toSearchUrl(q) {
    const eng = searchEngine();
    const encoded = encodeURIComponent(q);
    if (eng === 'duckduckgo') return `https://duckduckgo.com/?q=${encoded}`;
    if (eng === 'bing') return `https://www.bing.com/search?q=${encoded}`;
    return `https://www.google.com/search?q=${encoded}`;
  }

  function normalizeUrl(input) {
    let s = input.trim();
    if (!s) return null;
    if (isUrl(s)) {
      if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
      return s;
    }
    return toSearchUrl(s);
  }

  const frame = $('#browser-frame');
  const empty = $('#browser-empty');
  const urlInput = $('#url-input');
  const historyStack = [];
  let histIdx = -1;

  function openUrl(raw, push = true) {
    const url = normalizeUrl(raw);
    if (!url) return;

    const mode = $('#proxy-mode')?.value || defaultOpen();

    if (mode === 'newtab') {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    // iframe mode
    showPage('browser');
    if (urlInput) urlInput.value = url;
    if (empty) empty.classList.add('hidden');
    if (frame) {
      frame.classList.add('visible');
      try {
        frame.src = url;
      } catch {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    }
    if (push) {
      historyStack.splice(histIdx + 1);
      historyStack.push(url);
      histIdx = historyStack.length - 1;
    }
  }

  $('#home-search')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#search-input')?.value;
    if (v) openUrl(v);
  });

  $('#url-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = urlInput?.value;
    if (v) openUrl(v);
  });

  $('#btn-back')?.addEventListener('click', () => {
    if (histIdx > 0) {
      histIdx--;
      openUrl(historyStack[histIdx], false);
    } else {
      try {
        frame?.contentWindow?.history?.back();
      } catch {}
    }
  });
  $('#btn-forward')?.addEventListener('click', () => {
    if (histIdx < historyStack.length - 1) {
      histIdx++;
      openUrl(historyStack[histIdx], false);
    } else {
      try {
        frame?.contentWindow?.history?.forward();
      } catch {}
    }
  });
  $('#btn-reload')?.addEventListener('click', () => {
    if (frame?.src) frame.src = frame.src;
  });

  // keyboard /
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
      e.preventDefault();
      showPage('home');
      $('#search-input')?.focus();
    }
  });

  // ---------- Search quotes ----------
  let quoteIdx = 0;
  function rotateQuotes() {
    if (!store.get('searchQuotes', true)) return;
    const input = $('#search-input');
    if (!input || document.activeElement === input) return;
    quoteIdx = (quoteIdx + 1) % QUOTES.length;
    input.placeholder = QUOTES[quoteIdx];
  }
  setInterval(rotateQuotes, 4000);

  // ---------- Settings ----------
  function applyThemeColor(c) {
    document.documentElement.style.setProperty('--accent', c);
    store.set('themeColor', c);
    $$('.color-dot').forEach((d) => d.classList.toggle('active', d.dataset.color === c));
  }

  const savedColor = store.get('themeColor', '#ffffff');
  applyThemeColor(savedColor);

  $('#theme-colors')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.color-dot');
    if (btn) applyThemeColor(btn.dataset.color);
  });

  $('#bg-select').value = bgMode;
  $('#bg-select')?.addEventListener('change', (e) => {
    bgMode = e.target.value;
    store.set('bg', bgMode);
  });

  $('#interactive-bg').checked = interactive;
  $('#interactive-bg')?.addEventListener('change', (e) => {
    interactive = e.target.checked;
    store.set('interactiveBg', interactive);
  });

  $('#cursor-cat-toggle').checked = catOn;
  $('#cursor-cat-toggle')?.addEventListener('change', (e) => {
    catOn = e.target.checked;
    store.set('cursorCat', catOn);
    updateCatVisibility();
  });

  $('#reduce-motion').checked = reduceMotion;
  $('#reduce-motion')?.addEventListener('change', (e) => {
    reduceMotion = e.target.checked;
    store.set('reduceMotion', reduceMotion);
    document.body.classList.toggle('reduce-motion', reduceMotion);
  });
  if (reduceMotion) document.body.classList.add('reduce-motion');

  $('#search-quotes').checked = store.get('searchQuotes', true);
  $('#search-quotes')?.addEventListener('change', (e) => {
    store.set('searchQuotes', e.target.checked);
  });

  $('#show-bookmarks').checked = store.get('showBookmarks', true);
  $('#show-bookmarks')?.addEventListener('change', (e) => {
    store.set('showBookmarks', e.target.checked);
    $('#bookmarks-grid').style.display = e.target.checked ? '' : 'none';
  });
  if (!store.get('showBookmarks', true)) {
    const g = $('#bookmarks-grid');
    if (g) g.style.display = 'none';
  }

  $('#search-engine').value = searchEngine();
  $('#search-engine')?.addEventListener('change', (e) => store.set('searchEngine', e.target.value));

  $('#default-open').value = defaultOpen();
  $('#default-open')?.addEventListener('change', (e) => store.set('defaultOpen', e.target.value));

  $('#clear-data')?.addEventListener('click', () => {
    if (confirm('Clear all Puss data on this device?')) {
      Object.keys(localStorage)
        .filter((k) => k.startsWith('puss_'))
        .forEach((k) => localStorage.removeItem(k));
      location.reload();
    }
  });

  // ---------- Init ----------
  renderBookmarks();
  renderGames();
  renderSimpleGrid('#ai-grid', AI_LINKS);
  renderSimpleGrid('#music-grid', MUSIC_LINKS);
  showPage('home');

  // Edit bookmarks (simple prompt add)
  $('#edit-bookmarks')?.addEventListener('click', () => {
    const url = prompt('Add bookmark URL (or leave empty to reset defaults):');
    if (url === null) return;
    if (!url.trim()) {
      bookmarks = DEFAULT_BOOKMARKS;
      store.set('bookmarks', bookmarks);
      renderBookmarks();
      return;
    }
    const label = prompt('Label:', url.replace(/^https?:\/\//, '').split('/')[0]) || 'link';
    bookmarks.push({
      id: 'custom-' + Date.now(),
      label,
      url: normalizeUrl(url) || url,
      icon: '🔗',
      color: '#8b8b9a',
    });
    store.set('bookmarks', bookmarks);
    renderBookmarks();
  });
})();
