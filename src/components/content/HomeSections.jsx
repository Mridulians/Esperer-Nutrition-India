import {
  FiArrowUpRight,
  FiBookOpen,
  FiCheck,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiShield,
  FiUsers,
  FiAward,
} from "react-icons/fi";
import { GiBrain, GiStomach } from "react-icons/gi";
import SourceNode from "./SourceNode";
import SourceLink from "../ui/SourceLink";
import { childrenOf, findNode, hasClass, textOf } from "../../content/site";
import { images } from "../../content/images";

// These visuals illustrate connections and evidence, not measured clinical data.
export function AxisGraphic() {
  return (
    <div className="axis-graphic" aria-hidden="true">
      <svg className="axis-paths" viewBox="0 0 500 280" fill="none">
        <path d="M100 70H220Q250 70 250 100V180Q250 210 280 210H400M100 210H220Q250 210 250 180V100Q250 70 280 70H400" />
        <path
          className="flow-path"
          d="M100 70H220Q250 70 250 100V180Q250 210 280 210H400M100 210H220Q250 210 250 180V100Q250 70 280 70H400"
        />
      </svg>
      <span className="axis-node axis-brain">
        <GiBrain />
      </span>
      <span className="axis-node axis-gut">
        <GiStomach />
      </span>
      <span className="axis-node axis-shield">
        <FiShield />
      </span>
      <span className="axis-node axis-nutrition">
        <FiLayers />
      </span>
      <div className="axis-junction">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ "--i": i }} />
        ))}
      </div>
    </div>
  );
}

function KnowledgeGraphic() {
  return (
    <div className="knowledge-graphic" aria-hidden="true">
      <div className="knowledge-grid">
        {Array.from({ length: 36 }, (_, i) => (
          <i key={i} style={{ "--i": i }} />
        ))}
      </div>
      {[0, 1, 2].map((i) => (
        <div className={"knowledge-paper paper-" + i} key={i}>
          <FiBookOpen />
          <span />
          <span />
          <span />
          <div className="paper-rule">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      ))}
      <span className="knowledge-seal">
        <FiUsers />
      </span>
    </div>
  );
}

export function GroupSection({ node }) {
  const inner = childrenOf(node)[0];
  return (
    <section id={node.id} className="page-section group-feature">
      <div className="group-brand-scene" data-reveal>
        <div className="group-tiles" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} style={{ "--i": i }} />
          ))}
        </div>
        <div className="group-logo-plaque">
          <img src={images.groupLogo} alt="Esperer Group" loading="lazy" />
        </div>
        <div className="group-connection" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <img
          className="group-en-signature"
          src={images.logo}
          alt="Esperer Nutrition"
          loading="lazy"
        />
      </div>
      <div className="group-feature-copy" data-reveal>
        <h2>{textOf(findNode(inner, (c) => hasClass(c, "tag")))}</h2>
        <SourceNode node={findNode(inner, (c) => c.tag === "p")} />
        <SourceLink label="About the Group" className="wf-btn ghost">
          About the Group
        </SourceLink>
      </div>
    </section>
  );
}

const statIcons = [
  FiLayers,
  FiGlobe,
  FiFileText,
  FiAward,
  FiBookOpen,
  FiShield,
];
export function NumbersSection({ node }) {
  const stats = childrenOf(findNode(node, (c) => hasClass(c, "statrow")));
  return (
    <section id={node.id} className="page-section numbers-feature">
      <div className="numbers-heading" data-reveal>
        <h2>{textOf(node.children[0])}</h2>
        <div className="numbers-running-line" aria-hidden="true">
          <span />
        </div>
      </div>
      <div className="numbers-grid">
        {stats.map((stat, i) => {
          const Icon = statIcons[i];
          return (
            <article
              className={"number-tile number-tile-" + i}
              key={i}
              data-reveal
            >
              <Icon className="number-icon" aria-hidden="true" />
              <div className="number-value">
                <SourceNode node={childrenOf(stat)[0]} />
              </div>
              <SourceNode node={childrenOf(stat)[1]} />
              <span className="number-shine" aria-hidden="true" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function ThinkingSection({ node }) {
  const cards = childrenOf(findNode(node, (c) => hasClass(c, "grid2")));
  return (
    <section id={node.id} className="page-section thinking-feature">
      <h2 data-reveal>{textOf(node.children[0])}</h2>
      <div className="thinking-panels">
        {cards.map((card, i) => (
          <article key={i} className={"thinking-panel panel-" + i} data-reveal>
            {i ? <KnowledgeGraphic /> : <AxisGraphic />}
            <div className="thinking-panel-copy">
              <SourceNode node={card} />
              <a
                href={i ? "/eioms" : "/dini-axis"}
                className="thinking-link"
                aria-label={textOf(findNode(card, (c) => c.tag === "h4"))}
              >
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const evidenceIcons = [FiShield, FiCheck, FiBookOpen];
export function ClinicalSection({ node }) {
  const children = childrenOf(node);
  const cards = childrenOf(children[3]);
  return (
    <section id={node.id} className="page-section clinical-feature">
      <div className="clinical-intro" data-reveal>
        {children.slice(0, 3).map((c, i) => (
          <SourceNode key={i} node={c} />
        ))}
      </div>
      <div className="clinical-layout">
        <div className="evidence-art" aria-hidden="true">
          <div className="evidence-grid" />
          <div className="evidence-book">
            <FiFileText className="evidence-book-icon" />
            <div className="evidence-lines">
              <i />
              <i />
              <i />
            </div>
            <div className="evidence-checks">
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ "--i": i }}>
                  <FiCheck />
                  <i />
                </span>
              ))}
            </div>
            <div className="evidence-pages">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} style={{ "--i": i }}>
                  <FiFileText />
                </span>
              ))}
            </div>
          </div>
          <span className="evidence-seal">
            <FiShield />
          </span>
        </div>
        <div className="evidence-list">
          {cards.map((card, i) => {
            const Icon = evidenceIcons[i];
            return (
              <article className="evidence-item" key={i} data-reveal>
                <span className="evidence-marker">
                  <Icon aria-hidden="true" />
                </span>
                <SourceNode node={card} />
              </article>
            );
          })}
        </div>
      </div>
      <div className="clinical-advisory" data-reveal>
        <FiUsers aria-hidden="true" />
        <SourceNode node={children[4]} />
      </div>
    </section>
  );
}
