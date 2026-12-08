(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wave = document.querySelector('.hero-waveform');
  if (wave) {
    const count = window.innerWidth < 620 ? 76 : 116;
    for (let i = 0; i < count; i++) {
      const bar = document.createElement('i');
      const envelope = Math.sin((i / (count - 1)) * Math.PI);
      const rhythm = .35 + Math.abs(Math.sin(i * 1.71)) * .65;
      bar.style.setProperty('--bar', `${Math.max(8, 18 + envelope * rhythm * 104)}px`);
      bar.style.setProperty('--speed', `${1.1 + (i % 8) * .16}s`);
      bar.style.setProperty('--delay', `${(i % 13) * -.11}s`);
      wave.appendChild(bar);
    }
  }

  const revealTargets = document.querySelectorAll(
    '.intro-content, .section-heading, .project-card, .hobby-card, .timeline-item, .skill-group, .contact-main, .contact-links'
  );
  revealTargets.forEach((element) => element.classList.add('js-reveal'));

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  const progress = document.querySelector('.scroll-progress span');
  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, amount)}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.site-header nav a')];
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
