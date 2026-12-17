import React from 'react';
import './Contacts.css';

// Replace with Queen's own details.
const EMAIL = 'okekechukwudalu92@gmail.com';
const LINKS = [
  ['Email', EMAIL, `mailto:${EMAIL}`],
  ['Instagram', 'De Archer', 'https://instagram.com/okekechukwudalu92'],
  ['YouTube', 'okekechukwudalu92', 'https://youtube.com/okekechukwudalu92'],
  ['WhatsApp', 'Chat on WhatsApp', 'https://wa.me/+2347088796985'],
];

const Contact = () => {
  const send = (e) => {
    e.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(e.target));
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry from ' + name)}&body=${body}`;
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
      <footer>© {new Date().getFullYear()} Njoku Queen Ujunwa</footer>
    </section>
  );
};

export default Contact;
