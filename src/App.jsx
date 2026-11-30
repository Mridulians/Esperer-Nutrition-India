import { useEffect, useRef, useState } from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import PageSection from "./components/content/PageSection";
import { pages, pageForPath, findNode, hasClass, textOf } from "./content/site";
import useSiteMotion from "./hooks/useSiteMotion";
import useInnerMotion from "./hooks/useInnerMotion";
import "./styles/site.css";
import "./styles/homepage.css";
import "./styles/inner-pages.css";

export function SitePage({ pageKey }) {
  const root = useRef(null);
  const page = pages[pageKey];
  useSiteMotion(root);
  useInnerMotion(root, pageKey);
  useEffect(() => {
    document.documentElement.lang = "en-IN";
    const heading = findNode(page.sections[0], (n) => hasClass(n, "headline"));
    document.title =
      (heading ? textOf(heading) + " | " : "") + "Esperer Nutrition";
    const timer = setTimeout(() => {
      if (location.hash)
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView();
    }, 400);
    return () => clearTimeout(timer);
  }, [page]);
  return (
    <div className={"en-site page-" + pageKey} ref={root}>
      <div className="en-page-progress" aria-hidden="true" />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {page.sections.map((section, index) => (
          <PageSection
            key={section.id}
            node={section}
            index={index}
            pageKey={pageKey}
          />
        ))}
      </main>
      <Footer />
    </div>
  );
}
export default function App() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const pop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", pop);
    const navigate = (event) => {
      const a = event.target.closest("a[href]");
      if (
        !a ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        a.target ||
        a.download
      )
        return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !pageForPath(url.pathname)) return;
      event.preventDefault();
      const changed = url.pathname !== location.pathname;
      history.pushState({}, "", url.pathname + url.search + url.hash);
      setPath(url.pathname);
      if (changed) window.scrollTo({ top: 0, behavior: "instant" });
      else if (url.hash)
        document
          .getElementById(decodeURIComponent(url.hash.slice(1)))
          ?.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };
    document.addEventListener("click", navigate);
    return () => {
      window.removeEventListener("popstate", pop);
      document.removeEventListener("click", navigate);
    };
  }, []);
  const key = pageForPath(path);
  return key ? (
    <SitePage key={key} pageKey={key} />
  ) : (
    <div className="not-found">
      <h1>Page not found</h1>
      <a href="/">Esperer Nutrition</a>
    </div>
  );
}
