(function () {
  "use strict";

  /* ============================================================
     LANGUAGE
     ============================================================ */
  const langToggle = document.getElementById('lang-toggle');
  let currentLang = localStorage.getItem('lm-lang') || 'pt';

  function applyTranslations(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(lang, key);
      if (value !== undefined) el.textContent = value;
    });
    if (langToggle) {
      langToggle.textContent = lang === 'pt' ? 'PT | EN' : 'EN | PT';
    }
    restartTypewriter(lang);
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'pt' ? 'en' : 'pt';
      localStorage.setItem('lm-lang', currentLang);
      applyTranslations(currentLang);
      beep(660, 0.05);
    });
  }

  /* ============================================================
     TYPEWRITER
     ============================================================ */
  const typewriterEl = document.getElementById('typewriter');
  let twTimeoutId = null;
  let twToken = 0;

  function restartTypewriter(lang) {
    if (!typewriterEl) return;
    twToken += 1;
    const myToken = twToken;
    if (twTimeoutId) clearTimeout(twTimeoutId);
    const phrases = (TRANSLATIONS[lang] && TRANSLATIONS[lang].typewriter) || [];
    if (!phrases.length) return;

    let phraseIndex = 0;

    function typeLoop() {
      if (myToken !== twToken) return;
      const phrase = phrases[phraseIndex % phrases.length];
      let charIndex = 0;

      function typeChar() {
        if (myToken !== twToken) return;
        typewriterEl.textContent = phrase.slice(0, charIndex);
        charIndex += 1;
        if (charIndex <= phrase.length) {
          twTimeoutId = setTimeout(typeChar, 55);
        } else {
          twTimeoutId = setTimeout(eraseChar, 1600);
        }
      }

      function eraseChar() {
        if (myToken !== twToken) return;
        const text = typewriterEl.textContent;
        if (text.length > 0) {
          typewriterEl.textContent = text.slice(0, -1);
          twTimeoutId = setTimeout(eraseChar, 25);
        } else {
          phraseIndex += 1;
          twTimeoutId = setTimeout(typeLoop, 300);
        }
      }

      typeChar();
    }

    typeLoop();
  }

  /* ============================================================
     BOOT SCREEN
     ============================================================ */
  const bootScreen = document.getElementById('boot-screen');
  const bootBarFill = document.getElementById('boot-bar-fill');
  const bootPress = document.getElementById('boot-press');
  let bootReady = false;
  let bootHidden = false;

  function hideBoot() {
    if (bootHidden || !bootScreen) return;
    bootHidden = true;
    bootScreen.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (bootScreen) {
    document.body.style.overflow = 'hidden';
    if (bootPress) bootPress.style.visibility = 'hidden';

    let progress = 0;
    const fillInterval = setInterval(() => {
      progress += Math.random() * 18 + 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(fillInterval);
        bootReady = true;
        if (bootPress) bootPress.style.visibility = 'visible';
      }
      if (bootBarFill) bootBarFill.style.width = progress + '%';
    }, 140);

    bootScreen.addEventListener('click', () => { if (bootReady) hideBoot(); });
    window.addEventListener('keydown', () => { if (bootReady) hideBoot(); }, { once: false });

    setTimeout(hideBoot, 6500);
  } else {
    document.body.style.overflow = '';
  }

  /* ============================================================
     NAV: burger + smooth close + active link
     ============================================================ */
  const navLinks = document.getElementById('nav-links');
  const navBurger = document.getElementById('nav-burger');

  if (navBurger && navLinks) {
    navBurger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ============================================================
     SCROLL REVEAL
     ============================================================ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ============================================================
     SOUND (Web Audio beeps)
     ============================================================ */
  const soundToggle = document.getElementById('sound-toggle');
  let muted = localStorage.getItem('lm-muted') === '1';
  let audioCtx = null;

  function updateSoundIcon() {
    if (soundToggle) soundToggle.textContent = muted ? '🔇' : '🔊';
  }
  updateSoundIcon();

  function beep(freq, duration) {
    if (muted) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) { /* audio unsupported, ignore */ }
  }

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      muted = !muted;
      localStorage.setItem('lm-muted', muted ? '1' : '0');
      updateSoundIcon();
      beep(880, 0.05);
    });
  }

  document.querySelectorAll('.pixel-btn, .nav-links a').forEach((el) => {
    el.addEventListener('click', () => beep(520, 0.05));
  });

  /* ============================================================
     STARFIELD
     ============================================================ */
  const canvas = document.getElementById('starfield');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let stars = [];
    let w, h;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.floor((w * h) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() < 0.85 ? 2 : 3,
        speed: Math.random() * 0.4 + 0.05,
        phase: Math.random() * Math.PI * 2
      }));
    }

    let t0 = 0;
    function draw(time) {
      t0 = time || 0;
      ctx.clearRect(0, 0, w, h);
      stars.forEach((s) => {
        const twinkle = 0.5 + 0.5 * Math.sin(t0 / 600 + s.phase);
        ctx.globalAlpha = 0.25 + twinkle * 0.6;
        ctx.fillStyle = twinkle > 0.7 ? '#e879f9' : '#a578f7';
        ctx.fillRect(Math.floor(s.x), Math.floor(s.y), s.size, s.size);
        s.y += s.speed;
        if (s.y > h) s.y = 0;
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(draw);
  }

  /* ============================================================
     FOOTER YEAR
     ============================================================ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============================================================
     INIT
     ============================================================ */
  applyTranslations(currentLang);
})();
