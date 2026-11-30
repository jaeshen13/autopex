(() => {
  if (!window.gsap || !window.matchMedia) return;
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const sections = [...document.querySelectorAll('.section-head, .story-grid > div, .red-boost-grid > div, .guide-grid > div, .contact-inner')];
  const cards = [...document.querySelectorAll('.product-card')];
  const hero = document.querySelector('.hero-product img');
  const decorative = [...document.querySelectorAll('.trust-item, .feature, .red-boost-facts dl div')];
  let observer, heroTimeline, floatTween;

  function stop() {
    if (observer) observer.disconnect();
    if (heroTimeline) heroTimeline.kill();
    if (floatTween) floatTween.kill();
    const all = [...sections, ...cards, ...decorative, '.hero-copy > *', hero, '.product-visual img', '.btn'];
    gsap.killTweensOf(all);
    gsap.set(all, { clearProps: 'transform,opacity' });
  }
  function start() {
    stop();
    if (!motion.matches) return;
    heroTimeline = gsap.timeline({ defaults: { ease: 'power2.out' } });
    heroTimeline.from('.hero-copy > *', { y: 25, opacity: 0.75, duration: 0.7, stagger: 0.1, clearProps: 'transform,opacity' })
      .from(hero, { y: 32, rotation: 2, opacity: 0.8, duration: 0.85, clearProps: 'transform,opacity' }, 0.12)
      .from('.trust-item', { y: 12, opacity: 0.8, duration: 0.45, stagger: 0.1, clearProps: 'transform,opacity' }, 0.45);
    if (hero) floatTween = gsap.to(hero, { y: -8, duration: 2.8, ease: 'sine.inOut', repeat: -1, yoyo: true, delay: 1, paused: document.hidden });
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting || entry.target.hidden) return;
        observer.unobserve(entry.target);
        const isCard = entry.target.classList.contains('product-card');
        gsap.from(entry.target, { y: isCard ? 22 : 18, opacity: 0.78, duration: isCard ? 0.5 : 0.6, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform,opacity' });
      }), { threshold: 0.12 });
      [...sections, ...cards, ...decorative].forEach(target => observer.observe(target));
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!floatTween) return;
    if (document.hidden) floatTween.pause(); else if (motion.matches) floatTween.resume();
  });
  document.querySelectorAll('.filter-btn, #clear-grade').forEach(button => button.addEventListener('click', () => {
    if (!motion.matches) return;
    const visible = cards.filter(card => !card.hidden).slice(0, 6);
    gsap.fromTo(visible, { y: 14, opacity: 0.8 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: 'power2.out', overwrite: true, clearProps: 'transform,opacity' });
  }));
  cards.forEach(card => {
    const img = card.querySelector('.product-visual img');
    if (!img) return;
    card.addEventListener('pointerenter', () => { if (motion.matches && finePointer.matches) gsap.to(img, { scale: 1.06, y: -5, duration: 0.32, ease: 'power2.out', overwrite: true }); });
    card.addEventListener('pointerleave', () => { if (motion.matches && finePointer.matches) gsap.to(img, { scale: 1, y: 0, duration: 0.3, ease: 'power2.out', overwrite: true, clearProps: 'transform' }); });
  });
  if (motion.addEventListener) motion.addEventListener('change', start);
  start();
})();
