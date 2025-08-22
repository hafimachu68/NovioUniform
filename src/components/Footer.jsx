// src/components/Footer.jsx
import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import "./footer.css";
import logo from "../images/nologo.jpg"; 

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light pt-5 pb-3">
      <div className="container">
        <div className="row justify-content-between">
          
          {/* Left Side: Logo + About + Contact */}
          <div className="col-md-5 mb-4">
            <div className="d-flex align-items-center mb-3">
              <img 
                src={logo} 
                alt="Novio Uniforms Logo" 
                className="footer-logo me-2"
              />
              <h5 className="fw-bold mb-0">Novio Uniforms</h5>
            </div>

            <p className="small foot">
              Specialize in providing high-quality, custom-designed uniforms for
              businesses, schools, healthcare, hospitality, and industrial
              sectors across the UAE.
            </p>

            <div className="d-flex gap-3 mb-3">
              <a href="#" className="text-light fs-5"><FaFacebookF /></a>
              <a href="#" className="text-light fs-5"><FaTwitter /></a>
              <a href="#" className="text-light fs-5"><FaYoutube /></a>
            </div>

            <p className="mb-1">📞 +971 56 697 0373</p>
            <p className="mb-0">✉️ nn@gmail.com</p>
          </div>

          {/* Right Side: Links */}
          <div className="col-md-6 d-flex justify-content-between">
            
            {/* Quick Access */}
            <div>
              <h6 className="fw-semibold mb-3 text-uppercase">Quick Access</h6>
              <ul className="footer-list">
                <li><a href="/" className="footer-link">Home</a></li>
                <li><a href="/about" className="footer-link">About Us</a></li>
                <li><a href="/services" className="footer-link">Services</a></li>
                <li><a href="/contact" className="footer-link">Contact Us</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h6 className="fw-semibold mb-3 text-uppercase">Services</h6>
              <ul className="footer-list">
                <li><a href="/services/security-uniform" className="footer-link">Security Uniform</a></li>
                <li><a href="/services/aviation-uniform" className="footer-link">Aviation Uniform</a></li>
                <li><a href="/services/hospitality-uniform" className="footer-link">Hospitality Uniform</a></li>
                <li><a href="/services/healthcare-uniform" className="footer-link">Healthcare Uniform</a></li>
                <li><a href="/services/school-uniform" className="footer-link">School Uniform</a></li>
                <li><a href="/services/tshirt-uniform" className="footer-link">T-Shirt Uniform</a></li>
                <li><a href="/services/industrial-uniform" className="footer-link">Industrial Uniform</a></li>
                <li><a href="/services/corporate-uniform" className="footer-link">Corporate Uniform</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
       {/* Bottom Copyright */}
<div className="row mt-4">
  <div className="col text-center">
    <p className="mb-0">
      Designed & Developed by <strong>HMDevStudio</strong> | © {new Date().getFullYear()}
    </p>
  </div>
</div>

      </div>
    </footer>
  );
};

export default Footer;
