import React from 'react';
import './Hero.css';
import ProfilePictureRotator from './ProfilePictureRotator';

const Hero = ({ content, photos }) => (
  <section id="home" className="hero-section">
    <div className="hero-grid">
      <div className="hero-left">
        <h1 className="hero-title">Hello, I'm <span className="hero-name">{content.name}</span></h1>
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
