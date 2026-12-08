import {
  FiArrowDown,
  FiBookOpen,
  FiCheck,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiShield,
  FiUsers,
  FiAward,
} from "react-icons/fi";
import SourceNode from "./SourceNode";
import SourceLink from "../ui/SourceLink";
import { childrenOf, findNode, hasClass, textOf } from "../../content/site";
import { images } from "../../content/images";

export function GroupSection({ node }) {
  const inner = childrenOf(node)[0];
  return (
    <section id={node.id} className="page-section group-feature">
      <div className="group-atmosphere" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ "--i": i }} />)}
      </div>
      <div className="group-identity">
        <div className="group-identity-inner" data-reveal>
        <div className="group-official-mark">
          <img src={images.groupLogo} alt="Esperer Group" loading="lazy" />
        </div>
        <div className="group-brand-thread" aria-hidden="true"><FiArrowDown /></div>
        <img
          className="group-nutrition-mark"
          src={images.logo}
          alt="Esperer Nutrition"
          loading="lazy"
        />
        </div>
      </div>
      <div className="group-feature-copy" data-reveal>
        <div className="group-copy-rule" aria-hidden="true"><span /></div>
        <h2>{textOf(findNode(inner, (c) => hasClass(c, "tag")))}</h2>
        <SourceNode node={findNode(inner, (c) => c.tag === "p")} />
        <SourceLink label="About the Group" className="wf-btn group-link">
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
