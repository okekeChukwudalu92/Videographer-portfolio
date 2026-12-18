import React from 'react';
import Navbar from './component/Navbar';
import BackgroundShapes from './component/BackgroundShapes';
import Hero from './component/Hero';
import About from './component/About';
import Projects from './component/Projects';
import Contact from './component/Contact';
import { usePortfolio } from './hooks/usePortfolio';
import './App.css'
import './glass.css'

function App() {
  const { content, projects, photos } = usePortfolio();
  return (
    <>
      <BackgroundShapes />
      <Navbar />
      <Hero content={content} photos={photos} />
      <About content={content} />
      <Projects projects={projects} />
      <Contact content={content} />
    </>
  );
}

export default App;
