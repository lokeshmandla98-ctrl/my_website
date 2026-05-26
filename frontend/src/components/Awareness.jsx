import React from 'react';
import { Link } from 'react-router-dom';
import './Awareness.css';

export default function Awareness({ onBackClick }) {
  return (
    <div className="awareness-container">
      <header className="awareness-header">
        <h1>SURGEON GENERAL'S WARNING</h1>
      </header>

      <main className="awareness-main">
        <section className="danger-section">
          <h2>The Reality of Smoking</h2>
          <p>
            Cigarette smoking is the leading cause of preventable disease, disability, and death.
            When you inhale cigarette smoke, you are breathing in more than 7,000 chemicals. Hundreds
            of these are toxic, and about 70 can cause cancer.
          </p>
        </section>

        <section className="effects-grid">
          <div className="effect-card">
            <h3>Cancer</h3>
            <p>Smoking can cause cancer almost anywhere in your body, including the blood (leukemia), cervix, colon and rectum, esophagus, kidney and ureter, larynx, liver, lungs, mouth and throat, pancreas, stomach, and trachea.</p>
          </div>
          <div className="effect-card">
            <h3>Respiratory Disease</h3>
            <p>Smoking causes lung disease by damaging your airways and the small air sacs (alveoli) found in your lungs. Lung diseases caused by smoking include COPD, which includes emphysema and chronic bronchitis.</p>
          </div>
          <div className="effect-card">
            <h3>Cardiovascular Disease</h3>
            <p>Smoking damages blood vessels and can make them thicken and grow narrower. This makes your heart beat faster and your blood pressure go up. Clots can also form, increasing the risk of stroke and heart attack.</p>
          </div>
          <div className="effect-card">
            <h3>Reproductive Effects</h3>
            <p>Smoking can make it harder for a woman to become pregnant. It can also affect her baby's health before and after birth, increasing risks for premature birth, low birth weight, and sudden infant death syndrome (SIDS).</p>
          </div>
        </section>

        <div className="action-area">
          <p>Quitting smoking lowers your risk for smoking-related diseases and can add years to your life.</p>
          {onBackClick ? (
             <button onClick={onBackClick} className="back-btn cursor-pointer">RETURN TO HOME</button>
          ) : (
             <Link to="/" className="back-btn">RETURN TO HOME</Link>
          )}
        </div>
      </main>
    </div>
  );
}
