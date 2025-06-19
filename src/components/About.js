import React, { useEffect, useRef } from "react";
import "./css/About.css";

const About = () => {
  const requestRef = useRef();
  const previousScrollRef = useRef(0);

  useEffect(() => {
    const animate = () => {
      const statItems = document.querySelectorAll('.stat-item');
      const scrollPosition = window.scrollY;
      const scrollDelta = scrollPosition - previousScrollRef.current;
      previousScrollRef.current = scrollPosition;
      
      statItems.forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top + window.scrollY;
        const offset = scrollPosition - itemTop;
        
        // Only animate when the item is in view
        if (offset > -window.innerHeight && offset < window.innerHeight) {
          // Get current transform value or default to 0
          const currentTransform = parseFloat(item.dataset.translateY || '0');
          
          // Alternate between up and down movement
          const direction = index % 2 === 0 ? 1 : -1;
          
          // Calculate target movement based on scroll position
          const targetMovement = Math.min(Math.abs(offset * 0.1), 30) * Math.sign(offset) * direction;
          
          // Smooth interpolation between current and target position
          const newTransform = currentTransform + (targetMovement - currentTransform) * 0.1;
          
          // Store the current transform value
          item.dataset.translateY = newTransform;
          
          // Apply the transform
          item.style.transform = `translateY(${newTransform}px)`;
        }
      });
      
      requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <section id="about" className="about">
      <div className="stats-container">
        <div className="stat-item" data-translateY="0">
          <h2>8+</h2>
          <p>Years of Experience</p>
        </div>
        <div className="stat-item" data-translateY="0">
          <h2>150+</h2>
          <p>Successful Projects</p>
        </div>
        <div className="stat-item" data-translateY="0">
          <h2>100+</h2>
          <p>Happy Clients</p>
        </div>
        <div className="stat-item" data-translateY="0">
          <h2>125</h2>
          <p>5 Star Reviews</p>
        </div>
      </div>

      <div className="features-container">
        <div className="feature-card">
          <div className="icon">🚀</div>
          <h3>Proven Track Record</h3>
          <p>A history of delivering exceptional results and exceeding client expectations.</p>
        </div>

        <div className="feature-card">
          <div className="icon">⚡</div>
          <h3>Innovation and Creativity</h3>
          <p>We push the boundaries of design and technology to create groundbreaking solutions.</p>
        </div>

        <div className="feature-card">
          <div className="icon">👥</div>
          <h3>Client-Centric Focus</h3>
          <p>Dedicated to understanding and meeting the unique needs of each client.</p>
        </div>
      </div>

      <div className="values-container">
        <div className="value-item">
          <span className="check-icon">✓</span>
          Transparency and Honesty
        </div>
        <div className="value-item">
          <span className="check-icon">✓</span>
          Dedicated Support
        </div>
        <div className="value-item">
          <span className="check-icon">✓</span>
          Positive Client Experiences
        </div>
        <div className="value-item">
          <span className="check-icon">✓</span>
          Commitment to Excellence
        </div>
      </div>
    </section>
  );
};

export default About; 