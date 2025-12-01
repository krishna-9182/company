import React from "react";
import "./Portfolio.css"; 

import rudraImg from "../images/rudra.png";
import vyshnaviImg from "../images/vyshnavi.png";
import indrakshiImg from "../images/indrakshi.png";
import ayyappaImg from "../images/ayyappa.png"; 
import spicedelight from "../images/spicedelight.png";


export default function Portfolio() {
  const projects = [
    {
      name: "Rudra Advertisements",
      img: rudraImg,
      link: "https://rudraadvertisements.co.in/",
    },
    {
      name: "Vyshnavi Hospitals",
      img: vyshnaviImg,
      link: "https://vyshnavihospitals.netlify.app/",
    },
    {
      name: "Indrakshi Travels",
      img: indrakshiImg,
      link: "https://indrakshitravels.com/",
    },
    {
      name: "Ayyappa Chinmudra Trust",
      img: ayyappaImg,
      link: "https://akhilabharathaayyappachinmudrasevatrust.org/",
    },
    {
      name: "Spicedelight Restaurent",
      img: spicedelight,
      link: "https://spicedelight1.netlify.app/",
    },
  ];

  const duplicated = [...projects, ...projects];

  return (
    <section className="portfolio">
      <h2>Our Work</h2>

      <div className="scroll-container">
        <div className="scroll-content">
          {duplicated.map((p, i) => (
            <a
              key={i}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card"
            >
              <img src={p.img} alt={p.name} />
              <p>{p.name}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
