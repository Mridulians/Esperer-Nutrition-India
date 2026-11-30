import { useEffect, useRef, useState } from 'react';
import { FiArrowDown, FiChevronLeft, FiChevronRight, FiPlus } from 'react-icons/fi';
import ParticleField from '../animation/ParticleField';
import SourceLink from '../ui/SourceLink';
import { childrenOf, findNode, hasClass, textOf } from '../../content/site';
import { images } from '../../content/images';

const heroImages = [images.family, images.consultation, images.research];
const heroAlts = ['Family connection over a nutritious meal — illustrative photograph', 'A clinician listening to a patient — illustrative photograph', 'Researchers collaborating in a laboratory — illustrative photograph'];

export default function HomeHero({ node }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const slides = childrenOf(findNode(node, child => hasClass(child, 'slide-track')));
  useEffect(() => {
    const timer = window.setInterval(() => {
      // Keep the current image stable while the scroll-controlled scene expands.
      if (root.current?.getBoundingClientRect().top >= -12 && !document.hidden) setActive(value => (value + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  function change(step) { setActive(value => (value + step + slides.length) % slides.length); }
  return <section ref={root} className="en-hero" id="hero" aria-label="Esperer Nutrition" aria-roledescription="carousel">
    <div className="en-hero-stage">
      <ParticleField />
      <div className="en-hero-portrait"><div className="en-hero-image-motion">{slides.map((slide, index) => <img key={index} src={heroImages[index]} alt={heroAlts[index]}
        className={'hero-image-layer ' + (index === active ? 'active' : '')} fetchPriority={index === 0 ? 'high' : 'auto'} />)}</div></div>
      <div className="en-hero-copy">
        {slides.map((slide, index) => {
          const caption = findNode(slide, child => hasClass(child, 'slide-caption'));
          const eyebrow = textOf(findNode(caption, child => hasClass(child, 'eyebrow')));
          const headline = textOf(findNode(caption, child => hasClass(child, 'headline')));
          const subhead = textOf(findNode(caption, child => hasClass(child, 'subhead')));
          const button = textOf(findNode(caption, child => child.tag === 'a'));
          const Heading = index === 0 ? 'h1' : 'h2';
          return <div key={index} className={'hero-slide ' + (index === active ? 'active' : '')} aria-hidden={index !== active} inert={index !== active}>
            <div className="en-eyebrow">{eyebrow}</div><Heading className="hero-heading">{headline}</Heading>
            <p>{subhead}</p><SourceLink label={button} className="wf-btn">{button}</SourceLink>
          </div>;
        })}
      </div>
      <div className="en-hero-bottom">
        <div className="hero-controls" aria-label="Hero slides">
          <button type="button" aria-label="Previous slide" onClick={() => change(-1)}><FiChevronLeft /></button>
          <div className="hero-dots">{slides.map((_, index) => <button key={index} type="button" aria-label={'Go to slide ' + (index + 1)} aria-current={active === index ? 'true' : undefined} onClick={() => setActive(index)}><span /></button>)}</div>
          <button type="button" aria-label="Next slide" onClick={() => change(1)}><FiChevronRight /></button>
        </div>
        <a href="#esperer-group" className="en-scroll-cue" aria-label="Scroll to Esperer Group"><span className="en-scroll-track" /><FiArrowDown aria-hidden="true" /></a>
      </div>
      <div className="en-hero-shade" />
      <div className="en-hero-final" aria-hidden="true"><span>Esperer Nutrition</span><FiArrowDown /></div>
      <span className="en-stage-corner en-corner-top" aria-hidden="true"><FiPlus /></span>
    </div>
  </section>;
}
