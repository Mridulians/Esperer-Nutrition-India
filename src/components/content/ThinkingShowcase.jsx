import { FiActivity, FiArrowUpRight, FiSearch, FiShield, FiTrendingUp } from 'react-icons/fi';
import { GiBrain, GiStomach } from 'react-icons/gi';
import { childrenOf, findNode, hasClass, pages, textOf } from '../../content/site';
import { images } from '../../content/images';
import SourceNode from './SourceNode';
import '../../styles/thinking-showcase.css';

const systems = [
  { name: 'brain', Icon: GiBrain },
  { name: 'immune system', Icon: FiShield },
  { name: 'inflammatory response', Icon: FiActivity },
];
const focusIcons = [FiSearch, FiActivity, FiShield, FiTrendingUp];

function BiologicalConnections() {
  return <div className="foundation-biology" role="img" aria-label="Conceptual DINI Axis diagram connecting the gut with the brain, immune system and inflammatory response.">
    <div className="biology-system-row" aria-hidden="true">
      {systems.map(({ name, Icon }) => <div className="biology-system" key={name}><Icon /><span>{name}</span></div>)}
    </div>
    <svg className="biology-connections" viewBox="0 0 600 120" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d="M100 0V25Q100 55 135 55H265Q300 55 300 90V120M300 0V120M500 0V25Q500 55 465 55H335Q300 55 300 90" />
      <path className="biology-signal" d="M300 120V90Q300 55 265 55H135Q100 55 100 25V0M300 120V0M300 120V90Q300 55 335 55H465Q500 55 500 25V0" />
    </svg>
    <div className="biology-gut" aria-hidden="true"><GiStomach /><span>gut</span></div>
  </div>;
}

function ResearchFocus() {
  // Use the exact focus headings already supplied on the EIOMS wireframe page.
  const focus = pages.endc.sections.find(section => section.id === 'partnership-focus');
  const items = childrenOf(findNode(focus, n => hasClass(n, 'grid4')));
  return <div className="foundation-research">
    <div className="foundation-institute"><img src={images.eiomsLogo} alt="Esperer Institute of Oncology & Metabolic Sciences" loading="lazy" /></div>
    <ul className="foundation-focus-list">
      {items.map((item, i) => {
        const Icon = focusIcons[i];
        return <li key={i} style={{ '--focus': i }}><Icon aria-hidden="true" /><span>{textOf(findNode(item, n => n.tag === 'h4'))}</span></li>;
      })}
    </ul>
  </div>;
}

export default function ThinkingShowcase({ node }) {
  const cards = childrenOf(findNode(node, n => hasClass(n, 'grid2')));
  return <section id={node.id} className="page-section foundation-section">
    <div className="foundation-heading" data-reveal><h2>{textOf(node.children[0])}</h2><span aria-hidden="true" /></div>
    <div className="foundation-spread">
      {cards.map((card, i) => {
        const title = textOf(findNode(card, n => n.tag === 'h4'));
        return <article className={'foundation-panel ' + (i ? 'foundation-partner' : 'foundation-axis')} key={title} data-reveal>
          <div className="foundation-copy"><SourceNode node={card} /></div>
          {i ? <ResearchFocus /> : <BiologicalConnections />}
          <a className="foundation-destination" href={i ? '/eioms' : '/dini-axis'} aria-label={title}><span>{title}</span><FiArrowUpRight aria-hidden="true" /></a>
        </article>;
      })}
    </div>
  </section>;
}
