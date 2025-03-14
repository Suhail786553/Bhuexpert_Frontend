"use client";
import React from "react";
import { Typewriter } from "react-simple-typewriter";
import Link from "next/link";

const Header = () => {
  return (
    <header className="relative flex flex-col lg:flex-row items-center justify-between px-8 lg:px-36 lg:py-24 overflow-hidden">
      {/* Large Background SVG */}
      <div className="absolute inset-0 -z-20">
        {/* <svg
          className="absolute bottom-32 left-0 w-full h-auto"
          viewBox="0 0 1440 320"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#ADD8E6"
            d="M0,192L48,165.3C96,139,192,85,288,96C384,107,480,181,576,213.3C672,245,768,235,864,218.7C960,203,1056,181,1152,181.3C1248,181,1344,203,1392,213.3L1440,224V0H1392C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0H0Z"
          />
        </svg> */}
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

      {/* <svg
        className="absolute top-1/3 right-20 w-16 h-16 text-blue-300 -z-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="10"></circle>
      </svg> */}

      {/* Text Section */}
      <div className="text-center lg:mb-12 lg:text-left lg:w-1/2 z-10">
        <h2 className="text-4xl lg:text-5xl font-bold text-black leading-[1.4] lg:leading-[1.4]">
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
        </h2>
        <p className="mt-4 text-gray-600 text-lg">
          Transform your academic learning into practical skills through live industry projects guided by Tier 1 mentors. Gain invaluable insights
          <br />
          and experience that sets you apart in the competitive job market.
        </p>
        <Link href="/apply">
          <button className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-300 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow text-lg font-semibold">
            Get Started Today
          </button>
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
