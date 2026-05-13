import React from 'react';
import './Background.css';

const Background = () => {
  return (
    <div className="bg-wrap custom-bg-wrapper">
      <div className="dots-grid"></div>
      <div className="orb orb1"></div>
      <div className="orb orb2"></div>
      <div className="orb orb3"></div>
      <div className="orb orb4"></div>
      <div className="ring ring1"></div>
      <div className="ring ring2"></div>
      <div className="ring ring3"></div>
      <div className="noise"></div>

      <svg className="light-line" style={{ top: 0, left: 0, width: '100%', height: '100%' }} viewBox="0 0 680 500" preserveAspectRatio="xMidYMid slice">
        <line x1="0" y1="160" x2="680" y2="340" stroke="rgba(99,102,241,0.06)" strokeWidth="1"/>
        <line x1="0" y1="300" x2="680" y2="100" stroke="rgba(168,85,247,0.05)" strokeWidth="1"/>
        <line x1="200" y1="0" x2="400" y2="500" stroke="rgba(14,165,233,0.04)" strokeWidth="1"/>
        <circle cx="580" cy="80" r="3" fill="rgba(99,102,241,0.35)"/>
        <circle cx="100" cy="400" r="3" fill="rgba(168,85,247,0.35)"/>
        <circle cx="320" cy="30" r="2" fill="rgba(14,165,233,0.3)"/>
        <circle cx="560" cy="440" r="2.5" fill="rgba(251,191,36,0.35)"/>
      </svg>
    </div>
  );
};

export default Background;
