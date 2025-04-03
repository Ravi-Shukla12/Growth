import React from "react";
import "./css/Testimonial.css";

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO, TechStart",
      image: "https://via.placeholder.com/100x100",
      quote: "Working with this team was an absolute pleasure. They delivered our project on time and exceeded our expectations in every way.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Founder, InnovateCo",
      image: "https://via.placeholder.com/100x100",
      quote: "Their expertise in web development helped us transform our online presence. Our customer engagement has increased significantly.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Marketing Director, GrowthLabs",
      image: "https://via.placeholder.com/100x100",
      quote: "The team's attention to detail and commitment to quality is outstanding. They're more than developers - they're strategic partners.",
      rating: 5
    }
  ];

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-container">
        <h2 className="testimonials-title">What Our Clients Say</h2>
        <p className="testimonials-subtitle">
          Hear from businesses we've helped transform
        </p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-quote">{testimonial.quote}</div>
              <div className="testimonial-rating">
                <span className="stars">{renderStars(testimonial.rating)}</span>
              </div>
              <div className="testimonial-author">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="author-image"
                />
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial; 