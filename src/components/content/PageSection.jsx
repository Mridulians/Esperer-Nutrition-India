import SourceNode from './SourceNode';
import HomeHero from './HomeHero';
import ScienceShowcase from './ScienceShowcase';
import ThinkingShowcase from './ThinkingShowcase';
import InnerSection from './InnerPage';
import { childrenOf, hasClass } from '../../content/site';
import { images } from '../../content/images';
import { sectionPhoto } from '../../content/sectionPhotos';
import { GroupSection, NumbersSection, ClinicalSection } from './HomeSections';

function ResearchScene({ node }) {
  const cards = childrenOf(node).find(child => hasClass(child, 'grid3'));
  const intro = childrenOf(node).filter(child => child !== cards).slice(0, 3);
  const actions = childrenOf(node).at(-1);
  return <section id={node.id} className="research-scene">
    <div className="research-stage">
      <img className="research-backdrop" src={images.nutritionEvidence} alt="A nurse offering reassurance to a patient at her hospital bedside" loading="lazy" />
      <div className="research-shade" />
      <div className="research-opening">{intro.map((child, index) => <SourceNode node={child} key={index} />)}</div>
      <div className="research-detail"><SourceNode node={cards} /><SourceNode node={actions} /></div>
      <div className="research-progress" aria-hidden="true"><span /></div>
    </div>
  </section>;
}

export default function PageSection({ node, index, pageKey }) {
  if (pageKey !== 'home') return <InnerSection node={node} index={index} pageKey={pageKey} />;
  if (pageKey === 'home' && index === 0) return <HomeHero node={node} />;
  if (node.id === 'two-sciences') return <ScienceShowcase node={node} />;
  if (node.id === 'nutrition-treatment') return <ResearchScene node={node} />;
  if (node.id === 'thinking') return <ThinkingShowcase node={node} />;
  if (node.id === 'numbers') return <NumbersSection node={node} />;
  if (node.id === 'clinical-standards') return <ClinicalSection node={node} />;
  if (hasClass(node, 'group-band')) return <GroupSection node={node} />;
  const hero = index === 0;
  const photo = sectionPhoto(node.id, node.image);
  const classes = ['page-section', hero ? 'page-hero' : '', hasClass(node, 'cta-photo') ? 'photo-cta' : '', 'section-' + node.id, pageKey === 'home' ? 'home-section' : ''];
  return <section id={node.id} className={classes.join(' ')}>
    {hasClass(node, 'cta-photo') && <div className="cta-image" data-parallax><img src={photo?.src} alt={photo?.alt} loading="lazy" /></div>}
    <div className={hero ? 'page-hero-inner' : 'section-inner'} data-reveal={hero ? undefined : ''}>
      <SourceNode node={node} hero={hero} context={node.id} />
    </div>
  </section>;
}
