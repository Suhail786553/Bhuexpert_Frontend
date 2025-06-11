"use client";

import React from "react";

export default function FreeConsultation() {
  const whatsappLink = "https://wa.me/911234567890?text=Hi%2C%20I%20am%20interested%20in%20elevator%20consultation.";

  return (
    <section className="bg-[#0033a0] text-white text-center py-16 px-4">
      <h4 className="text-lg md:text-xl font-medium mb-2">
        Not Sure Which Elevator Fits Your Home?
      </h4>
      <h2 className="text-3xl md:text-5xl font-bold mb-6">
        Get a Free Consultation today!
      </h2>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm md:text-base rounded-md transition-all duration-300"
      >
        Book Your Consultation Now!
      </a>
    </section>
  );
}
