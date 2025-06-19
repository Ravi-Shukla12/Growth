import React from "react";
import "./css/Service.css";

const Service = () => {
  return (
    <section id="services" className="services">
      {/* <h2><span></span> What we are offering </h2> */}
      
      <div class="head">
        <h2>Services</h2>
        <h3>What we are offering</h3>
      </div>

      <div className="services-container">
        <div className="service-card">
          <div className="icon">G</div>
          <h4>Figma To Webflow</h4>
          <p>Transform your Figma designs into fully functional Webflow websites. We seamlessly convert your creative vision into responsive, dynamic web experiences, ensuring pixel-perfect accuracy and optimal performance. Elevate your digital presence with our expert Figma to Webflow conversion service.</p>
        </div>

        <div className="service-card">
          <div className="icon">≡</div>
          <h4>Figma to Framer</h4>
          <p>Bring your Figma designs to life with our Figma to Framer conversion service. We transform static designs into interactive prototypes and animations, preserving your vision while adding fluid motion and engaging user experiences. Elevate your product with seamless Figma to Framer transitions.</p>
        </div>

        <div className="service-card">
          <div className="icon">⊞</div>
          <h4>Figma Design</h4>
          <p>Transform your ideas into stunning visuals with Figma. Our design team crafts user-centric, pixel-perfect designs. Experience seamless collaboration, real-time editing, and version control. From wireframes to interactive prototypes, we deliver designs that captivate and engage your audience.</p>
        </div>

        <div className="service-card">
          <div className="icon">◎</div>
          <h4>Custom Integrations</h4>
          <p>Supercharge your website with seamless custom integrations. We connect your Webflow site to powerful tools like Zapier, Make, and Teams, automating workflows and enhancing functionality. Unlock your website's full potential with our tailored integration solutions.</p>
        </div>
      </div>

      <div class="brand">
        <h2>Brands Collaboraations</h2>
        <h3>Brands that trust us</h3>
      </div>

      <div className="slider">
        <div className="slide-track">
          <div className="slide">
            <img src="/brands/luxeo.png" alt="Luxeo" />
          </div>
          <div className="slide">
            <img src="/brands/wizcommerce.png" alt="WizCommerce" />
          </div>
          <div className="slide">
            <img src="/brands/sunology.png" alt="Sunology" />
          </div>
          <div className="slide">
            <img src="/brands/fw.png" alt="fw" />
          </div>
          <div className="slide">
            <img src="/brands/atem.png" alt="atem" />
          </div>
          <div className="slide">
            <img src="/brands/trade.png" alt="Trade For Change" />
          </div>
          <div className="slide">
            <img src="/brands/onetrack.png" alt="OneTrack" />
          </div>

          {/* Duplicate slides for infinite loop */}
          <div className="slide">
            <img src="/brands/luxeo.png" alt="Luxeo" />
          </div>
          <div className="slide">
            <img src="/brands/wizcommerce.png" alt="WizCommerce" />
          </div>
          <div className="slide">
            <img src="/brands/sunology.png" alt="Sunology" />
          </div>
          <div className="slide">
            <img src="/brands/fw.png" alt="fw" />
          </div>
          <div className="slide">
            <img src="/brands/atem.png" alt="atem" />
          </div>
          <div className="slide">
            <img src="/brands/trade.png" alt="Trade For Change" />
          </div>
          <div className="slide">
            <img src="/brands/onetrack.png" alt="OneTrack" />
          </div>
        </div>
      </div>

    </section>
  );
};

export default Service;
