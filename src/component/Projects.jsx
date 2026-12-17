import React from 'react';
import { safeUrl } from '../lib/safeUrl';
import './Projects.css';

const Projects = ({ projects }) => (
  <section id="portfolio" className="projects-section">
    <h2>Projects</h2>
    <div className="projects-grid">
      {projects.map((p) => {
        const link = safeUrl(p.link);
        const thumb = safeUrl(p.thumbnail_url);
        const tools = Array.isArray(p.tools) ? p.tools : [];
        return (
          <article className="project-card" key={p.id}>
            <div className="slate" aria-hidden="true" />
            {thumb ? (
              <img className="project-thumb" src={thumb} alt={p.title} loading="lazy" />
            ) : (
              <span className="watermark" aria-hidden="true">{p.title.charAt(0)}</span>
            )}
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="tool-tags">
              {tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {link ? (
              <a className="watch" href={link} target="_blank" rel="noopener noreferrer">▶ Watch video</a>
            ) : (
              <a className="watch" href="#contact">Ask to see this work</a>
            )}
          </article>
        );
      })}
    </div>
  </section>
);

export default Projects;
