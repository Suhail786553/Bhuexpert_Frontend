"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaUsers } from "react-icons/fa";
import React from "react";
import Button from "../common/Button";

type Tab = {
  label: string;
  imgSrc: string;
  body: React.ReactNode;
};

const TABS: Tab[] = [
  {
    label: "Our Products",
    imgSrc: "https://ele-spec.com/wp-content/uploads/2021/12/Rope-Wire-Hoists.jpg",
    body: (
      <>
        <p className="text-lg leading-relaxed">
          Ele‑Spec supplies a full range of lifting equipment: rope and chain
          hoists, goods lifts, overhead cranes, pool lifts, home lifts, and
          wheelchair-access systems — all engineered for quality and longevity.
        </p>
        <h4 className="mt-6 text-xl font-semibold text-[#0043c6]">
          Explore Our Catalog
        </h4>
        <ul className="mt-2 ml-5 list-disc space-y-1 text-lg">
          <li>Rope &amp; Chain Hoists</li>
          <li>Goods Lifts</li>
          <li>Overhead Cranes</li>
          <li>Pool &amp; Home Lifts</li>
          <li>Wheelchair Accessibility Lifts</li>
        </ul>
        <Link href="/products" >
          <Button onClick>View All Products</Button>
        </Link>
      </>
    ),
  },
  {
    label: "Trusted Quality",
    imgSrc: "https://ele-spec.com/wp-content/uploads/2021/12/goods-lift.jpg",
    body: (
      <>
        <p className="text-lg leading-relaxed">
          We stand behind every system we deliver, certified to international
          standards with exceptional warranties and after‑sales support.
        </p>
        <div className="mt-6 space-y-4">
          {[
            {
              title: "Certified Excellence",
              desc: "All equipment meets CE/ISO standards and undergoes rigorous testing.",
            },
            {
              title: "Built to Last",
              desc: "Durable components and planetary gearboxes ensure longevity.",
            },
            {
              title: "Complete Support",
              desc: "Nationwide installation, maintenance, and technical service.",
            },
          ].map(({ title, desc }) => (
            <div key={title}>
              <h5 className="font-semibold text-[#0043c6]">{title}</h5>
              <p className="text-lg">{desc}</p>
            </div>
          ))}
        </div>
        <Link href="/about">
          <Button onClick>Learn More</Button>
        </Link>
      </>
    ),
  },
  {
    label: "Project Showcase",
    imgSrc: "https://ele-spec.com/wp-content/uploads/2021/12/ASF-OH-Crane-worker-1024x977.jpeg",
    body: (
      <>
        <p className="text-lg leading-relaxed">
          Explore a selection of our successful installations—from warehouses to
          residential buildings and leisure facilities—showing our range and
          capability in real-world settings.
        </p>
        <Link href="/projects">
          <Button onClick>View Projects</Button>
        </Link>
      </>
    ),
  },
  {
    label: "Get In Touch",
    imgSrc: "https://ele-spec.com/wp-content/uploads/2023/01/Pool-lifts.jpg",
    body: (
      <>
        <p className="text-lg leading-relaxed">
          Ready to consult or receive a quote? Our friendly team is here to
          assist—whether you are sourcing equipment, installation, or service
          planning.
        </p>
        <Link href="/contact">
          <Button onClick>Contact Us</Button>
        </Link>
      </>
    ),
  },
];


export default function AboutTabs() {
  const [active, setActive] = useState(0);

  const { imgSrc, body } = TABS[active];

  return (
    <section className="w-full py-16 px-6 md:px-12 lg:px-20">
  {/* Heading */}
  <h2 className="text-3xl md:text-5xl font-extrabold text-center">
    Welcome To EleSpec Elevator
  </h2>

  {/* Tabs */}
  <div className="mt-10 flex flex-col md:flex-row justify-center md:justify-start gap-8 md:gap-12">
    {TABS.map((tab, idx) => (
      <button
        key={tab.label}
        onClick={() => setActive(idx)}
        className={`group inline-flex items-center gap-2 pb-2 text-lg font-semibold relative ${
          active === idx ? "text-[#0043c6]" : "text-gray-600 hover:text-[#0043c6]"
        }`}
      >
        <FaUsers
          className={`h-4 w-4 ${
            active === idx ? "text-[#0043c6]" : "text-gray-500"
          }`}
        />
        {tab.label}
        <span
          className={`absolute -bottom-0.5 left-0 h-[3px] w-full transition-all ${
            active === idx ? "bg-[#0043c6]" : "bg-transparent"
          }`}
        />
      </button>
    ))}
  </div>

  {/* Main grid */}
  <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
    {/* Image */}
    {/* Image */}
<div className="lg:col-span-3 flex justify-center items-center">
  <div className="w-full h-[400px] max-w-[300px]">
    <Image
      src={imgSrc}
      alt={TABS[active].label}
      width={300}
      height={400}
      className="rounded-2xl w-full h-full object-cover"
      priority
    />
  </div>
</div>

{/* Body */}
<div className="lg:col-span-6 flex flex-col justify-center space-y-6">
  {body}
</div>


    {/* Side Card */}
    <aside className="lg:col-span-3 bg-[#f3f4f6] p-10 rounded-lg text-center flex flex-col justify-between space-y-6">
      <Image
        src="https://aoyamalifts.com.my/wp-content/uploads/2025/02/AOYAMA-LIFT-USER-e1740306254375.webp"
        alt="Sales Expert"
        width={160}
        height={160}
        className="mx-auto rounded-full object-cover"
      />
      <div className="space-y-3">
        <h3 className="text-2xl font-semibold text-[#0043c6]">Sales Expert</h3>
        <p className="text-base leading-relaxed text-gray-700">
          Whether you need guidance in choosing the perfect home elevator or
          have any questions, our team is ready to assist you.
        </p>
      </div>
      <Link href="https://wasap.my/60138887476">
        <Button onClick >Contact&nbsp;Now</Button>
      </Link>
    </aside>
  </div>
</section>

  );
}
