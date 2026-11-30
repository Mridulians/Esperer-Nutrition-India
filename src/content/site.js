import wireframe from './wireframe.json';

export const pages = wireframe.pages;
export const footer = wireframe.footer;
export const pageKeys = Object.keys(pages);
export const pageForPath = path => pageKeys.find(key => pages[key].route === (path.replace(/\/$/, '') || '/'));
export const textOf = node => typeof node === 'string' ? node : (node.children || []).map(textOf).join('');
export const hasClass = (node, value) => typeof node === 'object' && (node.class || '').split(' ').includes(value);
export const childrenOf = node => (node.children || []).filter(child => typeof child === 'object');
export const findNode = (node, predicate) => {
  if (typeof node !== 'object') return undefined;
  if (predicate(node)) return node;
  for (const child of node.children || []) {
    const result = findNode(child, predicate);
    if (result) return result;
  }
};

export const navigation = [
  { label: 'About Us', items: [
    ['About Us', '/about'], ['Our Philosophy (DINI Axis)', '/dini-axis'],
    ['EIOMS — Knowledge Partner', '/eioms'],
    ['Global Presence', '/about#global-presence'],
    ['Careers', 'mailto:businessinquiries@esperernutrition.com?subject=Careers'],
  ] },
  { label: 'Our Science', items: [
    ['EON Therapy', '/eon-therapy'], ['Nutra-IQ', '/nutra-iq'],
    ['Product Portfolio', '/eon-therapy#phases'], ['Evidence & Patents', '/eon-therapy#clinical-evidence'],
  ] },
  { label: 'Partner With Us', href: '/contact?topic=partnership' },
  { label: 'Contact', href: '/contact' },
];

export function actionFor(label, section = '') {
  const routes = {
    'Explore EON Therapy': '/eon-therapy', 'EON Therapy': '/eon-therapy',
    'Explore Nutra-IQ': '/nutra-iq', 'Nutra-IQ': '/nutra-iq',
    'Our Philosophy': '/dini-axis', 'Discover DINI Axis': '/dini-axis', 'DiNI Axis': '/dini-axis',
    'About the Group': '/about', 'About Us': '/about',
    'Partner With Us': '/contact?topic=partnership', 'Talk to Our Clinical Team': '/contact?topic=clinical',
    'Talk to an HCP': '/contact?topic=clinical',
    'Talk to Our Clinical Team — 1800 890 2671': 'tel:18008902671',
    'Register Interest': '/nutra-iq#register-interest', 'Register Your Interest': '/nutra-iq#register-interest',
    'Bring Nutra-IQ to Your Hospital': '/nutra-iq#register-interest',
    'See the full picture': '/#numbers', 'Read our founding story': '/about#our-story',
    'Meet Dr. Raktim Chattopadhyay': '/dini-axis#led-by-research', 'Our Founder': '/about#our-founder',
    'View our global presence': '/contact#offices', 'Explore All Products': '/eon-therapy#phases',
    'View the full clinical data': '/eon-therapy#clinical-evidence',
    'Clinical Evidence': '/eon-therapy#clinical-evidence', 'Published Research': '/eon-therapy#clinical-evidence',
    'Learn About the Partnership': '/eioms#who-eioms-is', 'Talk to Our Team': '/contact?topic=partnership',
    'Contact': '/contact', 'Careers': 'mailto:businessinquiries@esperernutrition.com?subject=Careers',
  };
  if (routes[label]) return { href: routes[label] };
  if (/^(Explore )?Es-/.test(label)) return { href: '/contact?product=' + encodeURIComponent(label.replace(/^Explore /, '')) };
  if (label === 'Learn more') return { href: section === 'nutra-card' ? '/nutra-iq' : '/eon-therapy' };
  if (label === 'Download the Monograph' || label === 'Read the paper') return { unavailable: true, reason: 'This document has not been supplied in the wireframe.' };
  return { unavailable: true, reason: 'Detailed content has not been supplied for this item.' };
}
