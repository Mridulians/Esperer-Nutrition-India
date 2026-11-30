import { FiActivity, FiHeart, FiCpu } from 'react-icons/fi';

export default function ScienceVisual({ variant = 'science' }) {
  return <div className={'science-visual ' + variant} aria-hidden="true">
    <div className="science-orbit orbit-one" /><div className="science-orbit orbit-two" /><div className="science-orbit orbit-three" />
    <div className="science-core"><FiActivity /></div>
    <span className="science-satellite satellite-one"><FiHeart /></span>
    <span className="science-satellite satellite-two"><FiCpu /></span>
  </div>;
}
