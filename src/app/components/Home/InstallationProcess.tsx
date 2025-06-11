"use client";

import Image from "next/image";
import React from "react";

type Item = {
  title: string;
  img: string;
  desc: string;
};

const ITEMS: Item[] = [
  {
    title: "Rope Hoists",
    img: "https://ele-spec.com/wp-content/uploads/2021/12/Rope-Wire-Hoists.jpg",
    desc: "Durable rope hoists for reliable and efficient lifting in industrial environments.",
  },
  {
    title: "Goods Lift",
    img: "https://ele-spec.com/wp-content/uploads/2021/12/goods-lift.jpg",
    desc: "Heavy-duty lifts designed for transporting goods safely between floors.",
  },
  {
    title: "Overhead Crane",
    img: "https://ele-spec.com/wp-content/uploads/2021/12/ASF-OH-Crane-worker-1024x977.jpeg",
    desc: "Robust overhead cranes engineered for smooth handling of large loads.",
  },
  {
    title: "Pool Lift",
    img: "https://ele-spec.com/wp-content/uploads/2023/01/Pool-lifts.jpg",
    desc: "Assistive pool lifts for safe and comfortable access to swimming pools.",
  },
  {
    title: "Home Lift",
    img: "https://ele-spec.com/wp-content/uploads/2021/12/home-lift1.jpg",
    desc: "Stylish and compact lifts perfect for multi-level residential homes.",
  },
  {
    title: "Wheelchair Lift",
    img: "https://ele-spec.com/wp-content/uploads/2021/12/inclined-stair-lift-copy.jpg",
    desc: "Accessibility lifts tailored for seamless mobility in stair areas.",
  },
];

export default function LiftingEquipment() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-20">
      {/* Heading */}
      <h2 className="text-3xl text-center md:text-5xl font-extrabold">
        WE SUPPLY &amp; INSTALL
      </h2>
      <h3 className="mt-2 text-2xl text-center md:text-3xl font-script text-[#00a6c9]">
        Quality lifting equipment
      </h3>

      {/* Items */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
        {ITEMS.map(({ title, img, desc }) => (
          <article
            key={title}
            className="flex flex-col items-center text-center space-y-4"
          >
            <Image
              src={img}
              alt={title}
              width={200}
              height={200}
              className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full object-cover shadow-md"
            />
            <h4 className="text-lg md:text-xl font-semibold uppercase tracking-wide">
              {title}
            </h4>
            <p className="text-sm text-gray-600 max-w-xs">{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
