"use client";
import React from "react";
import { Typewriter } from "react-simple-typewriter";
import Link from "next/link";
import  Button  from "../common/Button";

const Header = () => {
  return (
    <header className="relative flex flex-col lg:flex-row items-center justify-between px-8 lg:px-36 lg:py-24 overflow-hidden">
      {/* Large Background SVG */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://landingsite-static-web-images.s3.us-east-2.amazonaws.com/template10/green-curve-shape.svg"
          alt="Green Curve Shape"
          className="absolute bottom-32 left-80 w-24 h-auto"
        />
      </div>
      {/* Small Decorative SVG Elements */}
      <svg
        className="absolute top-12 left-40 w-12 h-12 text-blue-400 -z-10 animate-spin"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2L2 12h10v10l10-10H12z"></path>
      </svg>

      {/* Text Section */}
      <div className="text-center lg:mb-12 lg:text-left lg:w-1/2 z-10">
        <h1 className="text-4xl lg:text-5xl font-bold text-black leading-[1.4] lg:leading-[1.4]">
          Empower Your Future With Real-World Experience{" "}
          <span className="bg-gradient-to-r from-blue-600 to-blue-300 bg-clip-text text-transparent">
            <Typewriter
              words={["At AtlanAI"]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </span>
        </h1>
        <p className="mt-4 text-gray-600 text-lg">
          Transform your academic learning into practical skills through live industry projects guided by Tier 1 mentors. Gain invaluable insights
          <br />
          and experience that sets you apart in the competitive job market.
        </p>
        <Link href="/apply">
      <Button>
        Get Started Today
      </Button>
      </Link>
      </div>

      {/* Images Section */}
      <div className="relative flex gap-4 lg:gap-6 mt-8 lg:mb-32 lg:w-1/2 justify-center lg:ml-24 z-10">
        <div className="relative w-48 lg:w-60 h-60 lg:h-72 rounded-2xl overflow-hidden shadow-xl hover:transform hover:scale-105 transition-transform">
          <img
            src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/38590b1b-96dd-46d8-5856-ff8fdb6ec100/public"
            alt="Uploaded Reference Image"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative w-48 lg:w-60 h-60 lg:h-72 rounded-2xl overflow-hidden shadow-xl hover:transform hover:scale-105 transition-transform">
          <img
            src="https://www.codealpha.tech/img/hero-banner-2.jpg"
            alt="Developer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
