"use client";
import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Parallax } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaBolt, FaBuilding,FaHome } from "react-icons/fa";

/*
  👉 HOW TO USE
  1. Place the background images (elevator shots) in /public/images.
  2. Import and drop <ElevatorHeroCarousel /> inside your page or layout.
  3. Ensure the global stylesheet (e.g. tailwind.css) includes the Swiper CSS imports above or place them in _app.tsx.
  4. Install deps:
     npm i swiper react-icons
*/

// -----------------------------------------------------------------------------
// SLIDE DATA ------------------------------------------------------------------
// -----------------------------------------------------------------------------

const slides = [
  {
    id: 1,
    title: "Rope & Chain Hoists",
    description:
      "High‑end rope and chain hoists with planetary gearboxes and life‑lubricated bearings—available with disc‑brake or tapered motors.",
    cta: "Explore Hoists",
    href: "/products#hoists",
    icon: <FaBolt className="text-white text-3xl" />,
    image:
      "https://ele-spec.com/wp-content/uploads/2021/12/Rope-Wire-Hoists.jpg",
  },
  {
    id: 2,
    title: "Custom Goods Lifts",
    description:
      "Bespoke goods lifts crafted in‑house with optional trims and configurations, proven across multiple commercial installations.",
    cta: "View Goods Lifts",
    href: "/products#goods-lift",
    icon: <FaBuilding className="text-white text-3xl" />,
    image:
      "https://ele-spec.com/wp-content/uploads/2021/12/goods-lift.jpg",
  },
  {
    id: 3,
    title: "Overhead Bridge Cranes",
    description:
      "Robust overhead cranes for warehouses and workshops, customizable with electric hoists, hooks, magnets—available under top brands.",
    cta: "Discover Cranes",
    href: "/products#overhead-crane",
    icon: <FaBuilding className="text-white text-3xl" />,
    image:
      "https://ele-spec.com/wp-content/uploads/2021/12/ASF-OH-Crane-worker-1024x977.jpeg",
  },
  {
    id: 4,
    title: "Homelifts & Stairlifts",
    description:
      "Compact homelifts for the elderly and wheelchair lifts for staircases—designed for accessibility and easy home installation.",
    cta: "See Home Lifts",
    href: "/products#home-lift",
    icon: <FaHome className="text-white text-3xl" />,
    image:
      "https://ele-spec.com/wp-content/uploads/2021/12/home-lift1.jpg",
  },
  {
    id: 5,
    title: "Pool Lifts",
    description:
      "Easy‑to‑use, CE‑certified hydraulic pool lifts that allow safe independent access to swimming pools with minimal setup.",
    cta: "Shop Pool Lifts",
    href: "/products#pool-lift",
    icon: <FaBolt className="text-white text-3xl" />,
    image:
      "https://ele-spec.com/wp-content/uploads/2023/01/Pool-lifts.jpg",
  },
];

// -----------------------------------------------------------------------------
// COMPONENT -------------------------------------------------------------------
// -----------------------------------------------------------------------------

const ElevatorHeroCarousel = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, Parallax]}
        navigation={{ nextEl: ".hero-next", prevEl: ".hero-prev" }}
        loop
        speed={1200}
        parallax
        autoplay={{ delay: 7000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="h-full"
      >
        {slides.map(({ id, title, description, cta, href, image }) => (
          <SwiperSlide key={id}>
            {/* Background ----------------------------------------------------------------- */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${image})` }}
              data-swiper-parallax="-20%"
            />

            {/* Dark gradient overlay ------------------------------------------------------- */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />

            {/* Content --------------------------------------------------------------------- */}
            <div className="relative z-10 h-full container mx-auto px-6 flex flex-col justify-center">
              <h2
                className="text-4xl lg:pl-24 md:text-6xl font-extrabold leading-tight text-white max-w-xl"
                data-swiper-parallax="-300"
              >
                {title}
              </h2>

              <p
                className="mt-4 lg:pl-24 text-lg md:text-xl max-w-lg text-gray-200"
                data-swiper-parallax="-200"
              >
                {description}
              </p>

              <Link
                href={href}
                className="mt-8 lg:ml-24 inline-block bg-red-600 hover:bg-red-700 transition rounded rounded-xl w-1/2 lg:w-1/6 px-8 py-3 font-medium text-white"
                data-swiper-parallax="-100"
              >
                {cta}
              </Link>
            </div>
          </SwiperSlide>
        ))}

        {/* Navigation buttons ------------------------------------------------------------ */}
        <button className="hero-prev absolute left-4 top-1/2 z-20 -translate-y-1/2 bg-black/40 hover:bg-black/60 backdrop-blur rounded-full p-3">
          <FaChevronLeft className="h-5 w-5 text-white" />
        </button>
        <button className="hero-next absolute right-4 top-1/2 z-20 -translate-y-1/2 bg-black/40 hover:bg-black/60 backdrop-blur rounded-full p-3">
          <FaChevronRight className="h-5 w-5 text-white" />
        </button>
      </Swiper>
    </section>
  );
};

export default ElevatorHeroCarousel;
