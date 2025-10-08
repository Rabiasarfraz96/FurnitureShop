import React from "react";
import HeroTitle from "./HeroTitle";
import HeroSubtitle from "./HeroSubtitle";
import HeroButton from "./HeroButton";

const HeroSection = () => {
  return (
    <section
      className="h-screen flex flex-col justify-center items-center text-center"
      style={{
        backgroundImage: "url('/path-to-your-image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <span className="text-white text-lg mb-2">WELCOME TO OUR</span>
      <HeroTitle />
      <HeroSubtitle />
      <HeroButton />
    </section>
  );
};

export default HeroSection;