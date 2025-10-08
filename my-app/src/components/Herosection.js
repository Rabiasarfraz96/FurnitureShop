import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Herosection.css";

export default function HeroSection() {
  const [hero, setHero] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8000/api/hero")
      .then((res) => setHero(res.data))
      .catch((err) => console.error("Hero load error:", err));
  }, []);

  if (!hero) return null;

  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${hero.background_image})` }}
    >
      <div className="overlay">
        <h4>{hero.welcome}</h4>
        <h1>{hero.title}</h1>
        <p>{hero.description}</p>
        <button className="btn-buy">{hero.button_text}</button>
      </div>
    </section>
  );
}
