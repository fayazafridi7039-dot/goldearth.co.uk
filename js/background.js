// background.js - clone decorative SVG template and position instances; add lightweight parallax
(function(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bg = document.getElementById('siteBackground');
  const template = document.getElementById('decoTemplate');
  if(!bg || !template) return;
  // create three decorative clones
  for(let i=1;i<=3;i++){
    const clone = template.cloneNode(true);
    clone.style.display='block';
    clone.removeAttribute('id');
    clone.classList.add('bg-deco','deco-'+i);
    bg.appendChild(clone);
  }
  const items = document.querySelectorAll('.bg-deco');
  function onScroll(){
    const y = window.scrollY;
    items.forEach((el,i)=>{
      const depth = (i+1)*0.02; // subtle
      el.style.transform = `translateY(${-y*depth}px)`;
    });
  }
  window.addEventListener('scroll', ()=>requestAnimationFrame(onScroll), {passive:true});
})();