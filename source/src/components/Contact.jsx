import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useApp } from '../context';
import { useReducedMotion } from '../hooks';
import { contact, email, formAccessKey, formEndpoint, phone, phoneDial, socials } from '../data';
import SectionHeading from './SectionHeading';
import SocialIcon from './SocialIcon';

export default function Contact() {
  const { t } = useApp();
  const reduced = useReducedMotion();
  const formRef = useRef(null);
  const submitRef = useRef(null);
  const [values, setValues] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('');

  const fields = contact.form;
  const rule = (key) => t(fields.errors[key]);
  const defaultSubject = () => t(fields.defaultSubject);
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const submitEndpoint = formEndpoint;

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = rule('name');
    if (!EMAIL_RE.test(values.email.trim())) next.email = rule('email');
    if (!values.message.trim()) next.message = rule('message');
    return next;
  };

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setStatus('');
    setStatusType('');
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus(rule('required'));
      setStatusType('error');
      if (!reduced && formRef.current) {
        gsap.fromTo(formRef.current, { x: -7 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
      }
      return;
    }

    setStatus(rule('sending'));
    setStatusType('sending');
    if (!reduced && submitRef.current) {
      gsap.fromTo(submitRef.current, { scale: 1 }, { scale: 0.95, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' });
    }

    try {
      const response = await fetch(submitEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: formAccessKey,
          name: values.name.trim(),
          email: values.email.trim(),
          ...(values.phone.trim() ? { phone: values.phone.trim() } : {}),
          subject: values.subject.trim() || defaultSubject(),
          message: values.message.trim(),
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success !== true) throw new Error(data?.message || 'Form submit failed');

      setValues({ name: '', email: '', phone: '', subject: '', message: '' });
      setStatus(rule('sent'));
      setStatusType('success');
      if (!reduced && submitRef.current) {
        gsap.fromTo(submitRef.current, { scale: 0.96 }, { scale: 1, duration: 0.55, ease: 'elastic.out(1, 0.4)' });
      }
    } catch {
      setStatus(rule('failed'));
      setStatusType('error');
      if (!reduced && submitRef.current) {
        gsap.fromTo(submitRef.current, { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
      }
    }
  };

  return (
    <section className="section section-contact" id="contact">
      <div className="container contact-layout">
        <div className="contact-intro">
          <SectionHeading dark>{t(contact.label)}</SectionHeading>
          <h3 data-reveal>{t(contact.title)}</h3>
          <p data-reveal>{t(contact.text)}</p>

          <div className="contact-details" data-reveal>
            <a href={`mailto:${email}`} className="contact-detail">
              <span aria-hidden="true">✉</span>
              <span><small>{t(contact.emailLabel)}</small>{email}</span>
            </a>
            <a href={`tel:${phoneDial}`} className="contact-detail">
              <span aria-hidden="true">⌕</span>
              <span><small>{t(contact.phoneLabel)}</small>{phone}</span>
            </a>
            <div className="contact-detail">
              <span aria-hidden="true">◇</span>
              <span><small>{t(contact.locationLabel)}</small>{t(contact.location)}</span>
            </div>
          </div>

          <div className="contact-socials" role="group" aria-label={t({ ar: 'روابط التواصل', en: 'Social links' })}>
            {socials.map((item) => <a key={item.name} href={item.href} target="_blank" rel="noreferrer" aria-label={item.name}><SocialIcon name={item.icon} /></a>)}
          </div>
        </div>

        <form className="contact-form" ref={formRef} onSubmit={onSubmit} noValidate data-reveal>
          <div className={`form-field field-name ${errors.name ? 'invalid' : ''}`}>
            <input id="name" name="name" type="text" autoComplete="name" placeholder=" " value={values.name} onChange={onChange} aria-invalid={Boolean(errors.name)} aria-describedby="name-error" />
            <label htmlFor="name">{t(fields.name)}</label>
            <small id="name-error" className="field-error">{errors.name}</small>
          </div>
          <div className={`form-field field-email ${errors.email ? 'invalid' : ''}`}>
            <input id="email" name="email" type="email" autoComplete="email" placeholder=" " value={values.email} onChange={onChange} aria-invalid={Boolean(errors.email)} aria-describedby="email-error" />
            <label htmlFor="email">{t(fields.email)}</label>
            <small id="email-error" className="field-error">{errors.email}</small>
          </div>
          <div className="form-field field-subject">
            <input id="subject" name="subject" type="text" placeholder=" " value={values.subject} onChange={onChange} />
            <label htmlFor="subject">{t(fields.subject)}</label>
          </div>
          <div className="form-field field-phone">
            <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder=" " value={values.phone} onChange={onChange} />
            <label htmlFor="phone">{t(fields.phone)}</label>
          </div>
          <div className={`form-field form-field-wide field-message ${errors.message ? 'invalid' : ''}`}>
            <textarea id="message" name="message" rows="4" placeholder=" " value={values.message} onChange={onChange} aria-invalid={Boolean(errors.message)} aria-describedby="message-error" />
            <label htmlFor="message">{t(fields.message)}</label>
            <small id="message-error" className="field-error">{errors.message}</small>
          </div>
          <button
            ref={submitRef}
            type="submit"
            className={`btn btn-primary submit-btn ${statusType}`}
            disabled={statusType === 'sending'}
            aria-busy={statusType === 'sending'}
          >
            <span>{statusType === 'sending' ? rule('sending') : t(fields.submit)}</span>
            {statusType === 'sending' && <span className="btn-spinner" aria-hidden="true" />}
            {statusType === 'success' && <i aria-hidden="true">✓</i>}
            {statusType !== 'sending' && statusType !== 'success' && <i aria-hidden="true">↗</i>}
          </button>
          <p className={`form-status ${status ? 'show' : ''} ${statusType}`} role="status" aria-live="polite">{status}</p>
        </form>
      </div>
    </section>
  );
}
