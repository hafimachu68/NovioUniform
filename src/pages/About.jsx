import React from "react";
import "./about.css";

const About = () => {
  return (
    <div className="aboutpage-wrapper">
      <div className="aboutpage-container">
        {/* Heading */}
        <div className="aboutpage-heading">
          <h1 className="aboutpage-title">About Us</h1>
          <p className="aboutpage-subtitle">
            Welcome to Novio Uniforms, a trusted name in high-quality uniform manufacturing and supply across the UAE.
          </p>
        </div>

        {/* Company Intro */}
        <p className="aboutpage-intro">
          Headquartered in Ajman, we proudly serve businesses, schools, healthcare institutions, hospitality,
          and corporate sectors all over Dubai, Abu Dhabi, Sharjah, and Northern Emirates. With a commitment to excellence,
          we provide custom-designed uniforms that reflect professionalism, comfort, and durability.
        </p>

        {/* Mission & Vision */}
        <div className="row aboutpage-section">
          <div className="col-md-6 mb-4">
            <h3>Our Mission</h3>
            <p>
              To provide high-quality, durable, and stylish uniforms that enhance professionalism and comfort
              while meeting the diverse needs of businesses across the UAE. We aim to deliver superior service,
              innovative designs, and sustainable solutions in uniform manufacturing.
            </p>
          </div>
          <div className="col-md-6 mb-4">
            <h3>Our Vision</h3>
            <p>
              To become a leading uniform manufacturer and supplier in the Middle East, recognized for our
              commitment to quality, innovation, and customer satisfaction. We aim to set new benchmarks in
              the industry by delivering customized uniform solutions that reflect professionalism, brand identity,
              and comfort across all sectors.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="aboutpage-cta">
          <h4>LET'S DESIGN TOGETHER</h4>
          <p>Take an Appointment Today</p>
          <a href="/contact" className="aboutpage-btn">Contact Now</a>
        </div>
      </div>
    </div>
  );
};

export default About;
