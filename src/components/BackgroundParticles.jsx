import React from 'react';
import './BackgroundParticles.css';

const BackgroundParticles = () => {
  // Generate an array of 20 particles to animate
  const particles = Array.from({ length: 20 });

  return (
    <div className="particles-container">
      {particles.map((_, index) => (
        <div key={index} className="particle"></div>
      ))}
    </div>
  );
};

export default BackgroundParticles;
