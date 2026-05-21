/**
 * Marveen Yoga Studio — Navigation verticale par slides
 */

(function () {
  'use strict';

  const SLIDE_ORDER = ['studio', 'classes', 'retreats', 'contact'];
  const ANIM_DURATION = 900;

  let currentIndex = 0;
  let isAnimating = false;

  const panels = SLIDE_ORDER.map((id) =>
    document.querySelector(`.slide-panel[data-slide="${id}"]`)
  );
  const navLinks = document.querySelectorAll('[data-slide]');
  const menuLinks = document.querySelectorAll('.nav__links a[data-slide]');

  function getIndex(slideId) {
    return SLIDE_ORDER.indexOf(slideId);
  }

  function setActiveNav(slideId) {
    menuLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.slide === slideId);
    });
  }

  function revealInPanel(panel) {
    panel.querySelectorAll('.reveal').forEach((el, i) => {
      el.classList.remove('is-visible');
      requestAnimationFrame(() => {
        setTimeout(() => el.classList.add('is-visible'), 120 + i * 100);
      });
    });
  }

  function goToSlide(slideId) {
    const nextIndex = getIndex(slideId);
    if (nextIndex === -1 || nextIndex === currentIndex || isAnimating) return;

    isAnimating = true;
    const direction = nextIndex > currentIndex ? 'down' : 'up';
    const currentPanel = panels[currentIndex];
    const nextPanel = panels[nextIndex];

    nextPanel.classList.add(
      direction === 'down' ? 'is-enter-from-below' : 'is-enter-from-above'
    );
    nextPanel.classList.add('is-active');

    currentPanel.classList.remove('is-active');
    currentPanel.classList.add(
      direction === 'down' ? 'is-exit-up' : 'is-exit-down'
    );

    setActiveNav(slideId);
    revealInPanel(nextPanel);

    setTimeout(() => {
      currentPanel.classList.remove('is-exit-up', 'is-exit-down');
      nextPanel.classList.remove('is-enter-from-below', 'is-enter-from-above');
      currentIndex = nextIndex;
      isAnimating = false;
    }, ANIM_DURATION);
  }

  // Clics navigation
  navLinks.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(el.dataset.slide);
    });
  });

  // Lecture vidéo d'arrière-plan
  const bgVideo = document.querySelector('.container__video');
  if (bgVideo) {
    bgVideo.play().catch(() => {
      document.addEventListener(
        'click',
        () => bgVideo.play(),
        { once: true }
      );
    });
  }

  // Hero reveals au chargement
  window.addEventListener('DOMContentLoaded', () => {
    const heroReveals = document.querySelectorAll('.slide-panel--hero .reveal');
    heroReveals.forEach((el, i) => {
      setTimeout(() => el.classList.add('is-visible'), 200 + i * 180);
    });
    setActiveNav('studio');
  });

  // Formulaire contact
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.cta-organic span');
      const original = btn.textContent;
      btn.textContent = 'Merci ✦';
      form.querySelectorAll('input').forEach((input) => {
        input.value = '';
        input.disabled = true;
      });
      setTimeout(() => {
        btn.textContent = original;
        form.querySelectorAll('input').forEach((input) => (input.disabled = false));
      }, 3000);
    });
  }

  // Hover organique sur CTA (desktop)
  if (window.matchMedia('(min-width: 900px) and (hover: hover)').matches) {
    document.querySelectorAll('.cta-organic').forEach((cta) => {
      cta.addEventListener('mousemove', (e) => {
        const rect = cta.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.08;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.08;
        cta.style.transform = `translate(${x}px, ${y}px) scale(1.04)`;
      });
      cta.addEventListener('mouseleave', () => {
        cta.style.transform = '';
      });
    });
  }
})();
