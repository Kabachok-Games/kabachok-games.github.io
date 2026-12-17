(() => {
  const i18n = {
    ru: {
      pageTitle: 'Kabachok Games: Выращиваем браузерные игры',
      'nav.games': 'Игры',
      'nav.studio': 'О студии',
      'nav.splash': 'Сплеш-кит',
      'nav.cta': 'Наши игры',
      'hero.title': 'Выращиваем браузерные игры',
      'hero.lead': 'Независимая инди-студия быстрых 2D и 3D-игр. Открыл в браузере и сразу в дело, на телефоне или ПК.',
      'hero.primary': 'Смотреть игры',
      'hero.secondary': 'Сплеш-интро',
      'games.title': 'Первый урожай',
      'games.note': 'Скоро на Яндекс Играх',
      'games.shotGarage': 'Гараж',
      'games.shotCombat': 'Бой',
      'games.shotDesert': 'Пустыня',
      'games.status': 'В разработке',
      'games.name': 'Штурмобили',
      'games.desc': 'Собирай штурмовую колонну из Броненосцев, Искр и Жуков, включай ЭМИ и щит в нужную секунду и разноси укреплённый штаб за пять атак.',
      'games.tag1': 'Яндекс Игры',
      'games.tag2': 'Телефон и ПК',
      'games.cta': 'Следить на GitHub',
      'craft.title': 'Как мы выращиваем игры',
      'craft.c1Title': 'Мгновенный старт в один клик',
      'craft.c1Desc': 'Лёгкие WebGL и Canvas-сборки, которые открываются за пару секунд на любом телефоне и ПК без скачиваний.',
      'craft.c2Title': 'Сочный тактильный отклик',
      'craft.c2Desc': 'Живой Web Audio, физика попаданий, плавные 60 FPS и управление, одинаково удобное мышью и одним пальцем.',
      'craft.c3Title': 'Чиловый вайб без духоты',
      'craft.c3Desc': 'Понятная механика с первой секунды, честные награды и ноль лишнего визуального шума на экране.',
      'splash.title': 'Фирменный сплеш-кит студии',
      'splash.desc': 'Каждая игра Kabachok Games открывается узнаваемым экраном загрузки с бегущим кабачком, едиными токенами и быстрым входом в геймплей.',
      'splash.replay': 'Повторить загрузку',
      'splash.fullscreen': 'На весь экран',
      'splash.loading': 'Загрузка…',
      'splash.ready': 'Готово! В игру!',
      'splash.close': 'Закрыть',
      'footer.tagline': 'Выращиваем игры быстро и сочно, прямо в браузере.',
      'footer.heading': 'Площадки и ссылки',
      'footer.yandex': 'Яндекс Игры (скоро)',
      'footer.kit': 'Сплеш-кит студии',
      'footer.copy': '© 2026 Kabachok Games. Все права выращены на грядке.',
    },
    en: {
      pageTitle: 'Kabachok Games: We Grow Browser Games',
      'nav.games': 'Games',
      'nav.studio': 'Studio',
      'nav.splash': 'Splash Kit',
      'nav.cta': 'Our games',
      'hero.title': 'We grow browser games',
      'hero.lead': 'An independent studio crafting snappy 2D and 3D web games. Open in any browser and jump right in, on mobile or desktop.',
      'hero.primary': 'Explore games',
      'hero.secondary': 'Splash intro',
      'games.title': 'First harvest',
      'games.note': 'Coming soon to Yandex Games',
      'games.shotGarage': 'Garage',
      'games.shotCombat': 'Combat',
      'games.shotDesert': 'Desert',
      'games.status': 'In development',
      'games.name': 'Siege Rigs',
      'games.desc': 'Build an assault convoy of Ironclads, Sparks, and Beetles, time your EMP and shield, and smash the fortified enemy HQ in five waves.',
      'games.tag1': 'Yandex Games',
      'games.tag2': 'Mobile & PC',
      'games.cta': 'Follow on GitHub',
      'craft.title': 'How we grow games',
      'craft.c1Title': 'Instant one-click launch',
      'craft.c1Desc': 'Lightweight WebGL and Canvas builds that load in seconds on any phone or desktop with zero downloads.',
      'craft.c2Title': 'Juicy tactile feel',
      'craft.c2Desc': 'Procedural Web Audio, punchy impact feedback, smooth 60 FPS, and effortless mouse or one-thumb controls.',
      'craft.c3Title': 'Chill vibes, zero bloat',
      'craft.c3Desc': 'Readable mechanics from second one, fair rewarded bonuses, and zero visual clutter on screen.',
      'splash.title': 'Studio splash kit',
      'splash.desc': 'Every Kabachok Games release opens with our signature running-zucchini loader, unified design tokens, and instant entry into play.',
      'splash.replay': 'Replay loader',
      'splash.fullscreen': 'Fullscreen',
      'splash.loading': 'Loading…',
      'splash.ready': 'Ready to play!',
      'splash.close': 'Close',
      'footer.tagline': 'We grow snappy, juicy games right in your browser.',
      'footer.heading': 'Platforms & links',
      'footer.yandex': 'Yandex Games (soon)',
      'footer.kit': 'Studio splash kit',
      'footer.copy': '© 2026 Kabachok Games. Freshly grown in the garden.',
    },
  };

  const shots = {
    garage: {
      src: 'assets/games/siege-rigs-garage.jpg',
      altRu: 'Штурмобили — экран 3D-гаража с боевой машиной',
      altEn: 'Siege Rigs — 3D garage screen with assault vehicle',
    },
    combat: {
      src: 'assets/games/siege-rigs-combat.jpg',
      altRu: 'Штурмобили — бой колонны против вражеских башен на зелёном острове',
      altEn: 'Siege Rigs — convoy combat against enemy turrets on a sunlit island',
    },
    desert: {
      src: 'assets/games/siege-rigs-desert.jpg',
      altRu: 'Штурмобили — тактическая пустынная карта с выбором отряда и вражеским штабом',
      altEn: 'Siege Rigs — tactical desert map with squad loadout and enemy HQ',
    },
  };

  let currentLang = 'ru';
  let currentShot = 'garage';
  let soundEnabled = true;
  let audioCtx = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function playPop(freq = 620) {
    if (!soundEnabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === 'suspended') void audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.62, now + 0.06);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // Ignore if audio context is unavailable
    }
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'ru';
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;
    try {
      localStorage.setItem('kg_site_lang', currentLang);
    } catch {
      // Ignore storage errors
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });

    const screen = document.getElementById('gameScreen');
    if (screen && shots[currentShot]) {
      screen.alt = currentLang === 'ru' ? shots[currentShot].altRu : shots[currentShot].altEn;
    }
  }

  // Sound toggle
  const soundToggle = document.getElementById('soundToggle');
  const iconOn = document.getElementById('soundIconOn');
  const iconOff = document.getElementById('soundIconOff');
  soundToggle?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.setAttribute('aria-pressed', String(soundEnabled));
    if (iconOn && iconOff) {
      iconOn.hidden = !soundEnabled;
      iconOff.hidden = soundEnabled;
    }
    if (soundEnabled) playPop(740);
  });

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playPop(680);
      applyLang(btn.getAttribute('data-lang') || 'ru');
    });
  });

  // Real Siege Rigs screenshot switcher
  const gameScreen = document.getElementById('gameScreen');
  document.querySelectorAll('.shot-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-shot');
      if (!key || !shots[key] || !gameScreen) return;
      currentShot = key;
      playPop(560);

      document.querySelectorAll('.shot-tab').forEach((t) => {
        t.setAttribute('aria-selected', String(t === tab));
      });

      gameScreen.classList.add('is-switching');
      window.setTimeout(() => {
        gameScreen.src = shots[key].src;
        gameScreen.alt = currentLang === 'ru' ? shots[key].altRu : shots[key].altEn;
        gameScreen.classList.remove('is-switching');
      }, 110);
    });
  });

  // Reusable GPU-only progress runner (transform: scaleX & translateX only)
  function createLoaderController(stageId, fillId, runnerId, pctId, statusId, trackId) {
    const stage = document.getElementById(stageId);
    const fill = document.getElementById(fillId);
    const runner = document.getElementById(runnerId);
    const pctEl = document.getElementById(pctId);
    const statusEl = document.getElementById(statusId);
    const trackEl = document.getElementById(trackId);
    let timer = null;
    let value = 0;

    function render(p) {
      const clamped = Math.max(0, Math.min(100, p));
      const ratio = clamped / 100;
      if (fill) fill.style.setProperty('--progress', ratio.toFixed(3));
      if (stage && runner) {
        const travel = Math.max(0, stage.clientWidth - runner.offsetWidth);
        runner.style.setProperty('--runner-x', `${Math.round(travel * ratio)}px`);
      }
      if (pctEl) pctEl.textContent = `${Math.round(clamped)}%`;
      if (trackEl) trackEl.setAttribute('aria-valuenow', String(Math.round(clamped)));
      if (statusEl) {
        const dict = i18n[currentLang];
        statusEl.textContent = clamped >= 100 ? dict['splash.ready'] : dict['splash.loading'];
      }
    }

    function run() {
      if (timer) window.clearInterval(timer);
      value = 0;
      render(0);
      timer = window.setInterval(() => {
        value = Math.min(100, value + 6 + Math.random() * 9);
        render(value);
        if (value >= 100) {
          window.clearInterval(timer);
          timer = null;
        }
      }, 85);
    }

    window.addEventListener('resize', () => render(value));
    return { run, render };
  }

  const inlineLoader = createLoaderController(
    'inlineLoaderStage',
    'inlineFill',
    'inlineRunner',
    'inlinePct',
    'inlineStatus',
    'inlineTrack'
  );
  const modalLoader = createLoaderController(
    'modalLoaderStage',
    'modalFill',
    'modalRunner',
    'modalPct',
    'modalStatus',
    'modalTrack'
  );

  // Initial static preview state (78%)
  inlineLoader.render(78);

  document.getElementById('replayInlineSplash')?.addEventListener('click', () => {
    playPop(660);
    inlineLoader.run();
  });

  // Fullscreen splash modal
  const splashModal = document.getElementById('splashModal');
  const closeModalBtn = document.getElementById('closeSplashModal');

  function openSplashModal() {
    if (!splashModal) return;
    playPop(720);
    splashModal.classList.add('is-open');
    splashModal.setAttribute('aria-hidden', 'false');
    modalLoader.run();
    closeModalBtn?.focus();
  }

  function closeSplashModal() {
    if (!splashModal) return;
    playPop(500);
    splashModal.classList.remove('is-open');
    splashModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('openSplashHero')?.addEventListener('click', openSplashModal);
  document.getElementById('openSplashModal')?.addEventListener('click', openSplashModal);
  closeModalBtn?.addEventListener('click', closeSplashModal);
  splashModal?.addEventListener('click', (e) => {
    if (e.target === splashModal) closeSplashModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && splashModal?.classList.contains('is-open')) {
      closeSplashModal();
    }
  });

  // Tactile click sound on links/buttons
  document.querySelectorAll('.btn').forEach((btn) => {
    if (btn.id === 'openSplashHero' || btn.id === 'openSplashModal' || btn.id === 'replayInlineSplash' || btn.id === 'closeSplashModal') return;
    btn.addEventListener('click', () => playPop(600));
  });

  // Subtle GPU mouse parallax on Hero greenhouse art
  const heroStage = document.getElementById('heroStage');
  const heroArt = document.getElementById('heroArt');
  const heroSticker = document.getElementById('heroSticker');
  if (heroStage && heroArt && heroSticker && !prefersReducedMotion) {
    heroStage.addEventListener('pointermove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroArt.style.setProperty('--px', `${(-nx * 10).toFixed(1)}px`);
      heroArt.style.setProperty('--py', `${(-ny * 8).toFixed(1)}px`);
      heroSticker.style.setProperty('--sx', `${(nx * 14).toFixed(1)}px`);
      heroSticker.style.setProperty('--sy', `${(ny * 10).toFixed(1)}px`);
    });
    heroStage.addEventListener('pointerleave', () => {
      heroArt.style.setProperty('--px', '0px');
      heroArt.style.setProperty('--py', '0px');
      heroSticker.style.setProperty('--sx', '0px');
      heroSticker.style.setProperty('--sy', '0px');
    });
  }

  // Progressive scroll reveal + auto-run inline splash once when visible
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-ready');
    let splashPlayed = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          if (entry.target.closest('#splash') && !splashPlayed) {
            splashPlayed = true;
            inlineLoader.run();
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  // Detect saved or browser language
  let initialLang = 'ru';
  try {
    const saved = localStorage.getItem('kg_site_lang');
    if (saved === 'ru' || saved === 'en') {
      initialLang = saved;
    } else if (navigator.language && !navigator.language.toLowerCase().startsWith('ru')) {
      initialLang = 'en';
    }
  } catch {
    // Keep default 'ru'
  }
  applyLang(initialLang);
})();
