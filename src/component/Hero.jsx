import React from 'react';
import './Hero.css';
import ProfilePictureRotator from './ProfilePictureRotator';

// "Njoku Queen Ujunwa" -> ["Njoku Queen", "Ujunwa"] to keep the original word-by-word animation.
const splitName = (name) => {
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? [parts.slice(0, -1).join(' '), parts[parts.length - 1]] : [name];
};

const Hero = ({ content, photos }) => (
  <section id="home" className="hero-section">
    <div className="container">
      <div className="hero-left">
        <h1 className="hero-title">
          {['Hello,', "I'm", ...splitName(content.name)].map((w, i) => (
            <React.Fragment key={`${w}-${i}`}><span className={`title-word title-word-${i + 1}`}>{w}</span>{' '}</React.Fragment>
          ))}
        </h1>
        <p className="hero-subtitle">{content.tagline}</p>
        <div className="hero-buttons">
          <a href="#portfolio" className="btn btn-primary">View Work</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-right">
        <div className="image-wrapper"><ProfilePictureRotator images={photos} alt={`Portrait of ${content.name}`} /></div>
      </div>
    </div>
  </section>
);

export default Hero;
