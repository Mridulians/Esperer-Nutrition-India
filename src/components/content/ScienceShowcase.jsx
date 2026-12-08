import { FiZap, FiDroplet, FiShield, FiHeart, FiUser, FiClipboard, FiActivity, FiCpu, FiCheckSquare } from 'react-icons/fi';
import SourceNode from './SourceNode';
import { childrenOf, findNode, hasClass, textOf } from '../../content/site';
import '../../styles/science-showcase.css';

const phaseIcons = [FiZap, FiDroplet, FiShield, FiHeart];

function TherapyPathway({ body }) {
  // Phase names come directly from the approved description.
  const description = textOf(findNode(body, n => n.tag === 'p'));
  const phases = description.split('Phase-specific: ')[1].replace(/\.$/, '').split(' → ');
  return <div className="therapy-pathway" aria-hidden="true">
    <div className="therapy-track"><span /></div>
    {phases.map((phase, i) => {
      const Icon = phaseIcons[i];
      return <div className="therapy-phase" style={{ '--phase': i }} key={phase}>
        <div className="therapy-phase-symbol"><Icon /></div>
        <span className="therapy-phase-name">{phase}</span>
        <span className="therapy-phase-tick" />
      </div>;
    })}
  </div>;
}

function AssessmentFlow() {
  // A conceptual information flow, not a product screen or clinical result.
  return <div className="assessment-flow" aria-hidden="true">
    <svg className="assessment-connectors" viewBox="0 0 560 300" fill="none" preserveAspectRatio="none">
      <path d="M85 60H160Q180 60 180 85V130Q180 150 205 150H280M85 150H280M85 240H160Q180 240 180 215V170Q180 150 205 150H280M320 150H475" />
      <path className="assessment-signal" d="M85 60H160Q180 60 180 85V130Q180 150 205 150H280M85 150H280M85 240H160Q180 240 180 215V170Q180 150 205 150H280M320 150H475" />
    </svg>
    <div className="assessment-input input-person"><FiUser /><span /><span /></div>
    <div className="assessment-input input-record"><FiClipboard /><span /><span /></div>
    <div className="assessment-input input-health"><FiActivity /><span /><span /></div>
    <div className="assessment-core"><FiCpu /><span className="assessment-scan" /></div>
    <div className="assessment-output"><FiCheckSquare /><div><i /><i /><i /></div></div>
  </div>;
}

export default function ScienceShowcase({ node }) {
  const grid = findNode(node, child => hasClass(child, 'grid2'));
  const heading = childrenOf(node).filter(child => child !== grid);
  return <section id={node.id} className="page-section home-sciences science-showcase">
    <div className="section-intro" data-reveal>{heading.map((child, i) => <SourceNode key={i} node={child} />)}</div>
    <div className="science-presentations">
      {childrenOf(grid).map((card, index) => {
        const body = childrenOf(card).find(child => !hasClass(child, 'ph'));
        return <article className={'science-presentation ' + (index === 0 ? 'science-therapy' : 'science-assessment')} key={index} data-reveal>
          <div className="science-presentation-copy"><SourceNode node={body} context={index === 0 ? 'eon-card' : 'nutra-card'} /></div>
          <div className="science-presentation-visual">{index === 0 ? <TherapyPathway body={body} /> : <AssessmentFlow />}</div>
        </article>;
      })}
    </div>
  </section>;
}
