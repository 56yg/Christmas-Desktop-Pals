/**
 * 渲染进程逻辑：宠物、拖拽互动、雪花、控制台与扩展点。
 * 新增动物只需在 PET_TYPES 中注册一个 name + svg 即可（见 README）。
 */
(() => {
  'use strict';

  const api = window.desktopPets || {};
  const PET_SIZE = 88;
  const STORE_KEY = 'christmas-desktop-pals-v1';

  // ---------- 可复用 SVG 片段 ----------
  const FACE = `
    <ellipse cx="34" cy="57" rx="6" ry="4" fill="#ef9aad" opacity=".75"/>
    <ellipse cx="66" cy="57" rx="6" ry="4" fill="#ef9aad" opacity=".75"/>
    <g class="eyes-normal">
      <ellipse cx="40" cy="46" rx="4" ry="5.5" fill="#2b2b2b"/>
      <ellipse cx="60" cy="46" rx="4" ry="5.5" fill="#2b2b2b"/>
      <circle cx="41.5" cy="44" r="1.5" fill="#ffffff"/>
      <circle cx="61.5" cy="44" r="1.5" fill="#ffffff"/>
    </g>
    <g class="eyes-happy">
      <path d="M35 47 Q40 40 45 47" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M55 47 Q60 40 65 47" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
    <g class="mouth-normal">
      <path d="M46 58 Q50 62 54 58" stroke="#7a4a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </g>
    <g class="mouth-happy">
      <path d="M43 57 Q50 68 57 57 Z" fill="#df6f8b"/>
    </g>`;

  const HAT = `
    <path d="M20 32 L50 4 L80 32 Z" fill="#d92d20"/>
    <rect x="16" y="28" width="68" height="10" rx="5" fill="#ffffff"/>
    <circle cx="50" cy="6" r="9" fill="#ffffff"/>`;

  function makeSvg(body, dark, ear, extra, hat = true) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="84" cy="75" rx="9" ry="6" fill="${body}"/>
      <ellipse cx="50" cy="74" rx="27" ry="19" fill="${body}"/>
      <ellipse cx="38" cy="91" rx="9" ry="5" fill="${dark}"/>
      <ellipse cx="62" cy="91" rx="9" ry="5" fill="${dark}"/>
      ${ear}
      <circle cx="50" cy="48" r="27" fill="${body}"/>
      ${extra || ''}
      ${FACE}
      ${hat ? HAT : ''}
    </svg>`;
  }

  // ---------- 动物注册表（扩展点） ----------
  const PET_TYPES = {
    cat: {
      name: '小猫',
      svg: makeSvg(
        '#f6c177', '#e0a75f',
        `<path d="M27 34 L29 10 L47 25 Z" fill="#f6c177"/>
         <path d="M73 34 L71 10 L53 25 Z" fill="#f6c177"/>
         <path d="M31 28 L32 17 L41 25 Z" fill="#f3a7b3"/>
         <path d="M69 28 L68 17 L59 25 Z" fill="#f3a7b3"/>`,
        `<path d="M47 53 L53 53 L50 58 Z" fill="#d96d88"/>
         <path d="M24 55 L12 52 M24 60 L11 61 M76 55 L88 52 M76 60 L89 61"
               stroke="#7a4a3a" stroke-width="1.6" stroke-linecap="round"/>`
      ),
    },
    dog: {
      name: '小狗',
      svg: makeSvg(
        '#c98b5e', '#a66e45',
        `<ellipse cx="24" cy="45" rx="10" ry="18" fill="#a66e45" transform="rotate(18 24 45)"/>
         <ellipse cx="76" cy="45" rx="10" ry="18" fill="#a66e45" transform="rotate(-18 76 45)"/>`,
        `<ellipse cx="50" cy="59" rx="11" ry="8" fill="#f0d3b6"/>
         <ellipse cx="50" cy="55" rx="4" ry="3" fill="#3a2a22"/>
         <path d="M50 58 L50 62 M50 62 Q45 66 41 62 M50 62 Q55 66 59 62"
               stroke="#7a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`
      ),
    },
    rabbit: {
      name: '兔子',
      svg: makeSvg(
        '#f2efe6', '#dcd7c8',
        `<ellipse cx="37" cy="17" rx="8" ry="21" fill="#f2efe6"/>
         <ellipse cx="63" cy="17" rx="8" ry="21" fill="#f2efe6"/>
         <ellipse cx="37" cy="18" rx="4" ry="15" fill="#f3a7b3"/>
         <ellipse cx="63" cy="18" rx="4" ry="15" fill="#f3a7b3"/>`,
        `<path d="M47 55 L53 55 L50 60 Z" fill="#d96d88"/>`
      ),
    },
    penguin: {
      name: '企鹅',
      svg: makeSvg(
        '#33455c', '#243449',
        `<path d="M26 64 Q13 74 22 85" stroke="#33455c" stroke-width="9" fill="none" stroke-linecap="round"/>
         <path d="M74 64 Q87 74 78 85" stroke="#33455c" stroke-width="9" fill="none" stroke-linecap="round"/>`,
        `<ellipse cx="50" cy="52" rx="20" ry="23" fill="#f7f4ec"/>
         <path d="M43 55 L57 55 L50 64 Z" fill="#e8912f"/>`
      ),
    },
    reindeer: {
      name: '驯鹿',
      svg: makeSvg(
        '#a9714b', '#87583a',
        `<path d="M32 26 L24 8 M32 26 L34 6 M68 26 L76 8 M68 26 L66 6"
              stroke="#6f452c" stroke-width="4" stroke-linecap="round"/>
         <ellipse cx="24" cy="36" rx="8" ry="5" fill="#a9714b" transform="rotate(-25 24 36)"/>
         <ellipse cx="76" cy="36" rx="8" ry="5" fill="#a9714b" transform="rotate(25 76 36)"/>`,
        `<ellipse cx="50" cy="60" rx="13" ry="9" fill="#c99a72"/>
         <circle cx="50" cy="57" r="6" fill="#e23b3b"/>`
      ),
    },
    fox: {
      name: '小狐狸',
      svg: makeSvg(
        '#e8793b', '#c85f28',
        `<path d="M26 36 L24 8 L46 26 Z" fill="#e8793b"/>
         <path d="M74 36 L76 8 L54 26 Z" fill="#e8793b"/>
         <path d="M30 30 L28 17 L40 26 Z" fill="#f3a7b3"/>
         <path d="M70 30 L72 17 L60 26 Z" fill="#f3a7b3"/>`,
        `<path d="M50 48 L34 60 Q50 76 66 60 Z" fill="#f7ede2"/>
         <path d="M47 57 L53 57 L50 62 Z" fill="#3a2a22"/>`
      ),
    },
  };

  // ---------- 状态与 DOM ----------
  const state = {
    pets: [],
    snow: true,
    wander: false,
    sound: false,
    ontop: true,
  };

  const petsLayer = document.getElementById('pets');
  const fxLayer = document.getElementById('fx');
  const statusEl = document.getElementById('status');
  const panel = document.getElementById('panel');
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d');

  let draggingAny = false;
  let interactiveState = false;
  let flakes = [];
  let audioCtx = null;

  const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max));

  function setInteractiveState(want) {
    if (want === interactiveState) return;
    interactiveState = want;
    api.setInteractive?.(want);
  }

  function updateInteractive(x, y) {
    const el = document.elementFromPoint(x, y);
    const want = draggingAny || !!(el && el.closest('.interactive'));
    setInteractiveState(want);
  }

  // ---------- 持久化 ----------
  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch (_e) {
      return {};
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        pets: state.pets.map((p) => ({
          type: p.type, x: Math.round(p.x), y: Math.round(p.y), happy: p.happy,
        })),
        snow: state.snow,
        wander: state.wander,
        sound: state.sound,
        ontop: state.ontop,
      }));
    } catch (_e) {
      // 存储不可用时静默降级，不影响使用
    }
  }

  // ---------- 反馈效果 ----------
  function spawnFx(char, x, y, cls) {
    for (let i = 0; i < 5; i += 1) {
      const el = document.createElement('span');
      el.className = cls;
      el.textContent = char;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--dx', `${(Math.random() - 0.5) * 70}px`);
      el.style.animationDelay = `${i * 0.07}s`;
      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 1500);
    }
  }

  function playTone(freq) {
    if (!state.sound) return;
    try {
      if (!audioCtx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return;
        audioCtx = new Ctor();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.2);
    } catch (_e) {
      // 音频不可用时静默忽略
    }
  }

  function updateStatus() {
    const total = state.pets.reduce((sum, p) => sum + p.happy, 0);
    statusEl.textContent = `${state.pets.length} 位小伙伴 · 爱心 ${total}`;
  }

  // ---------- 宠物 ----------
  class Pet {
    constructor(type, x, y, happy = 0) {
      this.type = type;
      this.happy = happy;
      this.x = clamp(x, 0, Math.max(0, window.innerWidth - PET_SIZE));
      this.y = clamp(y, 0, Math.max(0, window.innerHeight - PET_SIZE));
      this.drag = null;
      this.happyTimer = null;
      this.wanderTimer = null;

      this.el = document.createElement('div');
      this.el.className = 'pet interactive';
      this.el.innerHTML =
        `<div class="art-wrap">${PET_TYPES[type].svg}</div>` +
        '<button class="pet-remove" title="移除小伙伴">×</button>';

      this.el.addEventListener('pointerdown', (e) => this.onDown(e));
      this.el.addEventListener('pointermove', (e) => this.onMove(e));
      this.el.addEventListener('pointerup', (e) => this.onUp(e));
      this.el.addEventListener('pointercancel', (e) => this.onUp(e));
      this.el.querySelector('.pet-remove').addEventListener('click', (e) => {
        e.stopPropagation();
        this.remove();
      });

      petsLayer.appendChild(this.el);
      this.apply();
    }

    apply() {
      this.el.style.left = `${this.x}px`;
      this.el.style.top = `${this.y}px`;
    }

    onDown(e) {
      if (e.button !== 0 || e.target.closest('.pet-remove')) return;
      e.preventDefault();
      this.el.setPointerCapture(e.pointerId);
      draggingAny = true;
      setInteractiveState(true);
      this.drag = {
        id: e.pointerId,
        dx: e.clientX - this.x,
        dy: e.clientY - this.y,
        sx: e.clientX,
        sy: e.clientY,
        moved: false,
      };
      this.el.classList.add('dragging');
    }

    onMove(e) {
      if (!this.drag || this.drag.id !== e.pointerId) return;
      const d = this.drag;
      if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) > 4) d.moved = true;
      this.x = clamp(e.clientX - d.dx, 0, Math.max(0, window.innerWidth - PET_SIZE));
      this.y = clamp(e.clientY - d.dy, 0, Math.max(0, window.innerHeight - PET_SIZE));
      this.apply();
    }

    onUp(e) {
      if (!this.drag || this.drag.id !== e.pointerId) return;
      const moved = this.drag.moved;
      this.drag = null;
      draggingAny = false;
      this.el.classList.remove('dragging');
      try {
        this.el.releasePointerCapture(e.pointerId);
      } catch (_e) {
        // 已自动释放
      }
      if (!moved) this.pet();
      updateInteractive(e.clientX, e.clientY);
      save();
    }

    pet() {
      this.happy += 1;
      this.el.classList.add('happy');
      clearTimeout(this.happyTimer);
      this.happyTimer = setTimeout(() => this.el.classList.remove('happy'), 900);
      spawnFx('♥', this.x + PET_SIZE / 2, this.y + 10, 'heart');
      playTone(520 + Math.random() * 160);
      updateStatus();
    }

    wanderStep() {
      const maxX = Math.max(0, window.innerWidth - PET_SIZE);
      const maxY = Math.max(0, window.innerHeight - PET_SIZE);
      const upper = Math.min(window.innerHeight * 0.35, maxY);
      const nx = clamp(this.x + (Math.random() - 0.5) * 120, 0, maxX);
      const ny = clamp(this.y + (Math.random() - 0.5) * 60, upper, maxY);
      this.el.style.transition = 'left 1.1s ease, top 1.1s ease';
      this.x = nx;
      this.y = ny;
      this.apply();
      clearTimeout(this.wanderTimer);
      this.wanderTimer = setTimeout(() => {
        this.el.style.transition = '';
      }, 1150);
    }

    remove() {
      clearTimeout(this.happyTimer);
      clearTimeout(this.wanderTimer);
      this.el.remove();
      state.pets = state.pets.filter((p) => p !== this);
      updateStatus();
      save();
    }
  }

  function addPet(type, x, y, happy = 0, persist = true) {
    if (!PET_TYPES[type]) return null;
    const n = state.pets.length;
    const px = x == null ? Math.max(20, window.innerWidth - 200 - (n % 4) * 100) : x;
    const py = y == null ? Math.max(20, window.innerHeight - 280 - Math.floor(n / 4) * 100) : y;
    const pet = new Pet(type, px, py, happy);
    state.pets.push(pet);
    updateStatus();
    if (persist) save();
    return pet;
  }

  function resetPositions() {
    state.pets.forEach((p, i) => {
      p.x = clamp(Math.max(20, window.innerWidth - 200 - (i % 4) * 100), 0,
        Math.max(0, window.innerWidth - PET_SIZE));
      p.y = clamp(Math.max(20, window.innerHeight - 280 - Math.floor(i / 4) * 100), 0,
        Math.max(0, window.innerHeight - PET_SIZE));
      p.apply();
    });
    save();
  }

  function clampPets() {
    state.pets.forEach((p) => {
      p.x = clamp(p.x, 0, Math.max(0, window.innerWidth - PET_SIZE));
      p.y = clamp(p.y, 0, Math.max(0, window.innerHeight - PET_SIZE));
      p.apply();
    });
  }

  function feedPet() {
    if (!state.pets.length) return;
    const p = state.pets[Math.floor(Math.random() * state.pets.length)];
    spawnFx('●', p.x + PET_SIZE / 2, p.y + PET_SIZE - 12, 'crumb');
    p.pet();
  }

  // ---------- 雪花 ----------
  function resizeSnow() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(180, Math.max(40,
      Math.round((window.innerWidth * window.innerHeight) / 14000)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1 + Math.random() * 2.6,
      s: 0.4 + Math.random() * 1.2,
      a: 0.35 + Math.random() * 0.5,
    }));
  }

  function drawSnow() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (state.snow) {
      ctx.fillStyle = '#ffffff';
      for (const f of flakes) {
        f.y += f.s;
        f.x += Math.sin(f.y / 45) * 0.25;
        if (f.y > window.innerHeight + 5) {
          f.y = -5;
          f.x = Math.random() * window.innerWidth;
        }
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(drawSnow);
  }

  // ---------- 控制台 ----------
  function buildAddButtons() {
    const row = document.getElementById('petAddRow');
    Object.entries(PET_TYPES).forEach(([type, def]) => {
      const btn = document.createElement('button');
      btn.className = 'add-btn';
      btn.dataset.add = type;
      btn.innerHTML = `${def.svg}<span>${def.name}</span>`;
      btn.addEventListener('click', () => addPet(type));
      row.appendChild(btn);
    });
  }

  function applyToggles() {
    document.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.classList.toggle('active', !!state[btn.dataset.toggle]);
    });
    api.setAlwaysOnTop?.(state.ontop);
  }

  function toggle(name) {
    state[name] = !state[name];
    applyToggles();
    save();
  }

  function wirePanel() {
    document.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => toggle(btn.dataset.toggle));
    });
    document.getElementById('feedBtn').addEventListener('click', feedPet);
    document.getElementById('resetBtn').addEventListener('click', resetPositions);
    document.getElementById('quitBtn').addEventListener('click', () => api.quit?.());
    document.getElementById('collapseBtn').addEventListener('click', () => {
      panel.classList.toggle('collapsed');
    });
    document.getElementById('hideBtn').addEventListener('click', () => api.hideWindow?.());
  }

  // ---------- 主进程命令 ----------
  function wireCommands() {
    api.onCommand?.((channel, payload) => {
      switch (channel) {
        case 'command:add-pet': addPet(payload); break;
        case 'command:toggle-snow': toggle('snow'); break;
        case 'command:toggle-wander': toggle('wander'); break;
        case 'command:toggle-sound': toggle('sound'); break;
        case 'command:toggle-ontop': toggle('ontop'); break;
        case 'command:reset-pets': resetPositions(); break;
        case 'command:toggle-panel': panel.classList.toggle('collapsed'); break;
        case 'command:viewport-changed':
          resizeSnow();
          clampPets();
          break;
        default: break;
      }
    });
  }

  // ---------- 启动 ----------
  function init() {
    buildAddButtons();
    wirePanel();
    wireCommands();
    resizeSnow();
    drawSnow();

    window.addEventListener('resize', () => {
      resizeSnow();
      clampPets();
    });
    document.addEventListener('mousemove', (e) => updateInteractive(e.clientX, e.clientY));
    document.addEventListener('mouseleave', () => {
      if (!draggingAny) setInteractiveState(false);
    });

    const saved = load();
    if (typeof saved.snow === 'boolean') state.snow = saved.snow;
    if (typeof saved.wander === 'boolean') state.wander = saved.wander;
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.ontop === 'boolean') state.ontop = saved.ontop;

    const initialPets = Array.isArray(saved.pets) && saved.pets.length
      ? saved.pets
      : [{ type: 'cat' }, { type: 'reindeer' }, { type: 'penguin' }];

    initialPets.forEach((item) => {
      addPet(item.type, item.x, item.y, item.happy || 0, false);
    });

    applyToggles();
    updateStatus();

    // 自动散步定时器（默认关闭，可在控制台开启）
    setInterval(() => {
      if (!state.wander) return;
      state.pets.forEach((p) => p.wanderStep());
    }, 1400);
  }

  init();
})();
