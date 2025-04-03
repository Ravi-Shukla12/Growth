import React from "react";
import "./css/About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="about-title">About Us</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Who We Are</h3>
            <p>
              We are a passionate team of developers and designers dedicated to
              creating exceptional digital experiences. With years of experience in
              web development, we transform ideas into powerful digital solutions.
            </p>
            <h3>Our Mission</h3>
            <p>
              Our mission is to help businesses thrive in the digital world by
              providing innovative, scalable, and user-friendly web solutions.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-item">
              <h4>5+</h4>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h4>100+</h4>
              <p>Projects Completed</p>
            </div>
            <div className="stat-item">
              <h4>50+</h4>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 