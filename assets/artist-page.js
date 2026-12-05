/* V8.10 · Qianny artist archive interactions. No dependencies. */
(() => {
  'use strict';
  const app = document.getElementById('app');
  if (!app) return;
  let mountedRoot = null;
  let cleanupCurrent = () => {};
  const reducedMotion = () => document.documentElement.dataset.spMotion === 'off' || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function mountArtistPage() {
    const root = app.querySelector('.q-editorial-page');
    if (root === mountedRoot) return;
    cleanupCurrent();
    mountedRoot = root;
    if (!root) return;

    // Enable reveal transitions only after the interaction layer is mounted.
    // Without JavaScript, the complete page remains visible and readable.
    root.classList.add('q-enhanced');

    const observers = [];
    const cleanups = [];
    const revealItems = Array.from(root.querySelectorAll('[data-q-reveal]'));
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      revealItems.forEach(el => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
      observers.push(revealObserver);
      revealItems.forEach(el => revealObserver.observe(el));
    }

    root.querySelectorAll('[data-q-scroll]').forEach(button => {
      const handler = () => {
        const target = root.querySelector('#' + button.dataset.qScroll);
        if (target) target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
      };
      button.addEventListener('click', handler);
      cleanups.push(() => button.removeEventListener('click', handler));
    });

    const navLinks = Array.from(root.querySelectorAll('.q-ed-index button[data-q-scroll]'));
    const navTargets = navLinks.map(link => root.querySelector('#' + link.dataset.qScroll)).filter(Boolean);
    if ('IntersectionObserver' in window && navTargets.length) {
      const navObserver = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        navLinks.forEach(link => {
          const active = link.dataset.qScroll === visible.target.id;
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, 0.1, 0.25, 0.5] });
      observers.push(navObserver);
      navTargets.forEach(target => navObserver.observe(target));
    }

    const progress = root.querySelector('.q-ed-progress span');
    let progressQueued = false;
    const updateProgress = () => {
      if (!progress || progressQueued) return;
      progressQueued = true;
      window.requestAnimationFrame(() => {
        progressQueued = false;
        const pageTop = root.getBoundingClientRect().top + window.scrollY;
        const travel = Math.max(1, root.offsetHeight - window.innerHeight);
        const value = Math.min(1, Math.max(0, (window.scrollY - pageTop) / travel));
        progress.style.width = (value * 100).toFixed(2) + '%';
      });
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', updateProgress));
    cleanups.push(() => window.removeEventListener('resize', updateProgress));
    updateProgress();

    const hero = root.querySelector('.q-ed-hero');
    const photoSheet = root.querySelector('.q-ed-photo-sheet');
    if (hero && photoSheet && !reducedMotion()) {
      const pointerMove = event => {
        if (event.pointerType !== 'mouse' || reducedMotion()) { pointerLeave(); return; }
        const rect = hero.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        photoSheet.style.setProperty('--q-photo-x', (nx * 4).toFixed(2) + 'px');
        photoSheet.style.setProperty('--q-photo-y', (ny * 4).toFixed(2) + 'px');
      };
      const pointerLeave = () => {
        photoSheet.style.setProperty('--q-photo-x', '0px');
        photoSheet.style.setProperty('--q-photo-y', '0px');
      };
      hero.addEventListener('pointermove', pointerMove, { passive: true });
      hero.addEventListener('pointerleave', pointerLeave, { passive: true });
      cleanups.push(() => hero.removeEventListener('pointermove', pointerMove));
      cleanups.push(() => hero.removeEventListener('pointerleave', pointerLeave));
    }

    cleanupCurrent = () => {
      observers.forEach(observer => observer.disconnect());
      cleanups.forEach(cleanup => cleanup());
      if (mountedRoot === root) mountedRoot = null;
    };
  }

  const observer = new MutationObserver(() => mountArtistPage());
  observer.observe(app, { childList: true, subtree: true });
  window.addEventListener('hashchange', () => window.setTimeout(mountArtistPage, 0));
  mountArtistPage();
})();
