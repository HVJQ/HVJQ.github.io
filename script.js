/* ============================================
   LUMEN · 交互脚本
   - 滚动揭示动画
   - 导航栏背景变化
   - 鼠标视差
   - 平滑滚动锚点
   ============================================ */

(function () {
  'use strict';

  // ----------------------------------------
  // 1. 滚动揭示动画（IntersectionObserver）
  // ----------------------------------------
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // 错开延迟，形成波浪感
          const delay = (entry.target.dataset.delay || 0) * 100;
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -80px 0px',
    }
  );

  revealEls.forEach((el, i) => {
    // 给同组元素自动加错开延迟（每组前 6 个错开）
    if (i < 6) el.dataset.delay = i;
    revealObserver.observe(el);
  });

  // ----------------------------------------
  // 2. 导航栏滚动效果
  // ----------------------------------------
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  const handleScroll = () => {
    const y = window.scrollY;
    if (y > 30) {
      nav.style.background = 'rgba(5, 5, 7, 0.85)';
    } else {
      nav.style.background = 'rgba(10, 10, 15, 0.6)';
    }
    lastScroll = y;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ----------------------------------------
  // 3. Hero 区域鼠标视差（光晕跟随）
  // ----------------------------------------
  const orbs = document.querySelectorAll('.orb');
  const hero = document.querySelector('.hero');

  if (hero && orbs.length && window.matchMedia('(hover: hover)').matches) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 12;
        orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    });

    hero.addEventListener('mouseleave', () => {
      orbs.forEach((orb) => {
        orb.style.transform = '';
      });
    });
  }

  // ----------------------------------------
  // 4. 作品卡片 3D 倾斜效果
  // ----------------------------------------
  const cards = document.querySelectorAll('.work-card');

  if (window.matchMedia('(hover: hover)').matches) {
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        card.style.transform = `
          translateY(-8px)
          rotateY(${x * 8}deg)
          rotateX(${-y * 8}deg)
        `;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ----------------------------------------
  // 5. 平滑锚点滚动（兼容老浏览器）
  // ----------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const offset = 64; // 导航栏高度
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top,
        behavior: 'smooth',
      });
    });
  });

  // ----------------------------------------
  // 6. 时间线进度条（滚动驱动）
  // ----------------------------------------
  const timeline = document.querySelector('.timeline');
  if (timeline) {
    const updateTimeline = () => {
      const rect = timeline.getBoundingClientRect();
      const progress = Math.min(
        Math.max((window.innerHeight / 2 - rect.top) / rect.height, 0),
        1
      );
      const before = window.getComputedStyle(timeline, '::before');
      // 直接通过 CSS 变量驱动
      timeline.style.setProperty('--progress', `${progress * 100}%`);
    };
    window.addEventListener('scroll', updateTimeline, { passive: true });
    updateTimeline();
  }

  // ----------------------------------------
  // 7. Console Easter Egg
  // ----------------------------------------
  console.log(
    '%c LUMEN · 3D Digital Artist ',
    'background: linear-gradient(135deg,#4f9bff,#b66dff,#ff7a45); color: #000; padding: 8px 16px; font-weight: 700; border-radius: 4px;'
  );
  console.log('想一起创造点什么？hello@lumen.art');
})();