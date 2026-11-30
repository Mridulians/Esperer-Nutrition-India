import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function useSiteMotion(root) {
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const context = gsap.context(() => {
      const q = gsap.utils.selector(element);
      gsap.to(q('.en-page-progress'), { scaleX: 1, ease: 'none', scrollTrigger: { trigger: element, start: 'top top', end: 'bottom bottom', scrub: .2 } });
      gsap.from(q('.page-hero-inner'), { y: 35, opacity: 0, duration: 1, clearProps: 'all' });
      if (q('.en-hero').length) {
        const match = gsap.matchMedia();
        match.add({ wide: '(min-width: 701px)', narrow: '(max-width: 700px)' }, () => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: q('.en-hero'), start: 'top top', end: 'bottom bottom', scrub: .85 } });
          tl.to(q('.en-hero-copy'), { y: -90, opacity: 0, duration: .3 }, 0)
            .to(q('.en-hero-bottom'), { y: -40, opacity: 0, duration: .2 }, 0)
            .to(q('.en-hero-image-motion'), { top: '0%', left: '0%', width: '100%', height: '100%', borderRadius: '0px', duration: .66, ease: 'power2.inOut' }, 0)
            .to(q('.en-particles'), { opacity: 0, scale: 1.5, duration: .55 }, 0)
            .to(q('.en-hero-shade'), { opacity: 1, duration: .5 }, .23)
            .fromTo(q('.en-hero-final'), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .35 }, .44)
            .to(q('.en-hero-final'), { opacity: 0, y: -25, duration: .15 }, .9);
        });
      }
      if (q('.research-scene').length) {
        gsap.timeline({ scrollTrigger: { trigger: q('.research-scene'), start: 'top top', end: 'bottom bottom', scrub: .8 } })
          .to(q('.research-backdrop'), { scale: 1.15, opacity: .15, duration: .6 }, 0)
          .to(q('.research-opening'), { opacity: 0, y: -50, duration: .25 }, .1)
          .fromTo(q('.research-detail'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .3 }, .35)
          .fromTo(q('.research-progress span'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0);
      }
      q('[data-reveal]').forEach(node => gsap.from(node, { y: 30, opacity: 0, duration: .85, clearProps: 'all', scrollTrigger: { trigger: node, start: 'top 95%', once: true } }));
      q('.number-value').forEach((node, index) => gsap.from(node, { y: 45, rotateX: -35, opacity: 0, duration: 1.1, delay: index % 3 * .1, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 95%', once: true } }));
      q('[data-parallax] img').forEach(node => gsap.fromTo(node, { scale: 1.12, yPercent: -3 }, { scale: 1, yPercent: 3, ease: 'none', scrollTrigger: { trigger: node.parentElement, start: 'top bottom', end: 'bottom top', scrub: .7 } }));
    }, element);
    let alive = true;
    const refresh = () => { if (alive) ScrollTrigger.refresh(); };
    const images = [...element.querySelectorAll('img')];
    images.forEach(img => img.addEventListener('load', refresh));
    document.fonts.ready.then(refresh);
    return () => { alive = false; images.forEach(img => img.removeEventListener('load', refresh)); context.revert(); };
  }, [root]);
}
