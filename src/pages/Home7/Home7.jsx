import { useEffect, useRef, useState } from 'react';
import { FiArrowRight, FiArrowUpRight, FiArrowDown, FiChevronLeft, FiChevronRight, FiPlus, FiMenu, FiX, FiPhone, FiMail, FiMapPin, FiLinkedin, FiInstagram, FiYoutube, FiActivity, FiUser, FiClipboard, FiPlusCircle } from 'react-icons/fi';
import logo from '../../assets/Logo.png';
import portrait from '../../assets/en-cinematic.png';
import care from '../../assets/en-care.png';
import nutrition from '../../assets/nutrition.jpg';
import lab from '../../assets/home7/research.png';
import ParticleField from './ParticleField';
import useHomeMotion from './useHomeMotion';
import { navigation, science, services, stories } from './content';
import './Home7.css';

const scienceIcons = [FiPlusCircle, FiActivity, FiUser, FiClipboard];
const serviceImages = [care, nutrition, portrait, care];

function Action({ children, href = '#contact', quiet = false, className = '' }) {
  return <a className={`h7-action ${quiet ? 'h7-action-quiet' : ''} ${className}`} href={href}>
    <span>{children}</span><span className="h7-action-icon"><FiArrowUpRight aria-hidden="true" /></span>
  </a>;
}

function EmailForm({ newsletter = false }) {
  const [notice, setNotice] = useState('');
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = newsletter ? 'Newsletter subscription — Esperer Nutrition' : 'Consultation enquiry — Esperer Nutrition';
    const body = newsletter ? `Email: ${form.get('email')}` : `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nPhone: ${form.get('phone')}\n\n${form.get('message')}`;
    window.location.href = `mailto:hello@esperernutrition.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice('Continue in your email app to send your request.');
  }
  return <form className={newsletter ? 'h7-newsletter' : 'h7-form'} onSubmit={submit}>
    {!newsletter && <label>Full Name *<input name="name" autoComplete="name" required /></label>}
    <label className={newsletter ? 'h7-newsletter-field' : ''}><span className={newsletter ? 'visually-hidden' : ''}>{newsletter ? 'Your email address' : 'Email Address *'}</span><input name="email" type="email" autoComplete="email" placeholder={newsletter ? 'Your email address' : undefined} required /></label>
    {!newsletter && <><label>Phone Number *<input name="phone" type="tel" autoComplete="tel" required /></label><label className="h7-form-message">Your Message *<textarea name="message" rows="2" required /></label></>}
    <button className={newsletter ? 'h7-newsletter-submit' : 'h7-action'} type="submit" aria-label={newsletter ? 'Subscribe by email' : undefined}>
      {!newsletter && <span>Send Message</span>}<span className="h7-action-icon"><FiArrowUpRight aria-hidden="true" /></span>
    </button>
    {notice && <p className="h7-form-notice" role="status">{notice}</p>}
  </form>;
}

function Testimonials() {
  const [page, setPage] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setPage(previous => (previous + 1) % 3), 8500);
    return () => window.clearInterval(timer);
  }, []);
  return <section className="h7-stories h7-section" id="testimonials" aria-labelledby="h7-stories-title">
    <div className="h7-section-heading" data-reveal>
      <div><span className="h7-tag">Real Stories</span><h2 id="h7-stories-title">Voices of Strength</h2></div>
      <p>Hear from patients and caregivers who found support, strength and hope through Esperer Nutrition.</p>
    </div>
    <div className="h7-story-layout">
      <div className="h7-story-image" data-reveal><img src={portrait} alt="Illustrative portrait of a woman looking towards the light" loading="lazy" /><span className="h7-photo-corner"><FiPlus aria-hidden="true" /></span></div>
      <div className="h7-story-carousel" role="region" aria-roledescription="carousel" aria-label="Patient and caregiver testimonials">
        <div className="h7-quotes" key={page} aria-live="off">
          {stories.slice(page * 3, page * 3 + 3).map(([quote, name, role, initials]) => <figure className="h7-quote" key={name}>
            <span className="h7-quote-mark" aria-hidden="true">“</span><blockquote>{quote}</blockquote>
            <figcaption><span className="h7-avatar" aria-hidden="true">{initials}</span><span><strong>{name}</strong><span>{role}</span></span></figcaption>
          </figure>)}
        </div>
        <div className="h7-carousel-controls">
          <div className="h7-story-dots" aria-label="Choose testimonial page">{[0, 1, 2].map(index => <button key={index} aria-label={`Show testimonial page ${index + 1}`} aria-current={index === page ? 'true' : undefined} onClick={() => setPage(index)}><span key={page} /></button>)}</div>
          <div className="h7-carousel-arrows"><button aria-label="Previous testimonials" onClick={() => setPage(previous => (previous + 2) % 3)}><FiChevronLeft /></button><button aria-label="Next testimonials" onClick={() => setPage(previous => (previous + 1) % 3)}><FiChevronRight /></button></div>
        </div>
      </div>
    </div>
  </section>;
}

export default function Home7() {
  const root = useRef(null);
  const legal = useRef(null);
  const [menu, setMenu] = useState(false);
  const [legalTitle, setLegalTitle] = useState('');
  useHomeMotion(root);
  useEffect(() => {
    const escape = event => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);
  function openLegal(title) { setLegalTitle(title); legal.current.showModal(); }
  function handleAnchor(event) {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const id = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    const top = id === 'research-impact'
      ? document.getElementById('research').getBoundingClientRect().top + window.scrollY + (document.getElementById('research').offsetHeight - window.innerHeight) * .68
      : target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'smooth' });
    window.history.replaceState({}, '', `#${id}`);
  }
  return <div className="home-seven" id="home" ref={root} onClick={handleAnchor}>
    <div className="h7-page-progress" aria-hidden="true" />
    <a className="h7-skip" href="#about">Skip to content</a>
    <header className="h7-header">
      <a href="#home" className="h7-brand" aria-label="Esperer Nutrition home"><img src={logo} alt="Esperer Nutrition — Eligere Science" /><img className="h7-logo-light" src={logo} alt="" aria-hidden="true" /></a>
      <nav className="h7-desktop-nav" aria-label="Main navigation">{navigation.slice(0, 5).map(([label, href]) => <a href={href} key={label}>{label}</a>)}</nav>
      <a className="h7-header-contact" href="#contact">Contact <span><FiArrowUpRight aria-hidden="true" /></span></a>
      <button className="h7-menu-button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="h7-mobile-navigation" onClick={() => setMenu(!menu)}>{menu ? <FiX /> : <FiMenu />}</button>
      <nav id="h7-mobile-navigation" className="h7-mobile-nav" aria-label="Mobile navigation" hidden={!menu}>{navigation.map(([label, href]) => <a href={href} key={label}>{label}<FiArrowUpRight aria-hidden="true" /></a>)}<Action>Book a Consultation</Action></nav>
    </header>
    <main>
      <section className="h7-hero" aria-labelledby="h7-title" data-group="hero">
        <div className="h7-hero-stage">
          <div className="h7-hero-portrait"><img src={portrait} alt="A hopeful woman in soft natural light" fetchPriority="high" /><div className="h7-photo-tone" /></div>
          <ParticleField />
          <div className="h7-hero-copy">
            <p className="h7-eyebrow h7-entrance">Science / Nutrition / Better Tomorrows</p>
            <h1 id="h7-title" className="h7-entrance">Personalized<br />Nutrition for<br /><span>Stronger Journeys</span></h1>
            <div className="h7-hero-actions h7-entrance"><Action>Book a Consultation</Action><Action href="#services" quiet>Explore Our Services</Action></div>
          </div>
          <div className="h7-hero-bottom h7-entrance"><p>Evidence-based nutrition solutions designed to support cancer care — because better nutrition builds better outcomes.</p><a href="#about" className="h7-scroll-cue" aria-label="Scroll to Our Purpose"><span className="h7-scroll-track" /><FiArrowDown aria-hidden="true" /></a></div>
          <div className="h7-hero-shade" />
          <div className="h7-hero-final"><p>Better nutrition.<br /><span>Brighter tomorrows.</span></p><FiArrowDown className="h7-final-arrow" aria-hidden="true" /></div>
          <span className="h7-stage-corner h7-corner-top" aria-hidden="true"><FiPlus /></span><span className="h7-stage-corner h7-corner-bottom" aria-hidden="true"><FiPlus /></span>
        </div>
      </section>

      <section className="h7-purpose h7-section" id="about" aria-labelledby="h7-purpose-title" data-group="purpose">
        <div className="h7-purpose-heading" data-reveal><span className="h7-tag">Our Purpose</span><h2 id="h7-purpose-title">Nutrition as Part<br />of Treatment.</h2><Action quiet href="#services">Learn More</Action></div>
        <div className="h7-purpose-statement"><span className="h7-statement-cross" aria-hidden="true"><FiPlus /></span><p className="h7-purpose-words">{'We combine clinical expertise, research and personalized care to create nutrition solutions for better outcomes in cancer care.'.split(' ').map((word, index) => <span key={index}>{word}{' '}</span>)}</p></div>
        <div className="h7-purpose-grid" id="products">
          <div className="h7-purpose-image"><img src={care} alt="A nutrition specialist listening to a patient" loading="lazy" /><div className="h7-image-brackets" aria-hidden="true" /></div>
          <div className="h7-science"><span className="h7-tag" data-reveal>Our Science</span><h3 data-reveal>The Right Nutrition.<br />At Every Stage.</h3><div className="h7-science-list">{science.map(([title, description], index) => { const Icon = scienceIcons[index]; return <div className="h7-science-row" key={title} data-reveal><Icon aria-hidden="true" /><div><h4>{title}</h4><p>{description}</p></div><span className="h7-row-line" /></div>; })}</div></div>
        </div>
      </section>

      <section className="h7-services h7-section" id="services" aria-labelledby="h7-services-title" data-group="services">
        <div className="h7-section-heading" data-reveal><div><span className="h7-tag">Our Services</span><h2 id="h7-services-title">Comprehensive Nutrition<br />Support for Cancer Care.</h2></div><div><p>From diagnosis to recovery, our nutrition solutions are designed to meet your needs at every stage of your journey.</p><Action href="#services-cards" quiet>Explore All Services</Action></div></div>
        <div className="h7-service-grid" id="services-cards">{services.map(([title, description], index) => <a className={`h7-service h7-service-${index}`} href="#contact" key={title} data-reveal>
          <div className="h7-service-image"><img src={serviceImages[index]} alt={['An oncology nutrition consultation', 'A nutritious meal with vegetables and grains', 'A woman looking ahead with confidence', 'A patient and clinician talking together'][index]} loading="lazy" /></div>
          <div className="h7-service-shade" /><span className="h7-service-arrow"><FiArrowUpRight aria-hidden="true" /></span>
          <div className="h7-service-copy"><h3>{title}</h3><p>{description}</p></div>
        </a>)}</div>
      </section>

      <section className="h7-research" id="research" aria-labelledby="h7-research-title" data-group="research">
        <span id="resources" className="h7-anchor" />
        <div className="h7-research-stage">
          <img className="h7-lab-photo" src={lab} alt="A clinical scientist studying a sample through a microscope" loading="lazy" />
          <div className="h7-lab-shade" />
          <div className="h7-research-opening"><span className="h7-tag">Our Research</span><h2 id="h7-research-title">Science-Backed.<br />Real-World Impact.</h2><FiArrowDown aria-hidden="true" /></div>
          <div className="h7-research-proof" id="research-impact"><p>We turn research into practical nutrition solutions that make a difference in the lives of cancer patients.</p><Action href="#research-impact" quiet>Learn More</Action><div className="h7-stats">
            <div><strong>2019</strong><p>Research-led, from India to the world</p></div><div><strong>14+</strong><p>Countries</p></div><div><strong>5+</strong><p>Global patents in clinical &amp; allied nutrition research</p></div>
          </div></div>
          <div className="h7-evidence-visual" aria-hidden="true"><div className="h7-evidence-orbit" /><div className="h7-evidence-orbit h7-orbit-two" /><img src={care} alt="" /><span className="h7-evidence-marker"><FiPlus /></span></div>
          <div className="h7-research-standards"><div><strong>ICMR</strong><span>Backed</span></div><div><strong>ESPEN / ASPEN</strong><span>Aligned</span></div><div><strong>GMP</strong><span>USFDA-affirmed</span></div></div>
          <div className="h7-research-rail" aria-hidden="true"><span /></div>
        </div>
      </section>

      <Testimonials />
    </main>
    <div className="h7-footer-group" data-group="contact-footer">
      <section className="h7-contact h7-section" id="contact" aria-labelledby="h7-contact-title">
        <div className="h7-contact-top" data-reveal><span className="h7-tag">Get in Touch</span><h2 id="h7-contact-title">Let’s Build a<br /><span>Healthier Future Together</span></h2></div>
        <div className="h7-contact-grid"><div className="h7-contact-copy" data-reveal><p>Have questions or need guidance? Our team is here to support you at every step.</p><Action href="#about" quiet>Explore More</Action><div className="h7-contact-photo"><img src={care} loading="lazy" alt="A welcoming conversation with a nutrition specialist" /></div></div><div data-reveal><EmailForm /></div></div>
        <address className="h7-contact-details"><a href="tel:+919876543210"><FiPhone aria-hidden="true" /><span>+91 98765 43210<small>Mon – Sat, 9 AM – 6 PM</small></span></a><a href="mailto:hello@esperernutrition.com"><FiMail aria-hidden="true" />hello@esperernutrition.com</a><a href="https://maps.google.com/?q=New+Delhi,+India" target="_blank" rel="noreferrer"><FiMapPin aria-hidden="true" />New Delhi, India</a><div className="h7-socials"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a><a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><FiYoutube /></a></div></address>
      </section>
      <footer className="h7-footer">
        <div className="h7-footer-main"><div className="h7-footer-brand"><a href="#home" aria-label="Esperer Nutrition home"><img src={logo} alt="Esperer Nutrition" /><img className="h7-logo-light" src={logo} alt="" aria-hidden="true" /></a><p>Better Nutrition.<br />Brighter Tomorrows.</p></div><nav aria-label="Footer navigation"><h3>Quick Links</h3>{navigation.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</nav><div className="h7-subscribe"><h3>Stay Connected</h3><p>Subscribe to our newsletter for nutrition tips, research updates and more.</p><EmailForm newsletter /></div></div>
        <div className="h7-footer-wordmark" aria-hidden="true">Esperer Nutrition<span><FiArrowUpRight /></span></div>
        <div className="h7-footer-bottom"><p>© {new Date().getFullYear()} Esperer Nutrition. All rights reserved.</p><div><button onClick={() => openLegal('Privacy Policy')}>Privacy Policy</button><span>|</span><button onClick={() => openLegal('Terms & Condition')}>Terms &amp; Condition</button></div><a href="#home" aria-label="Back to top"><FiArrowRight aria-hidden="true" /></a></div>
      </footer>
    </div>
    <dialog ref={legal} className="h7-legal-dialog" onClick={event => { if (event.target === event.currentTarget) legal.current.close(); }}><button className="h7-dialog-close" aria-label="Close" onClick={() => legal.current.close()}><FiX /></button><h2>{legalTitle}</h2><p>This page is not included in the homepage design preview. Final policy content will be added before launch.</p></dialog>
  </div>;
}
