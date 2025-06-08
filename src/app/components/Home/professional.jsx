"use client";
import React from "react";

const HeroSection = () => {
  return (
    <>
      <section className="bg-white px-6 lg:px-32 py-16 relative">
        {/* Star Cluster SVG */}
        <div className="absolute left-1/2 -translate-x-1/2 top-24 lg:top-12 z-0">
          <img
            src="https://landingsite-static-web-images.s3.us-east-2.amazonaws.com/template10/four-angle-star.svg"
            alt="Decorative SVG"
            className="w-10 lg:w-20 h-auto text-yellow-400 animate-pulse"
          />
        </div>

        {/* Heading */}
        <div className="relative flex flex-col lg:flex-row items-center justify-between z-10">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-black leading-[1.4] lg:leading-[1.4]">
            Unlock <span className="relative">
              Professional
              <img
                src="https://landingsite-static-web-images.s3.us-east-2.amazonaws.com/template10/double-line.svg"
                alt="Decorative SVG"
                className="absolute -bottom-6 left-0 w-full h-12 text-yellow-400"

              />
            </span>
            <br />
            Success with <span className="text-blue-500">AtlanAI</span>
          </h1>

          <p className="mt-4 text-gray-600 max-w-xl">
            AtlanAI bridges the gap between academic theories and real-world applications by offering computer science and engineering students unparalleled internship opportunities. Engage with live industry projects led by seasoned Tier 1 mentors who provide guidance and expertise, ensuring that you acquire the skills necessary to thrive in your career. Our comprehensive support includes job readiness guidance and recognized internship certificates, all tailored to elevate your professional journey.
          </p>
        </div>

        {/* Decorative Arrow SVG */}
        <div className="relative mt-6 lg:mt-0">
          <img
            src="https://landingsite-static-web-images.s3.us-east-2.amazonaws.com/template10/green-curve-shape.svg"
            alt="Decorative SVG"
            className="w-24 lg:w-32 absolute -top-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-20 lg:top-[-80]"
          />
        </div>
      </section>
      <section>
        <div className="relative w-full bg-[#FCFBF9] py-10 px-4 flex justify-center">
          <div className="grid grid-cols-3 grid-rows-3 gap-2 w-[100%] max-w-5xl">
            {/* Top Left Image */}
            <div className="rounded-lg overflow-hidden col-span-1 row-span-1">
              <img
                src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/38590b1b-96dd-46d8-5856-ff8fdb6ec100/public"
                alt="server"
                className="w-full h-full object-cover"
              />
            </div>

            {/* First Stats Box */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white p-6 rounded-lg flex flex-col justify-center col-span-1 row-span-1">
              <h2 className="text-2xl font-bold">1,000+</h2>
              <p className="text-sm">Internships Completed Successfully</p>
            </div>

            {/* Top Right Image */}
            <div className="rounded-lg overflow-hidden col-span-1 row-span-1">
              <img
                src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/38590b1b-96dd-46d8-5856-ff8fdb6ec100/public"
                alt="server"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Center Image */}
            <div className="rounded-lg overflow-hidden col-span-1 row-span-1">
              <img
                src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/38590b1b-96dd-46d8-5856-ff8fdb6ec100/public"
                alt="server"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Second Stats Box */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white p-6 rounded-lg flex flex-col justify-center col-span-1 row-span-1">
              <h2 className="text-2xl font-bold">500+</h2>
              <p className="text-sm">Partner Companies Collaborating</p>
            </div>

            {/* Center Right Image */}
            <div className="rounded-lg overflow-hidden col-span-1 row-span-1">
              <img
                src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/38590b1b-96dd-46d8-5856-ff8fdb6ec100/public"
                alt="server"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Bottom Left Image */}
            <div className="rounded-lg overflow-hidden col-span-1 row-span-1">
              <img
                src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/38590b1b-96dd-46d8-5856-ff8fdb6ec100/public"
                alt="server"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Third Stats Box */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white p-6 rounded-lg flex flex-col justify-center col-span-1 row-span-1">
              <h2 className="text-2xl font-bold">10+</h2>
              <p className="text-sm">States with Active Internships</p>
            </div>

            {/* Bottom Right Image */}
            <div className="rounded-lg overflow-hidden col-span-1 row-span-1">
              <img
                src="https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/38590b1b-96dd-46d8-5856-ff8fdb6ec100/public"
                alt="server"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Decorative Element */}
          <div className="absolute top-10 left-20">
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFA500"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="2" x2="12" y2="6"></line>
              <line x1="2" y1="12" x2="6" y2="12"></line>
              <line x1="12" y1="18" x2="12" y2="22"></line>
              <line x1="18" y1="12" x2="22" y2="12"></line>
            </svg>
          </div>
        </div>
      </section>
    </>
  );
};
export default HeroSection;
