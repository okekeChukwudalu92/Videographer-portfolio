import React from 'react';
import { safeUrl } from '../lib/safeUrl';
import './Contacts.css';

const handleOf = (url) => '@' + url.replace(/\/+$/, '').split('/').pop();

const Contact = ({ content }) => {
  const { email, whatsapp, instagram, youtube, name } = content;
  const wa = (whatsapp || '').replace(/\D/g, '');
  const ig = safeUrl(instagram);
  const yt = safeUrl(youtube);
  const LINKS = [
    email && ['Email', email, `mailto:${email}`],
    ig && ['Instagram', handleOf(ig), ig],
    yt && ['YouTube', handleOf(yt), yt],
    wa && ['WhatsApp', 'Chat on WhatsApp', `https://wa.me/${wa}`],
  ].filter(Boolean);

  const send = (e) => {
    e.preventDefault();
    const { name: n, email: from, message } = Object.fromEntries(new FormData(e.target));
    const body = encodeURIComponent(`${message}\n\n${n}\n${from}`);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent('Project enquiry from ' + n)}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Contact</h2>
      <div className="contact-grid">
        <div className="contact-info">
          {LINKS.map(([label, text, href]) => (
            <div className="contact-box" key={label}>
              <p>{label}</p>
              <a href={href} target="_blank" rel="noopener noreferrer">{text}</a>
            </div>
          ))}
        </div>
        <form className="contact-form" onSubmit={send}>
          <input name="name" placeholder="Name" aria-label="Name" required />
          <input name="email" type="email" placeholder="Email" aria-label="Email" required />
          <textarea name="message" rows="5" placeholder="Tell me about your project" aria-label="Message" required />
          <button type="submit">Send email</button>
        </form>
      </div>
      <footer>© {new Date().getFullYear()} {name}</footer>
    </section>
  );
};

export default Contact;
