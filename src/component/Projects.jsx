import React from 'react';
import projects from '../data/project';
import './Projects.css';

const Projects = () => (
  <section id="portfolio" className="projects-section">
    <h2>Projects</h2>
    <div className="projects-grid">
      {projects.map((p) => (
        <article className="project-card" key={p.title}>
          <div className="slate" aria-hidden="true" />
          <span className="watermark" aria-hidden="true">{p.title.charAt(0)}</span>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <ul className="tool-tags">
            {p.tools.split(',').map((t) => <li key={t}>{t.trim()}</li>)}
          </ul>
          {p.link ? (
            <a className="watch" href={p.link} target="_blank" rel="noopener noreferrer">▶ Watch video</a>
          ) : (
            <a className="watch" href="#contact">Ask to see this work</a>
          )}
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
