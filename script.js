(() => {
  'use strict';

  /* Mobile navigation */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');

  function closeNav() {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Menüyü aç');
    nav.classList.remove('is-open');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Menüyü aç' : 'Menüyü kapat');
      nav.classList.toggle('is-open', !open);
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) closeNav();
    });
  }

  /* Breathing line: scroll-linked + gentle idle rhythm */
  const heroArt = document.querySelector('.hero-art svg');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (heroArt && !reduceMotion.matches) {
    let ticking = false;

    function updateBreath(now) {
      const hero = document.getElementById('top');
      const scrollRange = Math.max(1, (hero ? hero.offsetHeight : 600) + window.innerHeight * 0.25);
      const progress = Math.min(1, Math.max(0.08, window.scrollY / scrollRange));
      const rhythm = 0.93 + 0.07 * Math.sin(now / 2100);
      heroArt.style.setProperty('--breath', (progress * rhythm).toFixed(3));
      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateBreath);
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    setInterval(requestUpdate, 120);
    requestUpdate();
  }

  /* Lesson CTA prefill */
  const lessonSelect = document.getElementById('req-lesson');
  document.querySelectorAll('[data-lesson]').forEach((link) => {
    link.addEventListener('click', () => {
      if (lessonSelect) lessonSelect.value = link.getAttribute('data-lesson');
    });
  });

  /* DM message builder */
  const form = document.getElementById('request-form');
  const result = document.getElementById('request-result');
  const output = document.getElementById('request-output');
  const copyBtn = document.getElementById('copy-message');
  const copyStatus = document.getElementById('copy-status');
  const nameInput = document.getElementById('req-name');
  const nameError = document.getElementById('req-name-error');

  function buildMessage() {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const lesson = String(data.get('lesson') || '').trim();
    const level = String(data.get('level') || '').trim();
    const note = String(data.get('note') || '').trim();

    const lines = [
      `Merhaba Pervin Hanım, ben ${name}.`,
      `${lesson} dersleri hakkında bilgi almak istiyorum.`,
      `Deneyimim: ${level.toLowerCase()}.`
    ];
    if (note) lines.push(`Notum: ${note}`);
    lines.push('Uygun saatler ve program için konuşabilir miyiz?');
    return lines.join('\n');
  }

  if (form && result && output) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = nameInput.value.trim();

      if (!name) {
        nameInput.setAttribute('aria-invalid', 'true');
        if (nameError) nameError.hidden = false;
        nameInput.focus();
        return;
      }

      nameInput.removeAttribute('aria-invalid');
      if (nameError) nameError.hidden = true;

      output.textContent = buildMessage();
      result.hidden = false;
      if (copyStatus) copyStatus.textContent = '';
      result.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
    });

    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim()) {
        nameInput.removeAttribute('aria-invalid');
        if (nameError) nameError.hidden = true;
      }
    });
  }

  if (copyBtn && output && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const text = output.textContent;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand('copy');
          area.remove();
          if (!ok) throw new Error('Kopyalama başarısız');
        }
        copyStatus.textContent = 'Mesaj kopyalandı.';
      } catch {
        copyStatus.textContent = 'Kopyalama yapılamadı; mesajı seçip elle kopyalayabilirsin.';
      }
    });
  }
})();
