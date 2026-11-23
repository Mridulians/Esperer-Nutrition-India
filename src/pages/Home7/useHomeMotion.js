import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useHomeMotion(root) {
  useEffect(() => {
    const element = root.current;
    let alive = true;
    const context = gsap.context(() => {
      const q = gsap.utils.selector(element);
      gsap.from(q('.h7-entrance'), { y: 36, opacity: 0, duration: 1.2, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity' });
      gsap.to(q('.h7-page-progress'), { scaleX: 1, ease: 'none', scrollTrigger: { trigger: element, start: 'top top', end: 'bottom bottom', scrub: .2 } });

      const match = gsap.matchMedia();
      match.add({ desktop: '(min-width: 901px)', mobile: '(max-width: 900px)', narrow: '(max-width: 600px)' }, media => {
        const { desktop, narrow } = media.conditions;
        const hero = gsap.timeline({ scrollTrigger: {
          id: 'en7-hero', trigger: q('.h7-hero'), start: 'top top', end: 'bottom bottom', scrub: .85,
        } });
        hero.to(q('.h7-hero-copy'), { y: -90, opacity: 0, duration: .3 }, 0)
          .to(q('.h7-hero-bottom'), { y: -40, opacity: 0, duration: .2 }, 0)
          .to(q('.h7-hero-portrait'), { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: .66, ease: 'power2.inOut' }, 0)
          .fromTo(q('.h7-hero-portrait img'), { scale: 1.08 }, { scale: 1.02, duration: .7, ease: 'none' }, 0)
          .to(q('.h7-particles'), { opacity: 0, scale: 1.5, duration: .55 }, 0)
          .to(q('.h7-hero-shade'), { opacity: 1, duration: .5 }, .23)
          .fromTo(q('.h7-hero-final'), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .35 }, .44)
          .to(q('.h7-hero-final'), { opacity: 0, y: -25, duration: .15 }, .9);
        if (narrow) hero.to(q('.h7-hero-portrait img'), { top: '0%', height: '100%', duration: .66, ease: 'power2.inOut' }, 0);

        gsap.fromTo(q('.h7-purpose-words span'), { opacity: .24 }, { opacity: 1, stagger: .14, ease: 'none', scrollTrigger: {
          trigger: q('.h7-purpose-words'), start: 'top 82%', end: 'bottom 40%', scrub: .5,
        } });
        gsap.fromTo(q('.h7-purpose-image img'), { scale: 1.2, yPercent: -5 }, { scale: 1, yPercent: 3, ease: 'none', scrollTrigger: {
          trigger: q('.h7-purpose-image'), start: 'top bottom', end: 'bottom top', scrub: .8,
        } });
        const research = gsap.timeline({ scrollTrigger: {
          id: 'en7-research', trigger: q('.h7-research'), start: 'top top', end: 'bottom bottom', scrub: .8,
        } });
        research.to(q('.h7-lab-photo'), { scale: 1.18, xPercent: desktop ? -4 : -2, duration: .9, ease: 'none' }, 0)
          .to(q('.h7-research-opening'), { opacity: 0, y: -65, duration: .2 }, .08)
          .fromTo(q('.h7-research-proof'), { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: .25 }, .28)
          .to(q('.h7-lab-photo'), { opacity: .2, duration: .4 }, .24)
          .fromTo(q('.h7-evidence-visual'), { opacity: 0, scale: .83, rotation: -5 }, { opacity: 1, scale: 1, rotation: 0, duration: .42 }, .32)
          .fromTo(q('.h7-research-standards'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .25 }, .66)
          .fromTo(q('.h7-research-rail span'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0);
        q('.h7-service-image img').forEach(image => {
          gsap.fromTo(image, { scale: 1.12, yPercent: -3 }, { scale: 1, yPercent: 3, ease: 'none', scrollTrigger: {
            trigger: image.parentElement, start: 'top bottom', end: 'bottom top', scrub: .6,
          } });
        });
      });
      q('[data-reveal]').forEach(node => {
        gsap.from(node, { opacity: 0, y: 40, duration: .9, ease: 'power3.out', scrollTrigger: {
          trigger: node, start: 'top 93%', toggleActions: 'play none none none',
        } });
      });
    }, element);
    const refresh = () => { if (alive) ScrollTrigger.refresh(); };
    const images = [...element.querySelectorAll('img')];
    images.forEach(img => img.addEventListener('load', refresh));
    document.fonts.ready.then(refresh);
    const refreshTimer = window.setTimeout(refresh, 400);
    return () => {
      alive = false; clearTimeout(refreshTimer);
      images.forEach(img => img.removeEventListener('load', refresh));
      context.revert();
    };
  }, [root]);
}
