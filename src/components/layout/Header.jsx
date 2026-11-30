import { useEffect, useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { images } from "../../content/images";
import { navigation } from "../../content/site";
import { websiteLinks } from "../../content/websiteLinks";
export default function Header() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState("");
  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") {
        setMenu(false);
        setOpen("");
      }
    };
    const outside = (event) => {
      if (!event.target.closest(".site-header")) {
        setMenu(false);
        setOpen("");
      }
    };
    window.addEventListener("keydown", close);
    document.addEventListener("click", outside);
    return () => {
      window.removeEventListener("keydown", close);
      document.removeEventListener("click", outside);
    };
  }, []);
  return (
    <header
      className="site-header"
      onClick={(event) => {
        if (event.target.closest("a")) {
          setMenu(false);
          setOpen("");
        }
      }}
    >
      <div className="country-switch">
        <button
          className="country-trigger"
          aria-expanded={open === "countries"}
          aria-controls="country-websites"
          onClick={() => setOpen(open === "countries" ? "" : "countries")}
        >
          <img src="/flags/in.png" alt="" width="24" height="16" />
          <span>You are in our Indian site</span>
          <FiChevronDown aria-hidden="true" />
        </button>
        <div
          className="country-panel"
          id="country-websites"
          hidden={open !== "countries"}
        >
          {websiteLinks.map((site) => (
            <a key={site.label} href={site.href}>
              <img src={site.flag} width="28" height="19" alt="" />
              <span>{site.label}</span>
            </a>
          ))}
        </div>
      </div>
      <a className="site-brand" href="/" aria-label="Esperer Nutrition home">
        <img src={images.logo} alt="Esperer Nutrition — Eligere Science" />
      </a>
      <button
        className="menu-button"
        aria-label={menu ? "Close navigation" : "Open navigation"}
        aria-expanded={menu}
        aria-controls="site-navigation"
        onClick={() => setMenu(!menu)}
      >
        {menu ? <FiX /> : <FiMenu />}
      </button>
      <nav
        id="site-navigation"
        className={menu ? "open" : ""}
        aria-label="Main navigation"
      >
        {navigation.map((item) =>
          item.items ? (
            <div className="nav-dropdown" key={item.label}>
              <button
                onClick={() => setOpen(open === item.label ? "" : item.label)}
                aria-expanded={open === item.label}
              >
                {item.label}
                <FiChevronDown />
              </button>
              <div className="nav-panel" hidden={open !== item.label}>
                {item.items.map(([label, href]) =>
                  href ? (
                    <a key={label} href={href}>
                      {label}
                    </a>
                  ) : (
                    <span
                      key={label}
                      aria-disabled="true"
                      title="Content has not been supplied for this page."
                    >
                      {label}
                    </span>
                  ),
                )}
              </div>
            </div>
          ) : (
            <a
              key={item.label}
              className={item.label === "Contact" ? "nav-contact" : ""}
              href={item.href}
            >
              {item.label}
            </a>
          ),
        )}
      </nav>
    </header>
  );
}
