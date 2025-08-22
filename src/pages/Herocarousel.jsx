import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Backgrounds
import hospital from "../images/Hospital-Bg.jpeg";
import safteybg from "../images/saftey-bg.jpeg";
import securitybg from "../images/security-bg.jpg";
import corporatebg from "../images/corporate-bg.jpeg";
import footballbg from "../images/football-bg.jpeg";
import deliverybg from "../images/delivery-bg.jpg";

// People
import doctor from "../images/nurse.jpg";
import saftey from "../images/saftey.jpg";
import security from "../images/security.png";
import corporate from "../images/corporate.jpg";
import football from "../images/football.jpg";
import delivery from "../images/delivery.jpg";

const slides = [
  {
    bg: hospital,
    person: doctor,
    title: "Healthcare Uniforms",
    subtitle: "Comfortable, Durable & Stylish",
    personAnimation: { x: -100 },
    buttons: [
      { text: "Learn More", link: "/about", variant: "light" },
      { text: "Get Quote", link: "/contact", variant: "outline-light" },
    ],
  },
  {
    bg: safteybg,
    person: saftey,
    title: "Safety & Industrial Uniforms",
    subtitle: "Protective Gear for Every Workplace",
    personAnimation: { y: 100 },
    buttons: [
      { text: "Learn More", link: "/about", variant: "light" },
      { text: "Get Quote", link: "/contact", variant: "outline-light" },
    ],
  },
  {
    bg: securitybg,
    person: security,
    title: "Security Uniforms",
    subtitle: "Professional & Recognizable Apparel",
    personAnimation: { x: 100 },
    buttons: [
      { text: "Learn More", link: "/about", variant: "light" },
      { text: "Get Quote", link: "/contact", variant: "outline-light" },
    ],
  },
  {
    bg: corporatebg,
    person: corporate,
    title: "Corporate & Hospitality Uniforms",
    subtitle: "Elegant Uniforms for a Professional Look",
    personAnimation: { y: 100 },
    buttons: [
      { text: "Learn More", link: "/about", variant: "light" },
      { text: "Get Quote", link: "/contact", variant: "outline-light" },
    ],
  },
  {
    bg: footballbg,
    person: football,
    title: "Sports & Team Uniforms",
    subtitle: "Performance-Driven & Stylish Kits",
    personAnimation: { x: -100 },
    buttons: [
      { text: "Learn More", link: "/about", variant: "light" },
      { text: "Get Quote", link: "/contact", variant: "outline-light" },
    ],
  },
  {
    bg: deliverybg,
    person: delivery,
    title: "Delivery & Logistics Uniforms",
    subtitle: "Comfortable & Branded Apparel for Staff",
    personAnimation: { x: 100 },
    buttons: [
      { text: "Learn More", link: "/about", variant: "light" },
      { text: "Get Quote", link: "/contact", variant: "outline-light" },
    ],
  },
];

function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 2000); // 2 seconds per slide
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-carousel position-relative overflow-hidden">
      <AnimatePresence initial={false}>
        {slides.map((slide, i) =>
          i === index ? (
            <motion.div
              key={i}
              className="carousel-slide position-absolute w-100 h-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              {/* Background */}
              <motion.img
                src={slide.bg}
                alt={slide.title}
                className="w-100 h-100 hero-bg"
                initial={{ scale: 1 }}
                animate={{ scale: 1.05 }}
                transition={{ duration: 5 }}
              />

              {/* Person image */}
              {slide.person && (
                <motion.img
                  src={slide.person}
                  alt="Person"
                  className="carousel-person"
                  initial={{ ...slide.personAnimation, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1 }}
                />
              )}

              {/* Content overlay */}
              <div className="carousel-caption">
                <motion.h1
                  className="carousel-title"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  className="carousel-subtitle"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  {slide.subtitle}
                </motion.p>
                <motion.div
                  className="carousel-buttons"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  {slide.buttons.map((btn, idx) => (
                    <Link
                      key={idx}
                      to={btn.link}
                      className={`btn btn-${btn.variant} me-2 mb-2`}
                    >
                      {btn.text}
                    </Link>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {/* Indicators */}
      <div className="carousel-indicators position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`mx-1 ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      {/* Navigation buttons */}
      <div className="carousel-controls d-flex justify-content-center mt-3">
        <button
          className="btn btn-dark me-2"
          onClick={() =>
            setIndex((prev) => (prev - 1 + slides.length) % slides.length)
          }
        >
          ‹
        </button>
        <button
          className="btn btn-dark"
          onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default HeroCarousel;
