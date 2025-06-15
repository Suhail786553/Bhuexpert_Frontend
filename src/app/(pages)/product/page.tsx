import React from "react";
import Image from "next/image";

const products = [
  {
    title: "Lifting Hoists",
    image: "https://ele-spec.com/wp-content/uploads/2021/12/Chain-Hoists.jpg",
    description:
      "Our wire-rope and chain hoists are built with high-end components and designed for long-lasting use. We offer options with disc brakes or tapered motors to match your project requirements.",
  },
  {
    title: "Goods Lift",
    image: "https://ele-spec.com/wp-content/uploads/2021/12/goods-lift.jpg",
    description:
      "We provide custom-built goods lifts designed in-house, available in multiple configurations to meet unique site demands. Perfect for varied installation settings.",
  },
  {
    title: "Overhead Crane",
    image: "https://ele-spec.com/wp-content/uploads/2021/12/ASF-OH-Crane1.jpeg",
    description:
      "Our selection of overhead bridge cranes is ideal for workshops and warehouses. With add-ons like hoists, hooks, and magnets, we tailor solutions to your load needs.",
  },
  {
    title: "Home Lift",
    image: "https://ele-spec.com/wp-content/uploads/2021/12/home-lift1.jpg",
    description:
      "Compact and efficient, our home lifts assist elderly and differently-abled individuals in navigating floors with ease. Stylish, space-saving, and reliable.",
  },
  {
    title: "Wheelchair Lift",
    image: "https://ele-spec.com/wp-content/uploads/2021/12/inclined-stair-lift-copy.jpg",
    description:
      "An ideal solution for accessibility, our inclined and platform lifts fit residential or workplace needs based on feasibility and practical application.",
  },
  {
    title: "Solar Heating",
    image: "https://ele-spec.com/wp-content/uploads/2021/12/ASF-Solar-Systems.jpeg",
    description:
      "We install energy-efficient solar water heating systems after thorough site evaluations, making your space more eco-friendly and cost-effective.",
  },
  {
    title: "Access Control",
    image: "https://ele-spec.com/wp-content/uploads/2021/12/ASF-Acc-Contr-Card-1536x1485.jpeg",
    description:
      "We supply access control systems including card readers and barriers to secure premises. Customizable per organizational needs and space constraints.",
  },
  {
    title: "Vaults & Safes",
    image: "https://ele-spec.com/wp-content/uploads/2021/12/ASF-VaultSafe.jpeg",
    description:
      "From personal safes to large vault doors, we offer installation and supply for various grades and security requirements, in partnership with trusted brands.",
  },
];

export default function ProductPage() {
  return (
    <>
      <div className="bg-blue-900 text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Product</h1>
          <p className="text-sm">Home &gt; Product</p>
        </div>
      </div>
      <section className="py-20 px-6 md:px-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#003DA5]">Our Products</h2>
          <p className="text-[#176BE0] text-xl mt-3 font-medium">
            Delivering quality. Engineered for excellence.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition duration-300 flex flex-col items-center text-center border border-gray-100 hover:border-[#176BE0]/40"
            >
              <div className="rounded-full overflow-hidden w-36 h-36 mb-4 border-[1px] border-[#003DA5] shadow-md">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={144}
                  height={144}
                  className="object-cover w-full h-full" />
              </div>
              <h3 className="text-xl font-semibold text-[#003DA5] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section></>
  );
}
