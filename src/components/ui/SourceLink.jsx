import { FiArrowUpRight } from 'react-icons/fi';
import { actionFor } from '../../content/site';

export default function SourceLink({ children, label, href, context, className = '', icon = true }) {
  const action = href ? { href } : actionFor(label, context);
  if (action.unavailable) {
    return <span className={'source-link unavailable ' + className} aria-disabled="true" tabIndex={0} title={action.reason}>{children}</span>;
  }
  return <a href={action.href} className={'source-link ' + className}>
    <span>{children}</span>{icon && <FiArrowUpRight aria-hidden="true" />}
  </a>;
}
