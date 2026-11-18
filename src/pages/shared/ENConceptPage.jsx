import { useEffect, useRef } from "react";
import { FiArrowRight, FiMenu, FiMapPin } from "react-icons/fi";
import logo from "../../assets/Logo.png";
import { enContent as c } from "./enWireframeContent";
import "./ENConceptPage.css";

function Action({ children, href, secondary = false }) {
  return (
    <a
      className={`en-action${secondary ? " en-action-secondary" : ""}`}
      href={href}
    >
      <span>{children}</span>
      <FiArrowRight aria-hidden="true" />
    </a>
  );
}

const nav = [
  ["About Us", "#about"],
  ["Our Science", "#sciences"],
  ["Partner With Us", "#contact"],
  ["Contact", "#contact"],
];

function Header() {
  return (
    <header className="en-header">
      <a className="en-logo" href="#home" aria-label="Esperer Nutrition home">
        <img src={logo} alt="Esperer Nutrition — Eligere Science" />
      </a>
      <nav className="en-nav" aria-label="Main navigation">
        {nav.map(([name, href]) => (
          <a key={name} href={href}>
            {name}
          </a>
        ))}
      </nav>
      <details
        className="en-mobile-nav"
        onClick={(event) => {
          if (event.target.closest("a")) event.currentTarget.open = false;
        }}
      >
        <summary aria-label="Open navigation menu">
          <FiMenu aria-hidden="true" />
        </summary>
        <nav aria-label="Mobile navigation">
          {nav.map(([name, href]) => (
            <a key={name} href={href}>
              {name}
            </a>
          ))}
        </nav>
      </details>
    </header>
  );
}

export default function ENConceptPage({ theme }) {
  const root = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("en-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    root.current.querySelectorAll("[data-en-reveal]").forEach((el) => {
      el.classList.add("en-reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`en-concept ${theme}`} id="home" ref={root}>
      <div className="en-top en-art">
        <Header />
        <section className="en-hero" aria-labelledby="en-title">
          <div className="en-hero-copy">
            <p className="en-hero-eyebrow">{c.hero.eyebrow}</p>
            <h1 id="en-title">
              <span>A Breakthrough</span> <span>in Cancer</span>{" "}
              <span>Nutrition</span>
            </h1>
            <p className="en-hero-description">{c.hero.description}</p>
            <Action href="#eon">{c.hero.action}</Action>
          </div>
        </section>
      </div>
      <main>
        <section
          className="en-group en-art"
          id="about"
          aria-labelledby="en-group-title"
        >
          <h2 id="en-group-title" data-en-reveal>
            {c.group.title}
          </h2>
          <div className="en-group-copy" data-en-reveal>
            <p>{c.group.description}</p>
            <Action href="#thinking" secondary>
              {c.group.action}
            </Action>
          </div>
        </section>
        <section className="en-stats en-art" aria-labelledby="en-stats-title">
          <h2 id="en-stats-title" data-en-reveal>
            <span>Trusted,</span> <span>By The Numbers</span>
          </h2>
          <dl className="en-stats-list" data-en-reveal>
            {c.stats.map((stat) => (
              <div className="en-stat" key={stat.value}>
                <dt>
                  {stat.value}
                  {stat.value === "ESPEN" && (
                    <span className="en-stat-secondary">{" / ASPEN"}</span>
                  )}
                </dt>
                <dd>{stat.value === "ESPEN" ? "aligned" : stat.description}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section
          className="en-sciences en-art"
          id="sciences"
          aria-labelledby="en-sciences-title"
        >
          <div className="en-sciences-heading" data-en-reveal>
            <h2 id="en-sciences-title">{c.science.eyebrow}</h2>
            <p>{c.science.title}</p>
          </div>
          <div className="en-sciences-list">
            {c.science.items.map((item, i) => (
              <article
                className={`en-science en-science-${i}`}
                key={item.id}
                id={item.id}
                data-en-reveal
              >
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Action
                  href={i === 0 ? "#nutrition-case" : "#thinking"}
                  secondary={i === 1}
                >
                  Learn more
                </Action>
              </article>
            ))}
          </div>
        </section>
        <section
          className="en-thinking en-art"
          id="thinking"
          aria-labelledby="en-thinking-title"
        >
          <h2 id="en-thinking-title" data-en-reveal>
            {c.thinking.title}
          </h2>
          <div className="en-thinking-list">
            {c.thinking.items.map((item) => (
              <article
                className="en-thinking-item"
                id={item.id}
                key={item.id}
                data-en-reveal
              >
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="en-case en-art"
          id="nutrition-case"
          aria-labelledby="en-case-title"
        >
          <div className="en-case-heading" data-en-reveal>
            <h2 id="en-case-title">
              <span>The Case for Nutrition as</span> <span>Treatment</span>
            </h2>
            {theme === "home-six" && (
              <h3 className="en-case-subtitle">{c.case.title}</h3>
            )}
          </div>
          <div className="en-case-content" data-en-reveal>
            {theme !== "home-six" && (
              <h3 className="en-case-subtitle">{c.case.title}</h3>
            )}
            <p className="en-case-intro">{c.case.description}</p>
            <div className="en-case-list">
              {c.case.items.map((item) => (
                <article key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  {item.source && <p className="en-source">{item.source}</p>}
                </article>
              ))}
            </div>
            <div className="en-case-actions">
              <Action href="#eon">Explore EON Therapy</Action>
              <Action href="#nutra-iq" secondary>
                Explore Nutra-IQ
              </Action>
            </div>
          </div>
        </section>
        <section
          className="en-clinical en-art"
          id="clinical"
          aria-labelledby="en-clinical-title"
        >
          <div className="en-clinical-heading" data-en-reveal>
            <h2 id="en-clinical-title">{c.clinical.eyebrow}</h2>
            <p>{c.clinical.title}</p>
          </div>
          <div className="en-clinical-content" data-en-reveal>
            <p className="en-clinical-intro">{c.clinical.description}</p>
            <div className="en-clinical-list">
              {c.clinical.items.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          className="en-contact en-art"
          id="contact"
          aria-labelledby="en-contact-title"
        >
          <div className="en-contact-heading" data-en-reveal>
            <h2 id="en-contact-title">
              <span>Two Ways</span> <span>to Reach Us</span>
            </h2>
            <p>{c.contact.title}</p>
          </div>
          <div className="en-contact-list">
            {c.contact.items.map((item, i) => (
              <article key={item.title} data-en-reveal>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Action
                  href={`mailto:businessinquiries@esperernutrition.com?subject=${encodeURIComponent(item.action)}`}
                  secondary={i === 1}
                >
                  {item.action}
                </Action>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="en-footer en-art">
        <div className="en-footer-main">
          <a
            className="en-footer-logo"
            href="#home"
            aria-label="Esperer Nutrition home"
          >
            <img src={logo} alt="Esperer Nutrition — Eligere Science" />
          </a>
          <div className="en-footer-about">
            <h2>{c.footer.title}</h2>
            <p>{c.footer.description}</p>
          </div>
          {c.footer.columns.map((column) => (
            <nav
              className="en-footer-column"
              key={column.title}
              aria-label={`${column.title} links`}
            >
              <h2>{column.title}</h2>
              {column.links.map((label, index) => (
                <a key={label} href={column.targets?.[index] || column.target}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <div className="en-footer-bottom">
          <p>
            <FiMapPin aria-hidden="true" />
            {c.footer.address}
          </p>
          <p>{c.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}
