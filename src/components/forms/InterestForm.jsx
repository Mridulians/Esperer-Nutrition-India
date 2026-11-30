import { useState } from 'react';
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi';
import { textOf, childrenOf, hasClass } from '../../content/site';

export default function InterestForm({ node }) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const fields = childrenOf(node).filter(child => hasClass(child, 'field'));
  const consent = childrenOf(node).find(child => hasClass(child, 'checkline'));
  const button = childrenOf(node).find(child => child.tag === 'a');

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    setSending(true); setStatus('');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch('/api/interest', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, consent: data.consent === 'on' }) });
      if (!response.ok) throw new Error('Unable to submit');
      setStatus('Thank you. Your interest has been registered.');
      event.target.reset();
    } catch {
      setStatus('Your request could not be sent. Please email businessinquiries@esperernutrition.com.');
    } finally { setSending(false); }
  }

  return <form className="interest-form" onSubmit={submit}>
    {fields.map((field, index) => {
      const label = textOf(childrenOf(field).find(child => child.tag === 'label'));
      const name = ['name', 'email', 'phone', 'role', 'country'][index];
      return <label key={name} htmlFor={'interest-' + name}><span>{label}</span>
        {index === 3 ? <select id={'interest-' + name} name={name} required defaultValue="">
          <option value="" disabled>Patient / Caregiver / Healthcare Professional / Just Exploring</option>
          {['Patient', 'Caregiver', 'Healthcare Professional', 'Just Exploring'].map(role => <option key={role}>{role}</option>)}
        </select> : <input id={'interest-' + name} name={name} type={index === 1 ? 'email' : index === 2 ? 'tel' : 'text'}
          required={index !== 2} autoComplete={['name', 'email', 'tel', undefined, 'country-name'][index]} maxLength={index === 2 ? 40 : 180} />}
      </label>;
    })}
    <label className="interest-consent"><input name="consent" type="checkbox" required /><span>{textOf(consent).trim()}</span></label>
    <div className="form-trap" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <button type="submit" className="source-link wf-btn" disabled={sending}>{textOf(button)}<FiArrowUpRight aria-hidden="true" /></button>
    {status && <p className="form-status" role="status"><FiCheckCircle aria-hidden="true" />{status}</p>}
  </form>;
}
