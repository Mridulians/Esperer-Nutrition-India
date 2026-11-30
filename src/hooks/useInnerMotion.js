import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useInnerMotion(root, pageKey) {
  useEffect(() => {
    const element = root.current;
    if (!element || pageKey === 'home') return;
    const context = gsap.context(() => {
      const q = gsap.utils.selector(element);
      gsap.from(q('.inner-hero-copy > div > *'), { y: 28, opacity: 0, stagger: .1, duration: .9, ease: 'power3.out', clearProps: 'all' });
      gsap.from(q('.inner-hero-media'), { opacity: 0, duration: 1.2, clearProps: 'opacity' });
      if (q('.inner-hero-expand').length) {
        gsap.timeline({ scrollTrigger: { trigger: q('.inner-hero-expand')[0], start: 'top top', end: 'bottom bottom', scrub: .75, invalidateOnRefresh: true } })
          .to(q('.inner-hero-copy'), { y: -65, opacity: 0, duration: .28 }, 0)
          .to(q('.inner-scroll-cue'), { opacity: 0, duration: .15 }, 0)
          .to(q('.inner-hero-media'), { left: '0%', top: '0%', width: '100%', height: '100%', borderRadius: 0, duration: 1, ease: 'power2.inOut' }, 0)
          .to(q('.inner-hero-wash'), { opacity: .2, duration: 1 }, 0)
          .fromTo(q('.inner-hero-meter span'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0);
      }
      q('.inner-text-reveal').forEach(paragraph => {
        const style = getComputedStyle(paragraph);
        // Resolve the tokens before interpolation so intermediate words never fade transparent.
        gsap.fromTo(paragraph.querySelectorAll('.reveal-word'), { color: style.getPropertyValue('--reveal-muted').trim() }, { color: style.getPropertyValue('--reveal-ink').trim(), stagger: .08, ease: 'none', scrollTrigger: { trigger: paragraph, start: 'top 85%', end: 'bottom 50%', scrub: .35 } });
      });
      q('.inner-section').forEach(section => {
        const cards = section.querySelectorAll('[data-inner-card], .enquiry-route, .wf-stat');
        if (cards.length) gsap.from(cards, { y: 35, opacity: 0, stagger: .09, duration: .8, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: cards[0], start: 'top 94%', once: true } });
        const heading = section.querySelector('.wf-headline, .wf-eyebrow');
        if (heading) gsap.from(heading, { y: 24, opacity: 0, duration: .8, clearProps: 'all', scrollTrigger: { trigger: heading, start: 'top 95%', once: true } });
      });
      q('.inner-visual').forEach(visual => gsap.from(visual, { y: 35, opacity: 0, duration: 1, clearProps: 'all', scrollTrigger: { trigger: visual, start: 'top 95%', once: true } }));
    }, element);
    // CSS illustrations run only while visible; they resume automatically.
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('visual-in-view', entry.isIntersecting)), { rootMargin: '100px' });
    element.querySelectorAll('.inner-visual').forEach(visual => observer.observe(visual));
    return () => { observer.disconnect(); context.revert(); };
  }, [root, pageKey]);
}
