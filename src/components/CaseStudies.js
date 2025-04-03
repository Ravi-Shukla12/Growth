import React from "react";
import "./css/CaseStudies.css";

const CaseStudies = () => {
  const cases = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Built a scalable e-commerce solution with React and Node.js",
      category: "Web Development",
      image: "https://via.placeholder.com/400x300",
      results: "150% increase in online sales"
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description: "Developed a secure mobile banking application",
      category: "App Development",
      image: "https://via.placeholder.com/400x300",
      results: "1M+ active users"
    },
    {
      id: 3,
      title: "Healthcare Portal",
      description: "Created a comprehensive healthcare management system",
      category: "Healthcare IT",
      image: "https://via.placeholder.com/400x300",
      results: "30% improvement in patient care"
    }
  ];

  return (
    <section id="case-studies" className="case-studies">
      <div className="case-studies-container">
        <h2 className="case-studies-title">Case Studies</h2>
        <p className="case-studies-subtitle">
          Explore our successful project deliveries and client success stories
        </p>
        
        <div className="cases-grid">
          {cases.map((caseItem) => (
            <div key={caseItem.id} className="case-card">
              <div className="case-image">
                <img src={caseItem.image} alt={caseItem.title} />
              </div>
              <div className="case-content">
                <span className="case-category">{caseItem.category}</span>
                <h3>{caseItem.title}</h3>
                <p>{caseItem.description}</p>
                <div className="case-results">
                  <strong>Results:</strong> {caseItem.results}
                </div>
                <button className="case-btn">View Case Study</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies; 