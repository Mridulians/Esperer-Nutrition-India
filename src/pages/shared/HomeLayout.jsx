import { useEffect, useRef } from "react";
import Header from "../Home1/components/Header/Header.jsx";
import Hero from "../Home1/components/HeroSection/Hero.jsx";
import Purpose from "../Home1/components/Purpose/Purpose.jsx";
import Service from "../Home1/components/Services/Service.jsx";
import Research from "../Home1/components/Reseach/Reseach.jsx";
import Testimonials from "../Home1/components/Testimonials/Testimonials.jsx";
import Footer from "../Home1/components/Footer/Footer.jsx";
import Accreditations from "./Accreditations.jsx";
import "./HomeLayout.css";

// One source for the existing seven content groups; each page owns its visual theme.
export default function HomeLayout({
  className,
  image,
  heroStandards = false,
}) {
  const root = useRef(null);
  useEffect(() => {
    const elements = root.current.querySelectorAll(
      ".purpose-inner, .services-intro, .service-card, .research-copy, .research-image, .research-proof, .testimonials-heading, .testimonials-carousel, .contact-copy, .contact-form, .contact-details, .footer-main",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.add("is-visible");
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.08 },
    );
    elements.forEach((element) => {
      element.classList.add("reveal-ready");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className={`en-home ${className}`} id="home">
      <Header />
      <main>
        <Hero image={image}>
          {heroStandards && (
            <div className="hero-trust">
              <Accreditations />
            </div>
          )}
        </Hero>
        <Purpose />
        <Service />
        <Research heroStandards={heroStandards} />
        <Testimonials />
      </main>
      <div className="footer-group">
        <Footer />
      </div>
    </div>
  );
}
