// One photograph per content placement; homepage hero photographs are reserved for that hero.
const assets = import.meta.glob(['../assets/images/*.webp', '!../assets/images/eon-care.webp', '!../assets/images/nutra-assessment.webp'], { eager: true, query: '?url', import: 'default' });
const photo = (name, alt) => ({ src: assets[`../assets/images/${name}.webp`], alt: alt + ' — illustrative photograph' });

export const sectionPhotos = {
  'reach-us': photo('reach-us', 'Healthcare professionals welcoming a visitor'),
  'about-intro': photo('about-intro', 'A team of Indian clinical nutrition researchers'),
  'at-a-glance': photo('at-a-glance', 'A nutrition specialist measuring a portion'),
  'our-science': photo('our-science', 'A scientist inspecting a laboratory sample'),
  'our-story': photo('our-story', 'Two research professionals in discussion'),
  'first-conversation': photo('first-conversation', 'Healthcare professionals meeting'),
  'eon-intro': photo('eon-intro', 'An older couple sharing a nutritious meal'),
  'phases:img-child-iv': photo('phase-care', 'A nurse supporting an adult patient'),
  'phases:img-home-care': photo('phase-nutrition', 'A balanced Indian meal'),
  'phases:img-joy-wave': photo('phase-recovery', 'A mother and daughter walking in a garden'),
  'eon-contact': photo('eon-contact', 'A doctor discussing nutrition care'),
  'nutra-intro': photo('nutra-intro', 'A nutritionist using a tablet during a consultation'),
  'dini-intro': photo('dini-intro', 'Scientists comparing laboratory samples'),
  'thinking-behind-therapy': photo('thinking-behind-therapy', 'Researchers studying a report'),
  'contact-intro': photo('contact-intro', 'A healthcare support professional at her desk'),
};

export function sectionPhoto(context, image) {
  return sectionPhotos[`${context}:${image}`] || sectionPhotos[context];
}
