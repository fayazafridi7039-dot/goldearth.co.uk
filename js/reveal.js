// reveal.js - IntersectionObserver to reveal product cards
document.addEventListener('DOMContentLoaded', function(){
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('is-visible');
    });
  },{threshold:0.18});
  document.querySelectorAll('.product-card').forEach(n=>observer.observe(n));
});