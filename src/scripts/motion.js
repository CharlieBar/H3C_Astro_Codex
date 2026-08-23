if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('[data-hero-copy] > *', { opacity: 0, y: 22, duration: .8, stagger: .08, ease: 'power3.out' });
    document.querySelectorAll('[data-reveal]').forEach((element) => {
      gsap.from(element, { opacity: 0, y: 34, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } });
    });
  });
}
