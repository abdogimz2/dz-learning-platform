import React from 'react';
import './ParticleBackground.css';

const ParticleBackground = () => {
  return (
    <div className="particles-container">
      {[...Array(20)].map((_, i) => (
        <div 
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 20 + 5}px`,
            height: `${Math.random() * 20 + 5}px`,
            animationDelay: `${Math.random() * 5}s`,
            background: `rgba(0, 168, 89, ${Math.random() * 0.3 + 0.1})`
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;