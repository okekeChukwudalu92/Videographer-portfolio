import React from 'react';
import './About.css';

const About = ({ content }) => {
    const paragraphs = content.bio.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    return (
        <section id="about" className="about-section">
            <div className="about-content">
                <h2>About Me</h2>
                {paragraphs.map((p, i) => <p className="about-bio" key={i}>{p}</p>)}
                <h3 className="about-tagline">{content.tagline}</h3>

                <div className="skills-section">
                    <div className="skills-group">
                        <h4>Skills & Expertise</h4>
                        <ul>{content.skills.map((s) => <li key={s}>{s}</li>)}</ul>
                    </div>
                    <div className="skills-group">
                        <h4>Tools I Use</h4>
                        <ul>{content.tools.map((t) => <li key={t}>{t}</li>)}</ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default About;
