import React from 'react';
import './css/Pattern.css';

const Pattern = () => {
  return (
    <div className="pattern-container">
      {[...Array(100)].map((_, index) => (
        <div key={index} className="pattern-overlay"></div>
      ))}
    </div>
  );
};

export default Pattern; 