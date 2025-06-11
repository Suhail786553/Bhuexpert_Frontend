"use client";

import { ReactElement } from "react";
import Image from "next/image";
import {
  BsBoxes,
  BsShieldCheck,
  BsTools,
  BsGearWideConnected,
  BsTagFill,
} from "react-icons/bs";

/* -------------------------------------------------------------------------- */
/*  DATA                                                                      */
/* -------------------------------------------------------------------------- */
type Feature = {
  icon: ReactElement;
  heading: string;
  desc: string;
};

const FEATURES: Feature[] = [
  {
    icon: <BsBoxes className="text-3xl text-[#0043c6]" />,
    heading: "All-in-One Lifting Solutions",
    desc: "From rope hoists and goods lifts to overhead cranes and pool lifts, we supply a full range of certified equipment under one roof.",
  },
  {
    icon: <BsShieldCheck className="text-3xl text-[#0043c6]" />,
    heading: "Certified Safety & Quality",
    desc: "Every product meets CE/ISO standards and undergoes rigorous in-house testing to guarantee dependable, safe operation.",
  },
  {
    icon: <BsGearWideConnected className="text-3xl text-[#0043c6]" />,
    heading: "Custom Design & Fabrication",
    desc: "We tailor lifts and cranes to your exact site requirements, delivering bespoke layouts, trims, and load capacities.",
  },
  {
    icon: <BsTools className="text-3xl text-[#0043c6]" />,
    heading: "Full Service & Maintenance",
    desc: "Nationwide installation, preventive maintenance, and 24/7 technical support keep your systems running at peak performance.",
  },
  {
    icon: <BsTagFill className="text-3xl text-[#0043c6]" />,
    heading: "Competitive Turnkey Pricing",
    desc: "Transparent quotations and flexible packages provide exceptional value without hidden costs or compromise on quality.",
  },
];


/* -------------------------------------------------------------------------- */
/*  COMPONENT                                                                 */
/* -------------------------------------------------------------------------- */
export default function WhyChoose() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-20">
      {/* Heading ------------------------------------------------------------ */}
      <h2 className="text-center text-3xl md:text-5xl font-extrabold">
        Why Choose EleSpec Elevator
      </h2>

      {/* Content grid ------------------------------------------------------- */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Feature list */}
        <ul className="space-y-12 lg:col-span-7">
          {FEATURES.map(({ icon, heading, desc }) => (
            <li key={heading} className="flex gap-6">
              {/* Blue line */}
              <span className="hidden sm:block w-1 bg-[#0043c6] rounded" />
              {/* Icon + Text */}
              <div className="flex-shrink-0">{icon}</div>
              <div>
                <h4 className="text-xl md:text-2xl font-semibold">
                  {heading}
                </h4>
                <p className="mt-1 text-gray-700 leading-relaxed">{desc}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Image */}
        <div className="lg:col-span-5">
  <div className="h-[550px] md:h-[650px] lg:h-[500px]">
    <Image
      src="https://aoyamalifts.com.my/wp-content/uploads/2025/02/AOYAMA-ELEVATOR-MALAYSIA-INTRO-1.png"
      alt="Elegant home elevator"
      width={800}
      height={900}
      className="rounded-lg w-full h-full object-cover shadow"
      priority
    />
  </div>
</div>

      </div>
    </section>
  );
}
