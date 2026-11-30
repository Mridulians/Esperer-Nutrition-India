import { FiArrowDown } from 'react-icons/fi';
import { childrenOf, hasClass } from '../../content/site';
import { sectionPhoto } from '../../content/sectionPhotos';
import SourceNode from './SourceNode';
import InnerVisual from './InnerVisual';

const expanding = new Set(['about', 'eon', 'dini']);
const visuals = { 'eon-science': 'nutrition', 'how-it-works': 'axis', 'applied-science': 'nutrition', standards: 'research', 'who-eioms-is': 'research', 'register-interest': 'assessment' };

export function InnerHero({ node, pageKey }) {
  const parts = childrenOf(node);
  const immersive = expanding.has(pageKey);
  return <section id={node.id} className={'inner-hero inner-hero-' + pageKey + (immersive ? ' inner-hero-expand' : '')}>
    <div className="inner-hero-stage">
      <div className="inner-hero-grid" aria-hidden="true" />
      <div className="inner-hero-copy"><SourceNode node={parts[0]} hero context={node.id} enhanced /></div>
      <div className="inner-hero-media">
        <SourceNode node={parts[1]} hero context={node.id} enhanced />
        {immersive && <div className="inner-hero-wash" />}
        {pageKey === 'nutraiq' && <div className="hero-assessment-overlay"><InnerVisual variant="assessment" /></div>}
        {pageKey === 'endc' && <InnerVisual variant="research" />}
      </div>
      <a className="inner-scroll-cue" href={pageKey === 'about' ? '#organization' : pageKey === 'eon' ? '#clinical-challenge' : pageKey === 'dini' ? '#idea' : pageKey === 'nutraiq' ? '#problem' : pageKey === 'endc' ? '#who-eioms-is' : '#enquiry-type'} aria-label="Explore this page"><FiArrowDown /></a>
      {immersive && <div className="inner-hero-meter" aria-hidden="true"><span /></div>}
    </div>
  </section>;
}

export default function InnerSection({ node, index, pageKey }) {
  if (index === 0) return <InnerHero node={node} pageKey={pageKey} />;
  const photoCta = hasClass(node, 'cta-photo');
  const photo = photoCta && sectionPhoto(node.id, node.image);
  const visual = visuals[node.id];
  return <section id={node.id} className={'inner-section inner-section-' + node.id + (photoCta ? ' inner-photo-cta' : '') + (visual ? ' inner-with-visual' : '')}>
    {photo && <div className="inner-cta-photo" data-parallax><img src={photo.src} alt={photo.alt} loading="lazy" /></div>}
    <div className="inner-section-shell">
      <div className="inner-section-content"><SourceNode node={node} context={node.id} enhanced /></div>
      {visual && <div className="inner-section-visual"><InnerVisual variant={visual} /></div>}
    </div>
  </section>;
}
