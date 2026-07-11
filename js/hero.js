// hero.js - cinematic slow zoom on scroll
(function () {
  const img = document.getElementById('heroImage');
  if(!img) return;
  const MAX_SCALE = 1.12;
  let ticking = false;
  function onScroll(){
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const sc = Math.max(0, window.scrollY);
        const END_SCROLL = window.innerHeight * 0.9;
        const progress = Math.min(1, sc / END_SCROLL);
        const scale = 1 + (MAX_SCALE - 1) * easeOutCubic(progress);
        const translateY = Math.min(40, progress * 40);
        img.style.transform = `translateY(-${translateY}px) scale(${scale})`;
        ticking = false;
      });
      ticking = true;
    }
  }
  function easeOutCubic(t){ return 1 - Math.pow(1 - t, 3); }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll, {passive:true});
})();