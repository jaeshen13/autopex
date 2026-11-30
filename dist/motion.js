(() => {
  if (!window.gsap || !window.matchMedia) return;
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let observer;
  let timeline;
  const targets = [...document.querySelectorAll('.section-head, .story-copy, .story-grid > div:last-child, .red-boost-grid > div, .guide-grid > div, .contact-inner')];
  function stop() {
    if (observer) observer.disconnect();
    if (timeline) timeline.kill();
    gsap.killTweensOf([...targets, '.hero-copy > *', '.hero-product img', '.product-card']);
    gsap.set([...targets, '.hero-copy > *', '.hero-product img', '.product-card'], { clearProps: 'transform,opacity' });
  }
  function start() {
    stop();
    if (!motion.matches) return;
    timeline = gsap.timeline({ defaults: { ease: 'power2.out' } });
    timeline.from('.hero-copy > *', { y: 15, opacity: 0.8, duration: 0.55, stagger: 0.07, clearProps: 'transform,opacity' })
      .from('.hero-product img', { y: 18, opacity: 0.85, duration: 0.7, clearProps: 'transform,opacity' }, 0.1);
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          gsap.from(entry.target, { y: 12, opacity: 0.86, duration: 0.4, ease: 'power1.out', clearProps: 'transform,opacity' });
        });
      }, { threshold: 0.12 });
      targets.forEach(target => observer.observe(target));
    }
  }
  document.querySelectorAll('.filter-btn, #clear-grade').forEach(button => button.addEventListener('click', () => {
    if (!motion.matches) return;
    const visible = [...document.querySelectorAll('.product-card:not([hidden])')].slice(0, 6);
    gsap.fromTo(visible, { y: 8, opacity: 0.88 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.025, ease: 'power1.out', overwrite: true, clearProps: 'transform,opacity' });
  }));
  if (motion.addEventListener) motion.addEventListener('change', start);
  start();
})();
