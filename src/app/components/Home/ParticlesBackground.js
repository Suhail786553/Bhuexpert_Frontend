"use client"; // Ensures it runs only on the client side
import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesBackground = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: false }, // Ensures it stays inside the section
        background: { color: "transparent" },
        particles: {
          number: { value: 80, density: { enable: true, area: 800 } },
          color: { value: "#2563EB" }, // Blue particles
          shape: { type: "circle" },
          opacity: { value: 0.7, random: true },
          size: { value: 3, random: true },
          links: { enable: true, distance: 120, color: "#2563EB", opacity: 0.6 },
          move: { enable: true, speed: 2, direction: "none", random: false },
        },
      }}
      className="fixed inset-0 w-full h-full z-50"
    />
  );
};

export default ParticlesBackground;
