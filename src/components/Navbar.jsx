import React from "react";
import { Link } from "react-router-dom";
import './navbar.css';
import logo from "../images/nologo.jpg"; 
import { HashLink } from "react-router-hash-link"; // add this
import { FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaYoutube,FaMapMarkerAlt } from "react-icons/fa";

function Navbar() {
  return (
    <>
     {/* Top contact & social bar */}
<div className="top-barn d-flex justify-content-between align-items-center px-3 py-2">
  <div className="d-flex flex-wrap align-items-center top-left">
    <span className="me-4 d-flex align-items-center">
      <FaMapMarkerAlt className="me-2" /> Near Car Taxy - Al Hamidiya 1 - Ajman
    </span>
    <span className="me-4 d-flex align-items-center">
      <FaPhoneAlt className="me-2" /> +971 50 314 3702
    </span>
    <span className="d-flex align-items-center">
      <FaEnvelope className="me-2" /> info@noviouniform.com
    </span>
  </div>
  <div className="d-flex align-items-center top-right">
    <a href="#" className="text-white me-3"><FaFacebookF /></a>
    <a href="#" className="text-white me-3"><FaTwitter /></a>
    <a href="#" className="text-white"><FaYoutube /></a>
  </div>
</div>


      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "var(--color-primary)" }}>
        <div className="container">
          {/* Logo */}
          <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
            <img 
              src={logo} 
              alt="Novio Uniforms" 
              style={{ height: "55px", marginRight: "10px" }}
            />
            {/* <span className="d-none d-md-inline">Novio Uniforms</span> */}
          </Link>

          {/* Toggler for mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              
              <li className="nav-item">
                <Link className="nav-link text-white" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-white" to="/about">About Us</Link>
              </li>

              {/* Services Dropdown */}
              <li className="nav-item dropdown">
                <Link 
                  // className="nav-link  text-white" 
                  // to="#" 
                  // id="servicesDropdown" 
                  // role="button" 
                  // data-bs-toggle="dropdown" 
                  // aria-expanded="false"
                >
                    <HashLink smooth className="nav-link text-white" to="/#services">

                  Services
                    </HashLink>

                </Link>
                {/* <ul className="dropdown-menu" aria-labelledby="servicesDropdown">
                  <li><Link className="dropdown-item" to="/services/corporate-uniform">Corporate Uniform</Link></li>
                  <li><Link className="dropdown-item" to="/services/industrial-uniform">Industrial Uniform</Link></li>
                  <li><Link className="dropdown-item" to="/services/tshirt-uniform">T-Shirt Uniforms</Link></li>
                  <li><Link className="dropdown-item" to="/services/school-uniform">School Uniforms</Link></li>
                  <li><Link className="dropdown-item" to="/services/healthcare-uniform">Healthcare Uniform</Link></li>
                  <li><Link className="dropdown-item" to="/services/hospitality-uniform">Hospitality Uniform</Link></li>
                  <li><Link className="dropdown-item" to="/services/aviation-uniform">Aviation Uniform</Link></li>
                  <li><Link className="dropdown-item" to="/services/security-uniform">Security Uniform</Link></li>
                </ul> */}
              </li>

              <li className="nav-item">
                <Link >
                <HashLink smooth className="nav-link text-white" to="/#contacthome">
                Contact Us
                </HashLink></Link>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
