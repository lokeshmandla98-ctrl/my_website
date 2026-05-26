import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="marlboro-container">
      {/* Background Ash Animation */}
      <div className="ash-container">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="ash-particle" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s` }}></div>
        ))}
      </div>

      {/* Background Smoke Animation */}
      <div className="smoke-container">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="smoke-plume" style={{ left: `${20 + (i * 15)}%`, animationDelay: `${Math.random() * 5}s` }}></div>
        ))}
      </div>

      <header className="marlboro-header">
        <h1>MARLBORO</h1>
        <p className="subtitle">THE HARD TRUTH</p>

        <div className="warning-banner-container">
          <Link to="/awareness" className="warning-button">
            <span className="warning-icon">⚠</span>
            WARNING: READ ABOUT THE FATAL CONSEQUENCES OF SMOKING
            <span className="warning-icon">⚠</span>
          </Link>
        </div>
      </header>

      <main className="marlboro-main">
        <section className="interactive-section">
          <h2>Hover to Reveal</h2>
          <div
            className={`blur-reveal ${hovered ? 'revealed' : ''}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <p>Smoking causes fatal lung disease, cancer, and stroke. There is no safe cigarette.</p>
          </div>
        </section>

        <section className="info-section">
          <div className="info-card">
            <h3>Marlboro Red</h3>
            <p><strong>Tar:</strong> ~12-15mg</p>
            <p><strong>Danger:</strong> High. Full flavor cigarettes deliver high levels of toxic chemicals directly into the lungs.</p>
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/8c/Marlboro_cigarettes.jpg" alt="Marlboro Red Cigarette" className="cigarette-img" />
          </div>

          <div className="info-card">
            <h3>Marlboro Gold (Lights)</h3>
            <p><strong>Tar:</strong> ~8-10mg (marketed as lower)</p>
            <p><strong>Danger:</strong> Equally High. "Light" cigarettes often feature microscopic vent holes. Smokers tend to compensate by inhaling more deeply, taking larger puffs, and smoking more cigarettes, inhaling just as much tar and nicotine.</p>
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/8c/Marlboro_cigarettes.jpg" alt="Marlboro Gold Cigarette" className="cigarette-img" style={{ filter: 'grayscale(80%) sepia(50%) hue-rotate(30deg)' }} />
          </div>
        </section>

        <section className="cigarette-sticks">
          <h2>The Stick</h2>
          <div className="sticks-container">
             <img src="https://upload.wikimedia.org/wikipedia/commons/8/8d/Cigarette.jpg" alt="Cigarette Sticks" className="cigarette-stick-img" />
          </div>
        </section>
      </main>
    </div>
  );
}
