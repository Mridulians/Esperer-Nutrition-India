import { FiActivity, FiCpu, FiFileText, FiGlobe, FiHeart, FiLayers, FiShield, FiTrendingUp, FiUser, FiCheck } from 'react-icons/fi';
import { GiBrain, GiStomach } from 'react-icons/gi';

// These abstract illustrations are decorative, not clinical data or product UI.
export default function InnerVisual({ variant = 'research' }) {
  if (variant === 'axis') return <div className="inner-visual visual-axis" aria-hidden="true">
    <svg className="signal-lines" viewBox="0 0 600 420" fill="none"><path d="M300 210L120 90M300 210L480 90M300 210L300 350" /><path className="signal-travel" d="M120 90L300 210L480 90M300 210L300 350" /></svg>
    <div className="axis-hub"><GiStomach /></div><div className="axis-point axis-brain"><GiBrain /></div><div className="axis-point axis-shield"><FiShield /></div><div className="axis-point axis-heart"><FiHeart /></div>
    <div className="axis-grain" />
  </div>;
  if (variant === 'assessment') return <div className="inner-visual visual-assessment" aria-hidden="true">
    <div className="assessment-sheet"><div className="assessment-person"><FiUser /><span><i /><i /></span><FiCheck /></div>
      <div className="assessment-tracks">{[68, 85, 48, 76].map((width, i) => <div key={i}><span style={{ '--bar': width + '%', '--delay': i * .3 + 's' }} /></div>)}</div>
      <svg viewBox="0 0 320 90" className="assessment-wave" fill="none"><path d="M0 62L35 62L55 42L75 75L100 22L123 55L151 55L177 36L196 63L228 18L248 45L275 45L300 29L320 29" /></svg>
      <div className="scan-light" /></div><span className="assessment-chip"><FiCpu /></span><span className="assessment-chip chip-secondary"><FiActivity /></span>
  </div>;
  if (variant === 'global') return <div className="inner-visual visual-global" aria-hidden="true"><FiGlobe className="global-symbol" /><div className="global-track track-one" /><div className="global-track track-two" />{[0, 1, 2, 3, 4, 5].map(i => <span key={i} className={'global-marker marker-' + i}><i /></span>)}</div>;
  if (variant === 'nutrition') return <div className="inner-visual visual-nutrition" aria-hidden="true"><div className="nutrient-stream">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--i': i, '--row': i % 6 }} />)}</div><div className="nutrition-filter"><FiLayers /></div><div className="nutrition-result"><FiShield /><FiHeart /><FiTrendingUp /></div></div>;
  return <div className="inner-visual visual-research" aria-hidden="true"><div className="research-lattice" />{[0, 1, 2].map(i => <div className={'research-sheet sheet-' + i} key={i}><FiFileText /><div className="paper-rule" /><div className="paper-rule" /><div className="paper-chart">{[45, 70, 55, 85, 100].map((h, j) => <i key={j} style={{ height: h + '%', '--delay': j * .15 + 's' }} />)}</div><div className="paper-rule short" /></div>)}<span className="research-seal"><FiCheck /></span></div>;
}
