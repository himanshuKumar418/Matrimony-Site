import React, { useEffect, useState } from "react";
import "./Hero.css";

function Hero() {
  const images = [
    "/images/img1.jpg",
    "/images/img2.jpg",
    "/images/img3.jpg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        {/* LEFT TEXT */}
        <div className="hero-text">
          <h1>Find Your Perfect Life Partner</h1>
          <p>
            Trusted matrimony service with verified profiles and secure
            matchmaking.
          </p>

          <button className="hero-btn">Get Started</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">
          <img src={images[current]} alt="Couple" />
        </div>
      </div>
    </section>
  );
}

export default Hero;




