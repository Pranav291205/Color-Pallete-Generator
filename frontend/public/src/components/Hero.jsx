import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Color Vision Pro</h1>
        <p>AI-Powered Color Blindness Correction</p>
        <p className="hero-subtitle">
          See the world as it was meant to be seen. Advanced neural networks 
          transform images in real-time for color-blind users.
        </p>
        <div className="hero-buttons">
          <Link to="/protanopia" className="btn btn-primary">
            Start Testing
          </Link>
          <Link to="/test" className="btn btn-secondary">
            Take Ishihara Test
          </Link>
        </div>
      </div>
      <div className="hero-graphic">
        <div className="gradient-ball ball-1"></div>
        <div className="gradient-ball ball-2"></div>
        <div className="gradient-ball ball-3"></div>
      </div>
    </section>
  );
}

export default Hero;
