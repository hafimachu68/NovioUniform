import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import "./experience.css";

function Experience() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Why choose Novio Uniform Supplier in UAE?",
      answer:
        "We provide high-quality, ready-to-wear and made-to-measure uniforms for corporate, hospitality, healthcare, and schools. Every piece is tailored to reflect durability, comfort, and brand identity."
    },
    {
      question: "What makes Novio stand out from competitors?",
      answer:
        "Unlike many suppliers, we manage every step in-house — from fabric procurement to designing, embroidery, and sewing. This ensures unmatched quality, value for money, and consistency."
    },
    {
      question: "Do you provide uniforms outside the UAE?",
      answer:
        "Yes! Apart from serving Dubai, Abu Dhabi, Sharjah, and Ajman, we also export to GCC countries, Africa, and other international markets."
    }
  ];

  return (
    <section className="experience-section">
      <div className="experience-box">
        <h2 className="experience-title">
          Experience Unmatched Quality, Stitch by Stitch
        </h2>
        <p className="experience-desc">
          Novio Uniform Supplier is a reliable supplier of uniforms in Dubai,
          delivering the best and highest quality uniforms across the UAE. We
          specialize in ready-to-wear and made-to-measure uniforms for industries
          from government and education to corporate and hospitality.
        </p>
        <p className="experience-desc">
          From embroidery on school uniforms to complex corporate printing, our
          craftsmanship ensures perfection at every step. We handle everything
          in-house — from fabric selection to sewing — right here in the UAE.
        </p>
        <p className="experience-desc">
          Whether it’s professional chef jackets, trendy school uniforms, or
          sophisticated hotel wear, Novio Uniforms caters to all. We are trusted
          across the UAE and also supply to GCC, Africa, and international
          markets.
        </p>

        {/* FAQ Section */}
        <div className="faq-container">
          <h3 className="faq-title">Why Choose Novio Uniforms?</h3>
          {faqs.map((item, idx) => (
            <div
              key={idx}
              className={`faq-item ${activeIndex === idx ? "active" : ""}`}
              onClick={() => toggleFAQ(idx)}
            >
              <div className="faq-question">
                <FaPlus className="faq-icon" />
                <span>{item.question}</span>
              </div>
              {activeIndex === idx && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
