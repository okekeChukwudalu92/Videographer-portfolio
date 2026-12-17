import React from 'react';
import './Hero.css';
import ProfilePictureRotator from './ProfilePictureRotator';

const images = [1, 2, 3, 4, 5].map((n) => `/images/profile${n}.jpg`);

const Hero = () => (
  <section id="home" className="hero-section">
    <div className="container">
      <div className="hero-left">
        <h1 className="hero-title">
          {['Hello,', "I'm", 'Njoku Queen', 'Ujunwa'].map((w, i) => (
            <React.Fragment key={w}><span className={`title-word title-word-${i + 1}`}>{w}</span>{' '}</React.Fragment>
          ))}
        </h1>
        <p className="hero-subtitle">Cut. Create. Captivate.</p>
        <div className="hero-buttons">
          <a href="#portfolio" className="btn btn-primary">View Work</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-right">
        <div className="image-wrapper"><ProfilePictureRotator images={images} /></div>
      </div>
    </div>
  </section>
);

export default Hero;
