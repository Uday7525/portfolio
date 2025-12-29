import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { initGA, trackPageView } from './utils/analytics';
import './App.css';

// Replace with your Google Analytics Measurement ID
const GA_MEASUREMENT_ID = 'YOUR_MEASUREMENT_ID';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);

    // Initialize Google Analytics
    initGA(GA_MEASUREMENT_ID);
    trackPageView(window.location.pathname);
  }, []);

  return (
    <div className={`app ${isLoaded ? 'loaded' : ''}`}>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
