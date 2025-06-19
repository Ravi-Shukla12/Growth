import React, { useState, useEffect, useRef } from "react";
import "./css/CaseStudies.css";
import caseImg1 from "./images/caseimg1.avif";
import caseImg2 from "./images/caseimg2.avif";
import caseImg3 from "./images/caseimg3.avif";
import caseImg4 from "./images/caseimg4.avif";
import caseImg5 from "./images/caseimg5.avif";
import caseImg6 from "./images/caseimg6.avif";

const CaseStudies = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition(prev => ({
          ...prev,
          y: prev.y + window.scrollY - rect.top
        }));
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const cases = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Built a scalable e-commerce solution with React and Node.js",
      category: "Web Development",
      image: caseImg1,
      results: "150% increase in online sales"
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description: "Developed a secure mobile banking application",
      category: "App Development",
      image: caseImg2,
      results: "1M+ active users"
    },
    {
      id: 3,
      title: "Healthcare Portal",
      description: "Created a comprehensive healthcare management system",
      category: "Healthcare IT",
      image: caseImg3,
      results: "30% improvement in patient care"
    },
    {
      id: 4,
      title: "AI Analytics Dashboard",
      description: "Built an AI-powered analytics platform",
      category: "Data Science",
      image: caseImg4,
      results: "200% faster insights"
    },
    {
      id: 5,
      title: "Social Media Platform",
      description: "Developed a next-gen social networking platform",
      category: "Social Media",
      image: caseImg5,
      results: "5M+ active users"
    },
    {
      id: 6,
      title: "Smart Home System",
      description: "Created an IoT-based home automation system",
      category: "IoT",
      image: caseImg6,
      results: "98% customer satisfaction"
    }
  ];

  const renderCard = (caseItem, index, isRight = false) => {
    const wrapperClass = `case-card-wrapper ${isRight ? 'right-card-wrapper' : ''}`;
    
    return (
      <div 
        className={wrapperClass}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="case-card">
          <div className="case-image-card">
            <img src={caseItem.image} alt={caseItem.title} />
          </div>
        </div>
        <div className="case-text-card">
          <span className="case-category">{caseItem.category}</span>
          <h4 className="case-title">{caseItem.title}</h4>
        </div>
      </div>
    );
  };

  return (
    <section id="case-studies" className="case-studies" ref={sectionRef}>
      <div className="head">
        <h2>works</h2>
        <h3>case studio</h3>
      </div>

      <div className="case-studio-container">
        <div className="case-rows">
          <div className="case-row">
            {renderCard(cases[0], 0)}
            {renderCard(cases[1], 1, true)}
          </div>

          <div className="case-row">
            {renderCard(cases[2], 2)}
            {renderCard(cases[3], 3, true)}
          </div>

          <div className="case-row">
            {renderCard(cases[4], 4)}
            {renderCard(cases[5], 5, true)}
          </div>
        </div>
      </div>

      <div 
        className={`custom-cursor ${isHovering ? 'active' : ''}`}
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      >
        view
      </div>
    </section>
  );
};

export default CaseStudies;