import React from 'react';
import UploadSection from '../components/UploadSection';
import './ColorBlindness.css';

function Protanopia() {
  return (
    <div className="color-blindness-page">
      <div className="header" style={{ background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)' }}>
        <h1>🔴 Protanopia (Red-Blind)</h1>
        <p>Red color blindness - difficulty distinguishing red and green</p>
      </div>

      <div className="info-section">
        <div className="info-box">
          <h3>What is Protanopia?</h3>
          <p>
            Protanopia is a type of red color blindness where the red cone photoreceptors 
            are absent or non-functional. People with protanopia have difficulty distinguishing 
            between red and green colors, seeing them more as brown or yellow.
          </p>
        </div>

        <div className="stats-box">
          <h3>Statistics</h3>
          <div className="stat-item">
            <span>👨 Males Affected</span>
            <strong>1%</strong>
          </div>
          <div className="stat-item">
            <span>👩 Females Affected</span>
            <strong>0.02%</strong>
          </div>
          <div className="stat-item">
            <span>🎯 Severity</span>
            <strong>Complete red-green blindness</strong>
          </div>
        </div>
      </div>

      <UploadSection type="protanopia" />
    </div>
  );
}

export default Protanopia;
