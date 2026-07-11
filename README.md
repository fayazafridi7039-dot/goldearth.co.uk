# Gold Earth — Hero & Background feature

This branch contains a production-ready hero and animated background implementation for the Gold Earth site.

What I added
- index.html: a demo page that includes the cinematic hero, site background, and example product cards.
- css/hero.css: styles for the hero, products, and decorative background.
- js/hero.js: scroll-driven cinematic zoom for the hero image.
- js/background.js: clones a decorative SVG and provides a subtle parallax/animation.
- js/reveal.js: IntersectionObserver to reveal product cards on scroll.

Required assets (you must add these to the repo under `/assets/`):
- assets/hero-flowers.jpg  (the original full-resolution flower image you provided)
- assets/product_2k.png     (transparent isolated product PNG)
- assets/product_2k_2.png   (second product PNG)

Image export and product isolation
- I recommend producing high-resolution transparent product PNGs using RemBG / Photoshop.
- Example RemBG / ImageMagick commands are in the original chat; refer to them.

How to use
- Merge this branch into your desired branch or use it as a starting point.
- Add the required assets to `/assets/` and test locally.

Accessibility & performance notes
- All animations respect `prefers-reduced-motion`.
- Use optimized formats (WebP) and provide LQIP placeholders for faster paint.

If you want, I can now add the actual image assets if you upload them here, or I can open a PR from this branch to your default branch — tell me which you'd like.