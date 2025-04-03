import React, { useEffect, useState } from 'react';
import "./css/Home.css";
import bg from "./images/tVDg230sxN3guk1uVhxlFkIu1s.avif"

const Home = () => {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const cursor = document.querySelector('.cursor-container');
    const img = document.querySelector('.home img');

    // Create rotating text with more words
    const text = " KNOW ABOUT US • AGENCEE • PLAY VIDEO •";
    const chars = text.split('');
    const deg = 360 / chars.length;
    
    chars.forEach((char, i) => {
      const span = document.createElement('span');
      span.innerText = char;
      span.style.transform = `rotate(${deg * i}deg)`;
      document.querySelector('.cursor-text').appendChild(span);
    });

    // Mouse move handler
    const onMouseMove = (e) => {
      const rect = img.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      cursor.style.display = 'block';
      cursor.style.left = `${x - 60}px`;
      cursor.style.top = `${y - 60}px`;
    };

    // Add event listeners
    img.addEventListener('mousemove', onMouseMove);
    img.addEventListener('mouseleave', () => {
      cursor.style.display = 'none';
    });

    // Cleanup
    return () => {
      img.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <section id="home" className="home">
      <div className="moving-text-container">
        <div className="moving-text">
          Crafted To Perform SAAS Websites Redefined &nbsp;
          Crafted To Perform SAAS Websites Redefined &nbsp;
          Crafted To Perform SAAS Websites Redefined &nbsp;
          Crafted To Perform SAAS Websites Redefined &nbsp;
        </div>
        <div className="moving-text">
          Crafted To Perform SAAS Websites Redefined &nbsp;
          Crafted To Perform SAAS Websites Redefined &nbsp;
          Crafted To Perform SAAS Websites Redefined &nbsp;
          Crafted To Perform SAAS Websites Redefined &nbsp;
        </div>
      </div>

      <h2>Crafted To <em> <span>Perform</span> </em>   <br /> SAAS Websites Redefined</h2>
      <p>Step into the future of digital excellence with Growth Crafto. We specialize in crafting bespoke SAAS websites that not only captivate audiences but also drive meaningful results.</p>
      <button>
        GET STARTED 
        <i className="fas fa-arrow-right"></i>
      </button>
      
      <div className="image-container">
        <div className="cursor-container">
          <div className="cursor-play"></div>
          <div className="cursor-text"></div>
        </div>
        <img src={bg} alt="preview" onClick={() => setShowVideo(true)} />
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="video-modal" onClick={() => setShowVideo(false)}>
          <div className="video-container" onClick={e => e.stopPropagation()}>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/88uJ94k7dys?autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default Home;
