import SourceNode from './SourceNode';
import HomeHero from './HomeHero';
import InnerSection from './InnerPage';
import { childrenOf, hasClass, findNode } from '../../content/site';
import { images } from '../../content/images';
import { sectionPhoto } from '../../content/sectionPhotos';
import { GroupSection, NumbersSection, ThinkingSection, ClinicalSection } from './HomeSections';

function Sciences({ node }) {
  const grid = findNode(node, child => hasClass(child, 'grid2'));
  const heading = childrenOf(node).filter(child => child !== grid);
  return <section id={node.id} className="page-section home-sciences">
    <div className="section-intro" data-reveal>{heading.map((child, i) => <SourceNode key={i} node={child} />)}</div>
    <div className="science-cards">{childrenOf(grid).map((card, index) => {
      const body = childrenOf(card).find(child => !hasClass(child, 'ph'));
      return <article key={index} className="science-photo-card" data-reveal>
        <div className="science-card-photo"><img src={index === 0 ? images.eonFormulation : images.nutraTechnology} alt={index === 0 ? 'Clinical nutrition formula and staged nutrient samples — illustrative EON Therapy concept' : 'Digital nutrition assessment combining patient inputs — illustrative Nutra-IQ concept, not the product interface'} loading="lazy" /></div>
        <div className="science-card-body"><SourceNode node={body} context={index === 0 ? 'eon-card' : 'nutra-card'} /></div>
      </article>;
    })}</div>
  </section>;
}

function ResearchScene({ node }) {
  const cards = childrenOf(node).find(child => hasClass(child, 'grid3'));
  const intro = childrenOf(node).filter(child => child !== cards).slice(0, 3);
  const actions = childrenOf(node).at(-1);
  return <section id={node.id} className="research-scene">
    <div className="research-stage">
      <img className="research-backdrop" src={images.nutritionEvidence} alt="A nutritious meal with a clinical folder — illustrative photograph" loading="lazy" />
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
  if (node.id === 'two-sciences') return <Sciences node={node} />;
  if (node.id === 'nutrition-treatment') return <ResearchScene node={node} />;
  if (node.id === 'thinking') return <ThinkingSection node={node} />;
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
