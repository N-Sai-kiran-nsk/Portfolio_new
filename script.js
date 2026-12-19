/**
 * Portfolio interactions
 * - Header scroll state
 * - Mobile nav
 * - Scroll reveal
 * - Active nav link on scroll
 * - Footer year
 */
(function () {
  document.documentElement.classList.remove('no-js');
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav__link[href^="#"]'));

  // Header scroll
  function handleHeader() {
    if (!header) return;
    if (window.scrollY > 20) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', handleHeader, { passive: true });
  handleHeader();

  // Mobile nav
  function openMenu() {
    menu.classList.add('open');
    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('menu-open');
  }
  function closeMenu() {
    menu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('menu-open');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      if (menu.classList.contains('open')) closeMenu();
      else openMenu();
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () { closeMenu(); });
    });

    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('open')) return;
      if (menu.contains(e.target) || toggle.contains(e.target)) return;
      closeMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  // Reveal on scroll
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // stagger items inside common containers
  function stagger(containerSelector, itemSelector, step) {
    document.querySelectorAll(containerSelector).forEach(function (container) {
      const items = Array.from(container.querySelectorAll(itemSelector));
      items.forEach(function (item, i) {
        if (!item.style.getPropertyValue('--delay')) {
          item.style.setProperty('--delay', Math.min(i * step, 400) + 'ms');
        }
      });
    });
  }
  stagger('.hero__copy', '.reveal', 120);
  stagger('.service-cards', '.service-card', 100);
  stagger('.projects-grid', '.project-card', 100);
  stagger('.timeline', '.timeline__item', 120);
  stagger('.achievements', '.achievement', 80);

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('visible'); });
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el) { io.observe(el); });
  }

  // Active nav link on scroll
  const sections = Array.from(document.querySelectorAll('section[id]'));
  function updateActiveLink() {
    const offset = 140;
    let currentId = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.id;
      }
    });
    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      const isActive = href === '#' + currentId;
      link.classList.toggle('active', isActive);
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // Footer year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Subtle parallax for hero glow on pointer move (desktop only)
  const hero = document.querySelector('.hero');
  const glowA = document.querySelector('.hero__glow--a');
  const glowB = document.querySelector('.hero__glow--b');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hero && glowA && glowB && canHover && !prefersReduced) {
    hero.addEventListener('pointermove', function (e) {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      glowA.style.transform = 'translate(' + (x * 20) + 'px,' + (y * 20) + 'px)';
      glowB.style.transform = 'translate(' + (x * -15) + 'px,' + (y * -15) + 'px)';
    });
  }
})();

