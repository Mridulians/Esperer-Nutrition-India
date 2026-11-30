import { createElement, useState } from 'react';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { hasClass, textOf } from '../../content/site';
import { wireframeImages, imageDescriptions, brandAssets } from '../../content/images';
import { sectionPhoto } from '../../content/sectionPhotos';
import SourceLink from '../ui/SourceLink';
import ScienceVisual from '../ui/ScienceVisual';
import InterestForm from '../forms/InterestForm';
import InnerVisual from './InnerVisual';
import { FiMapPin, FiBookOpen, FiLayers, FiShield, FiHeart, FiCpu, FiActivity } from 'react-icons/fi';

const cardIcons = [FiActivity, FiCpu, FiShield, FiHeart, FiBookOpen, FiLayers];
const revealContexts = new Set(['organization', 'eon-science', 'idea', 'standards', 'who-eioms-is', 'applied-science']);
const visualVariants = { 'global-presence': 'global', insight: 'assessment' };

function EnquiryRoutes({ node }) {
  const [selected, setSelected] = useState('');
  return <div className="wf-routecards">{node.children.filter(child => typeof child === 'object').map((child, index) => {
    const label = textOf(child);
    return <a key={index} href={'mailto:businessinquiries@esperernutrition.com?subject=' + encodeURIComponent(label)}
      className={'wf-card enquiry-route ' + (selected === label ? 'selected' : '')} onClick={() => setSelected(label)}>
      <span>{label}</span><FiArrowUpRight aria-hidden="true" />
    </a>;
  })}</div>;
}

export default function SourceNode({ node, hero = false, context = '', enhanced = false, position = 0 }) {
  if (typeof node === 'string') return node;
  if (hasClass(node, 'cta-photo-overlay')) return null;
  if (hasClass(node, 'formbox')) return <InterestForm node={node} />;
  if (hasClass(node, 'routecards')) return <EnquiryRoutes node={node} />;
  if (node.tag === 'br') return <br />;
  if (node.tag === 'img') return <img src={brandAssets[node.asset]} alt={node.alt || ''} className="source-brand" loading={hero ? 'eager' : 'lazy'} />;
  if (hasClass(node, 'ph')) {
    const photo = sectionPhoto(context, node.image);
    return node.image
      ? <div className="source-photo" data-parallax><img src={photo?.src || wireframeImages[node.image]} alt={photo?.alt || imageDescriptions[node.image]} loading={hero ? 'eager' : 'lazy'} /></div>
      : enhanced ? <InnerVisual variant={visualVariants[context] || 'research'} /> : <ScienceVisual variant={context === 'global-presence' ? 'global' : 'science'} />;
  }
  const className = (node.class || '').split(' ').filter(Boolean).map(value => 'wf-' + value).join(' ');
  const children = node.children.map((child, index) => <SourceNode key={index} node={child} hero={hero} context={context} enhanced={enhanced} position={index} />);
  if (enhanced && hasClass(node, 'card')) {
    const Icon = context === 'offices' ? FiMapPin : cardIcons[position % cardIcons.length];
    return <div className={className} data-inner-card><span className="inner-card-mark" aria-hidden="true"><Icon /></span>{children}</div>;
  }
  if (enhanced && node.tag === 'p' && revealContexts.has(context) && node.children.every(child => typeof child === 'string')) {
    return <p className={className + ' inner-text-reveal'}>{textOf(node).split(/(\s+)/).map((word, i) => /^\s+$/.test(word) ? word : <span className="reveal-word" key={i}>{word}</span>)}</p>;
  }
  if (node.tag === 'a' || hasClass(node, 'link')) {
    return <SourceLink label={textOf(node).trim()} href={node.href} context={context} className={className}>{children}</SourceLink>;
  }
  if (hasClass(node, 'headline')) return createElement(hero ? 'h1' : 'h2', { className }, children);
  if (hasClass(node, 'num')) return <span className={className}>{children}</span>;
  if (hasClass(node, 'eyebrow') || hasClass(node, 'tag')) return <div className={className}>{children}</div>;
  if (node.tag === 'li') return <li><FiCheck aria-hidden="true" /><span>{children}</span></li>;
  if (node.tag === 'p' && context === 'email') {
    return <p className={className}><a href="mailto:businessinquiries@esperernutrition.com">{children}<FiArrowUpRight aria-hidden="true" /></a></p>;
  }
  const tag = node.tag === 'h4' ? 'h3' : ['p', 'strong', 'em', 'span', 'ul', 'li', 'h5'].includes(node.tag) ? node.tag : 'div';
  return createElement(tag, { className: className || undefined }, children);
}
