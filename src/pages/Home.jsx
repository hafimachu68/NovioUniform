import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import './home.css'
import { FaUserTie, FaBuilding, FaHeartbeat, FaGraduationCap, FaBriefcase, FaGlobe } from "react-icons/fa";
import hero1 from "../images/room11.jpg";
import hero11 from "../images/uniforms.jpg";
import hero2 from "../images/room2.jpg";
import hero3 from "../images/room3.jpg";
import hero4 from "../images/room4.jpg";
import hero5 from "../images/room5.jpg";
import hero6 from "../images/room6.jpg";
import hero7 from "../images/room1.jpg";
import hero8 from "../images/nurse1.jpg";
import hero9 from "../images/corp.jpeg";
import logo1 from "../images/logo1.png";
import logo2 from "../images/logo2.jpg";
import logo3 from "../images/logo3.png";
import logo4 from "../images/logo4.jpg";
import logo5 from "../images/logo5.png";
import logo6 from "../images/logo6.png";
import logo7 from "../images/logo7.png";
import logo8 from "../images/logo8.png";
import logo9 from "../images/logo9.png";
import logo10 from "../images/logo10.png";



import HeroCarousel from "./Herocarousel";
import Experience from "../components/Expriences";

function Home() {
  const [servicesVisible, setServicesVisible] = useState(false);
  const servicesRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setServicesVisible(true);
            observer.disconnect(); // trigger once
          }
        });
      },
      { threshold: 0.2 } // 20% visible
    );

    if (servicesRef.current) {
      observer.observe(servicesRef.current);
    }

    return () => {
      if (servicesRef.current) {
        observer.unobserve(servicesRef.current);
      }
    };
  }, []);

  const services = [
    { icon: <FaUserTie />, title: "Corporate Uniforms", desc: "High-quality tailored uniforms that reflect your company’s image. Designed for comfort and durability while promoting brand identity." },
    { icon: <FaBuilding />, title: "Hospitality Uniforms", desc: "Stylish, functional, and durable uniforms for hotels, restaurants, and cafes. Perfect for creating a lasting impression on your guests." },
    { icon: <FaHeartbeat />, title: "Healthcare Uniforms", desc: "Comfortable, hygienic, and professional uniforms for doctors, nurses, and healthcare workers, ensuring confidence and mobility." },
    { icon: <FaGraduationCap />, title: "School Uniforms", desc: "Neatly designed, strong fabric uniforms for schools that balance comfort, durability, and a polished appearance for students." },
    { icon: <FaBriefcase />, title: "Industrial Uniforms", desc: "Protective wear engineered for safety, durability, and compliance, keeping industrial teams safe while maintaining a professional look." },
    { icon: <FaGlobe />, title: "Custom Branding", desc: "From embroidery to logo printing, we offer full branding solutions to help your uniforms stand out and reinforce your corporate identity." }
  ];

  return (
    <>
      <HeroCarousel />
      
      {/* Services Section */}
      <section ref={servicesRef} className={`services ${servicesVisible ? "active" : ""}`}>
        <div className="why-choose text-center mb-5">
          <h2 className="section-title">About Us</h2>
  <p className="section-subtitle">
    Novio Uniform Supplier in UAE is committed to providing high-quality, custom-designed uniforms for businesses, schools, healthcare, hospitality, and industrial sectors. Our team of skilled designers and manufacturers work closely with clients to create uniforms that reflect their brand identity while ensuring comfort, durability, and functionality. As a trusted uniform supplier, Novio Uniforms is recognized as one of the leading uniform manufacturers in the UAE.
  </p>    </div>

        <div className="banner">
          <img src={hero11} alt="Uniform Banner" className="banner-img" />
        </div>

        <div className="card-grid small-card">
          {services.map((service, i) => (
            <div className="flip-card" key={i}>
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <div className="icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                </div>
                <div className="flip-card-back">
                  <p>{service.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Experience/>
     <div id="services" className="why-choose py-5">
  <div className="container">
<h3 className="mb-4 text-center unique-services-title">
  Our Services
</h3>
<p className="text-center unique-services-para pb-4">
  We provide high-quality corporate, hospitality, school, and healthcare 
  uniforms designed with comfort, durability, and style in mind. 
  Our services ensure your team always looks professional and confident.
</p>
    <div className="row g-4">
      {[
        { title: "T-Shirt Uniforms", img: hero1, desc: "Comfortable and durable T-shirt uniforms." },
        { title: "Corporate Uniforms", img: hero2, desc: "Professional office and corporate attire." },
        { title: "Industrial Uniforms", img: hero3, desc: "Safe and strong uniforms for industry." },
        { title: "School Uniforms", img:hero4 , desc: "Stylish and practical school uniforms." },
        { title: "Healthcare Uniforms", img:hero8 , desc: "Hygienic uniforms for healthcare staff." },
        { title: "Hospitality Uniforms", img: hero7, desc: "Elegant uniforms for hospitality services." },
        { title: "Aviation Uniforms", img: hero5, desc: "Professional uniforms for aviation staff." },
        { title: "Security Uniforms", img: hero6, desc: "Reliable and strong security uniforms." }
      ].map((service, idx) => (
        <div className="col-md-3" key={idx}>
          <div className="novio-card-wrapper" style={{ "--idx": idx }}>
            <div
              className="novio-card"
              style={{ backgroundImage: `url(${service.img})` }}
            >
              <div className="novio-overlay">
                <h5 className="novio-card-title">{service.title}</h5>
                <p className="novio-card-text">{service.desc}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

{/* How We Work Section */}
<div className="container py-5 how-we-work">
  <h3 className="mb-5 text-center section-title">How We Work</h3>
  <div className="row text-center">
    <div className="col-md-4 how-step">
      <div className="step-icon">📝</div>
      <h5>Consultation & Design</h5>
      <p>We consult with clients about fabric, colors, branding, embroidery, and printing.</p>
    </div>
    <div className="col-md-4 how-step">
      <div className="step-icon">🎨</div>
      <h5>Customization & Production</h5>
      <p>We produce high-quality uniforms that match your brand identity and requirements.</p>
    </div>
    <div className="col-md-4 how-step">
      <div className="step-icon">🚚</div>
      <h5>Delivery & Support</h5>
      <p>Timely delivery and ongoing support to ensure client satisfaction.</p>
    </div>
  </div>
</div>


{/* Clients Section */}
<div className="clients-section py-5">
  <div className="container text-center">
    <h3 className="mb-4">Our Clients</h3>
    <div className="row g-4 justify-content-center">
      {[
        logo1,
        logo2,
        logo3,
        logo4,
        logo5,
        logo6,
        logo7,
        logo8,
        logo9,
        logo10
      ].map((logo, idx) => (
        <div className="col-6 col-md-3 col-lg-2" key={idx}>
          <div className="client-logo">
            <img src={logo} alt={`Client ${idx + 1}`} className="img-fluid" />
          </div>
        </div>
      ))}
    </div>
  </div>
</div>


{/* Contact Section */}
<div className="container-fluid py-5 contact-section" id="contacthome">
  <div className="text-center mb-5">
    <h1 className="mb-3 unique-underline" style={{ color: "#badddfff", fontWeight: "700", textAlign:"center" }}>
      Let’s Connect
    </h1>
  </div> 

  <div className="row align-items-center">
    {/* Left Side - Info & Content */}
    <div className="col-lg-5 mb-4 mb-lg-0 contact-left">
      <h2 className="mb-3">We’d Love to Hear From You</h2>
      <p className="lead">
        Whether you’re looking for corporate uniforms, hospitality wear, or school apparel, 
        our team is ready to assist you. Get in touch for inquiries, custom orders, or 
        collaboration opportunities.
      </p>

      <div className="info-box">
        <h5>📍 Visit Us</h5>
        <p>Near Car Taxi - Al Hamidiya 1 - Ajman</p>
      </div>

      <div className="info-box">
        <h5>📞 Call Us</h5>
        <p>+971 50 314 3702</p>
      </div>

      <div className="info-box">
        <h5>✉️ Email Us</h5>
        <p>info@noviouniform.com</p>
      </div>
    </div>

    {/* Right Side - Form */}
    <div className="col-lg-7">
      <div className="contact-form p-4 shadow-lg">
        <h3 className="mb-4">Send Us a Message</h3>
        <form 
          action="https://formsubmit.co/info@noviouniform.com" 
          method="POST"
        >
          <div className="mb-3">
            <label>Your Name</label>
            <input type="text" name="name" required />
          </div>
          <div className="mb-3">
            <label>Your Email</label>
            <input type="email" name="email" required />
          </div>
          <div className="mb-3">
            <label>Subject</label>
            <input type="text" name="subject" required />
          </div>
          <div className="mb-3">
            <label>Message</label>
            <textarea name="message" rows="4" required></textarea>
          </div>
          <button 
            type="submit" 
            className="btn-submit"
            style={{ 
              background: "#48A6A7", 
              color: "#F2EFE7", 
              fontWeight: "600", 
              padding: "12px 30px", 
              borderRadius: "50px", 
              transition: "transform 0.3s ease" 
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            Get in Touch
          </button>
        </form>
      </div>
    </div>
  </div>

  {/* Map Section */}
  <div className="row mt-5">
    <div className="col-12">
      <div className="map-container shadow-lg">
        <iframe
          loading="lazy"
          src="https://maps.google.com/maps?q=Farid%20Building%2C%20Shop%20No.9%20Mowaihat%203%20-%20Ajman%20-%20United%20Arab%20Emirates&amp;t=m&amp;z=14&amp;output=embed&amp;iwloc=near"
          title="Farid Building, Shop No.9 Mowaihat 3 - Ajman - United Arab Emirates"
          aria-label="Farid Building, Shop No.9 Mowaihat 3 - Ajman - United Arab Emirates"
        ></iframe>
      </div>
    </div>
  </div>
</div>



    </>
  );
}

export default Home;
