import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import './Home.css';

function Home() {
  const blindnessTypes = [
    {
      name: 'Protanopia',
      subtitle: 'Red-Blind',
      color: '#FF6B6B',
      description: 'Red color blindness - difficulty distinguishing red and green',
      stats: '1% of males, 0.02% of females',
      link: '/protanopia'
    },
    {
      name: 'Deuteranopia',
      subtitle: 'Green-Blind',
      color: '#51CF66',
      description: 'Green color blindness - most common type',
      stats: '1% of males, 0.4% of females',
      link: '/deuteranopia'
    },
    {
      name: 'Tritanopia',
      subtitle: 'Blue-Yellow Blind',
      color: '#0084FF',
      description: 'Blue-yellow color blindness - rarest type',
      stats: '0.001% of males, 0.001% of females',
      link: '/tritanopia'
    }
  ];

  return (
    <div className="home">
      <Hero />
      
      <section className="blindness-cards">
        <h2>Color Blindness Types</h2>
        <div className="cards-container">
          {blindnessTypes.map((type) => (
            <Link key={type.name} to={type.link} className="card-link">
              <div 
                className="card" 
                style={{ borderTop: `4px solid ${type.color}` }}
              >
                <h3>{type.name}</h3>
                <p className="subtitle">{type.subtitle}</p>
                <p className="description">{type.description}</p>
                <p className="stats">📊 {type.stats}</p>
                <button className="learn-btn">Learn More →</button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature">
            <span>🎯</span>
            <h4>Easy Upload</h4>
            <p>Drag & drop your images</p>
          </div>
          <div className="feature">
            <span>⚡</span>
            <h4>Fast Processing</h4>
            <p>Results in seconds</p>
          </div>
          <div className="feature">
            <span>📱</span>
            <h4>Responsive Design</h4>
            <p>Works on all devices</p>
          </div>
          <div className="feature">
            <span>🎨</span>
            <h4>High Quality</h4>
            <p>98% accuracy correction</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Test Your Vision?</h2>
        <Link to="/test" className="cta-btn">Start Ishihara Test</Link>
      </section>
    </div>
  );
}

export default Home;
