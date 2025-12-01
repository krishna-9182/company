import React, { useState } from "react";
import "./Services.css";

// Import your service images
import webDesignImg from "../images/web-design.jpg";
import webDevImg from "../images/web-development.jpg";
import brandingImg from "../images/branding.jpg";
import seoImg from "../images/seo.jpg";
import appDevImg from "../images/app-development.jpg";
import cloudImg from "../images/cloud1.jpg";

export default function Services() {
  const services = [
    { title: "Web Design", image: webDesignImg },
    { title: "Web Development", image: webDevImg },
    { title: "Branding", image: brandingImg },
    { title: "SEO Optimization", image: seoImg },
    { title: "App Development", image: appDevImg },
    { title: "Cloud Deployment", image: cloudImg }
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    if (index < services.length - 3) setIndex(index + 3);
  };

  const prevSlide = () => {
    if (index > 0) setIndex(index - 3);
  };

  return (
    <section className="services">
      <h2>Our Services</h2>

      <div className="slider-container">
        {/* LEFT ARROW */}
        <button
          className="arrow-btn left-arrow"
          onClick={prevSlide}
          disabled={index === 0}
        >
          &#10094;
        </button>

        {/* Cards */}
        <div className="slider-wrapper">
          {services.slice(index, index + 3).map((s) => (
            <div className="card" key={s.title}>
              <img src={s.image} alt={s.title} className="service-image" />
              <h3>{s.title}</h3>
            </div>
          ))}
        </div>

        {/* RIGHT ARROW */}
        <button
          className="arrow-btn right-arrow"
          onClick={nextSlide}
          disabled={index >= services.length - 3}
        >
          &#10095;
        </button>
      </div>
    </section>
  );
}
