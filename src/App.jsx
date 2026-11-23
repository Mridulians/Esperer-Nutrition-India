import { useEffect, useState } from "react";
import { FiLayers, FiArrowUpRight } from "react-icons/fi";
import Home1 from "./pages/Home1/Home1.jsx";
import Home2 from "./pages/Home2/Home2.jsx";
import Home3 from "./pages/Home3/Home3.jsx";
import Home4 from "./pages/Home4/Home4.jsx";
import Home5 from "./pages/Home5/Home5.jsx";
import Home6 from "./pages/Home6/Home6.jsx";
import Home7 from "./pages/Home7/Home7.jsx";
import "./App.css";

const designs = [
  { name: "Original", component: Home1 },
  { name: "Organic", component: Home2 },
  { name: "Cinematic", component: Home3 },
  { name: "Signature", component: Home4 },
  { name: "Continuum", component: Home5 },
  { name: "Breakthrough", component: Home6 },
  { name: "Immersive", component: Home7 },
];
function currentDesign() {
  const path = window.location.pathname.match(/^\/home([1-7])\/?$/i);
  const query = new URLSearchParams(window.location.search).get("design");
  return Number(path?.[1] || (/^[1-7]$/.test(query) ? query : 1));
}
export default function App() {
  const [design, setDesign] = useState(currentDesign);
  useEffect(() => {
    const sync = () => setDesign(currentDesign());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    document.title = `Esperer Nutrition — ${designs[design - 1].name}`;
  }, [design]);
  const Page = designs[design - 1].component;
  const presentation =
    new URLSearchParams(window.location.search).get("present") === "1";
  function navigate(event, number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    window.history.pushState({}, "", `/home${number}`);
    setDesign(number);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  return (
    <>
      <Page key={design} />
      {!presentation && (
        <nav className="design-switcher" aria-label="Homepage design previews">
          <span className="design-switcher-label">
            <FiLayers aria-hidden="true" /> Design preview
          </span>
          <div className="design-switcher-options">
            {designs.map((item, index) => (
              <a
                key={item.name}
                href={`/home${index + 1}`}
                onClick={(event) => navigate(event, index + 1)}
                aria-current={design === index + 1 ? "page" : undefined}
                aria-label={`${index + 1} ${item.name}`}
              >
                <span>{index + 1}</span>
                <span>{item.name}</span>
                {design === index + 1 && <FiArrowUpRight aria-hidden="true" />}
              </a>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
