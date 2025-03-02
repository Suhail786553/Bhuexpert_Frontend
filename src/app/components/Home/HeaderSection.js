"use client";
import React from "react";
import { Typewriter } from "react-simple-typewriter";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { useCallback } from "react";
import Link from "next/link";

const ParticlesBackground = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const particlesLoaded = useCallback(async (container) => {
    await console.log(container);
  }, []);

  return (
    <div className="absolute inset-0 -z-10">
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          particles: {
            number: {
              value: 50,
              density: {
                enable: true,
                value_area: 800,
              },
            },
            color: {
              value: "#1e293b",
            },
            shape: {
              type: "circle",
            },
            opacity: {
              value: 0.5,
              random: true,
            },
            size: {
              value: 3,
              random: true,
            },
            move: {
              enable: true,
              speed: 2,
              direction: "none",
              random: true,
              straight: false,
              out_mode: "out",
              bounce: false,
              rotate: {
                x: 600,
                y: 1200
              }
            },
            rotate: {
              value: {
                min: 0,
                max: 360
              },
              animation: {
                enable: true,
                speed: 60,
                sync: false
              }
            },
          },
          interactivity: {
            events: {
              onhover: {
                enable: true,
                mode: "grab",
              },
              onclick: {
                enable: true,
                mode: "bubble",
              },
            },
            modes: {
              grab: {
                distance: 200,
                line_linked: {
                  opacity: 0.3,
                },
              },
              bubble: {
                size: 6,
                distance: 200,
              },
            },
          },
          retina_detect: true,
        }}
      />
    </div>
  );
};

const Header = () => {
  return (
    <header className="relative flex flex-col lg:flex-row items-center justify-between px-8 lg:px-36 lg:py-40 bg-white overflow-hidden">
      {/* Particles Background */}
      <ParticlesBackground />

      {/* Rest of your existing code */}
      <div className="text-center lg:text-left lg:w-1/2 z-10">
        <h2 className="text-4xl lg:text-5xl font-bold text-black">
          Launch Your Tech Career with{" "}
          <span className="bg-gradient-to-r from-blue-600 to-blue-300 bg-clip-text text-transparent">
            <Typewriter
              words={["Hands-On Internships", "Real-World Experience", "Career Growth"]}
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
          Join industry-leading programs designed for<br/> Engineering & CS students.
        </p>
        <Link href="/apply"><button className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-300 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow text-lg font-semibold">
          Apply Now
        </button></Link>
      </div>

      {/* Images Section */}
      <div className="relative flex gap-2 lg:gap-6 mt-10 lg:mt-0 lg:w-1/2 justify-center lg:ml-24 z-10">
        <div className="relative w-48 lg:w-60 h-60 lg:h-72 rounded-2xl overflow-hidden shadow-xl hover:transform hover:scale-105 transition-transform">
          <img
            src="https://www.codealpha.tech/img/hero-banner-1.jpg"
            alt="Student"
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
