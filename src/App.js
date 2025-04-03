import React from "react";
import Navbar from "./components/Navbar";
import Pattern from "./components/Pattern";
import Home from "./components/Home";
import About from "./components/About";
import Service from "./components/Service";
import CaseStudies from "./components/CaseStudies";
import Testimonial from "./components/Testimonial";
import Contact from "./components/Contact";
// import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Pattern />
      <Navbar />
      <main>
        <div className="container-fluid">
          <Home />
          <Service />
          <About />

          <CaseStudies />
          <Testimonial />
          <Contact />
        </div>
      </main>
      {/* <Footer /> */}
    </div>
  );
}

export default App;
