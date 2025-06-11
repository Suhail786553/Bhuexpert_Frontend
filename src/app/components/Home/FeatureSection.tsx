"use client";

import React from "react";
import { FaCogs, FaHome, FaShieldAlt, FaBolt } from "react-icons/fa";

const features = [
  {
    icon: <FaCogs className="text-white text-3xl" />,
    title: "Precision‑Engineered Reliability",
    description:
      "Built on decades of Japanese manufacturing excellence, our systems deliver ultra‑smooth, quiet, and dependable vertical movement.",
  },
  {
    icon: <FaHome className="text-white text-3xl" />,
    title: "Custom Home Elevator Solutions",
    description:
      "From compact residential units to bespoke designs, we tailor every elevator to seamlessly match your home’s layout and aesthetic.",
  },
  {
    icon: <FaShieldAlt className="text-white text-3xl" />,
    title: "Safety You Can Trust",
    description:
      "Each elevator is rigorously tested and certified to the highest safety standards, giving you peace of mind in every ride.",
  },
  {
    icon: <FaBolt className="text-white text-3xl" />,
    title: "Smart & Energy‑Efficient",
    description:
      "Advanced automation optimizes energy use, reduces heat & wear, and delivers eco‑friendly performance round the clock.",
  },
];
const FeaturesSection = () => {
    return (
        <section className="bg-[#f5f5f5] py-16 px-6 md:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                {features.map((feature, index) => (
                    <div key={index} className="flex flex-col items-center">
                        <div className="bg-[#003da5] rounded-full p-5 mb-4">
                            {feature.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-[#1D1E20] mb-2">
                            {feature.title}
                        </h3>
                        <p className="text-[#1D1E20] text-base">{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturesSection;
