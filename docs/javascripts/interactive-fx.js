/**
 * ADVANCED ANALYSIS — Interactive Creative FX
 * ClickSpark bursts, subtle Magnet attraction, and safe hover-only DecryptedText.
 * Never alters original text at rest and never stalls in scrambled glyphs.
 */

(function() {
  'use strict';

  // =========================================================================
  // 1. CLICK SPARK — Radial particle spark bursts on click
  // =========================================================================
  function initClickSpark() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.__aaClickSparkInit) return;
    window.__aaClickSparkInit = true;

    let canvas = document.getElementById('click-spark-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'click-spark-canvas';
      canvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:999999;';
      document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    let sparks = [];
    let isRunning = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    }
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#02d2e3', '#5df0a8', '#f3f5f7', '#67e8f9', '#f0c45c'];

    class Spark {
      constructor(x, y) {
        this.x = x * dpr;
        this.y = y * dpr;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = (Math.random() * 3.2 + 1.8) * dpr;
        this.radius = Math.random() * 2.0 + 1.1;
        this.length = (Math.random() * 11 + 5) * dpr;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = 1.0;
        this.decay = Math.random() * 0.04 + 0.03;
      }

      update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.speed *= 0.93;
        this.alpha -= this.decay;
        return this.alpha > 0;
      }

      draw(c) {
        c.save();
        c.globalAlpha = Math.max(0, this.alpha);
        c.strokeStyle = this.color;
        c.lineWidth = this.radius * dpr;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(this.x, this.y);
        c.lineTo(
          this.x - Math.cos(this.angle) * this.length * this.alpha,
          this.y - Math.sin(this.angle) * this.length * this.alpha
        );
        c.stroke();
        c.restore();
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparks = sparks.filter(s => {
        const alive = s.update();
        if (alive) s.draw(ctx);
        return alive;
      });

      if (sparks.length > 0) {
        requestAnimationFrame(animate);
      } else {
        isRunning = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    window.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'range') return;
      for (let i = 0; i < 8; i++) {
        sparks.push(new Spark(e.clientX, e.clientY));
      }
      if (!isRunning) {
        isRunning = true;
        requestAnimationFrame(animate);
      }
    }, { passive: true });
  }

  // =========================================================================
  // 2. MAGNET BUTTONS — Subtle cursor attraction on primary CTAs & dock items
  // =========================================================================
  function initMagnetButtons() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const selector = '.magnet-btn, .social-dock-item, .ohg-btn-primary';
    const elements = document.querySelectorAll(selector);

    elements.forEach(el => {
      if (el.dataset.magnetInit === 'true') return;
      el.dataset.magnetInit = 'true';
      const strength = 0.18;

      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = (e.clientX - centerX) * strength;
        const dy = (e.clientY - centerY) * strength;

        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        el.style.transition = 'transform 0.12s cubic-bezier(0.2, 0, 0.3, 1)';
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
        el.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
      });
    });
  }

  // =========================================================================
  // 3. DECRYPTED TEXT — Deterministic hover reveal (never locks gibberish!)
  // =========================================================================
  function initDecryptedText() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const selector = '[data-decrypt], .decrypt-text';
    const elements = document.querySelectorAll(selector);
    const glyphs = '01αβγδεθλπΣΩ✦∆∇≈≡ABCDEFGHJKLMNPQRSTUVWXYZ';
    const activeRafs = new WeakMap();

    elements.forEach(el => {
      // Snapshot true readable text immediately before anything mutates it
      if (!el.dataset.originalText) {
        el.dataset.originalText = el.textContent.trim();
      }
      if (el.dataset.decryptBound === 'true') return;
      el.dataset.decryptBound = 'true';

      function playDecode() {
        const original = el.dataset.originalText;
        if (!original) return;

        const prevId = activeRafs.get(el);
        if (prevId) cancelAnimationFrame(prevId);

        const start = performance.now();
        const duration = Math.min(420, Math.max(220, original.length * 14));

        function frame(now) {
          const progress = Math.min(1, (now - start) / duration);
          const lockedCount = Math.floor(progress * original.length);

          if (progress >= 1) {
            el.textContent = original;
            activeRafs.delete(el);
            return;
          }

          let out = '';
          for (let i = 0; i < original.length; i++) {
            const ch = original[i];
            if (i < lockedCount || ch === ' ' || ch === '•' || ch === '·' || ch === '✦') {
              out += ch;
            } else {
              out += glyphs[Math.floor(Math.random() * glyphs.length)];
            }
          }
          el.textContent = out;
          activeRafs.set(el, requestAnimationFrame(frame));
        }

        activeRafs.set(el, requestAnimationFrame(frame));
      }

      el.addEventListener('mouseenter', playDecode);
    });
  }

  function init() {
    initClickSpark();
    initMagnetButtons();
    initDecryptedText();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
