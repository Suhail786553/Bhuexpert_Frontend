import React from "react";
import Image from "next/image";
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

const AboutUs = () => {
  return (
    <><section className="w-full font-sans text-[#1D1E20]">
      {/* Page Header */}
      <div className="bg-blue-900 text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">ABOUT US</h1>
          <p className="text-sm">Home &gt; About Us</p>
        </div>
      </div>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
        {/* Left Images */}
        <div className="relative w-full h-full">
          <div className="relative z-10 w-3/4">
            <Image
              src="https://5.imimg.com/data5/KG/CK/GR/SELLER-16283542/electric-lifts-1000x1000.jpg" // Replace with your actual path
              alt="Planning"
              width={400}
              height={400}
              className="w-full h-auto object-cover rounded-md" />
          </div>
          <div className="absolute bottom-[-80px] left-[60%] transform -translate-x-1/2 z-20">
            <Image
              src="https://ele-spec.com/wp-content/uploads/2021/12/inclined-stair-lift-copy.jpg" // Replace with your actual path
              alt="Engineer"
              width={250}
              height={250}
              className="rounded-md border-4 border-white shadow-xl" />
          </div>
        </div>

        {/* Right Content */}
        <div className="pt-20 lg:pt-0">
          <p className="text-[#176BE0] font-semibold text-sm mb-2">
            Excellence in Elevator Innovation
          </p>
          <h2 className="text-4xl font-extrabold mb-6 leading-snug">
            Precision‑Engineered Vertical Mobility Solutions
          </h2>
          <p className="mb-4 text-[17px] leading-7 text-gray-800">
            ELE SPEC is a premier elevator company specializing in the design, production,
            installation, and servicing of high-performance elevators, escalators, and moving
            walkways. With over 80,000 m² of manufacturing plants and 15,000 m² of office space,
            supported by a skilled team of more than 300 employees—including 82 certified
            engineers—the company delivers top-tier solutions tailored to each project.
          </p>
          <p className="mb-4 text-[17px] leading-7 text-gray-800">
            From initial design and manufacturing to installation and maintenance, ELE SPEC
            remains committed to meeting client-specific requirements with uncompromising
            quality. Our global support network and highly trained engineers ensure reliable,
            safe, and efficient operations at every stage.
          </p>
          <p className="text-[17px] leading-7 text-gray-800">
            By implementing rigorous installation protocols, quality control standards, and
            operational best practices, ELE SPEC guarantees peace of mind and long-term
            satisfaction for all customers.
          </p>
        </div>

      </div>
    </section>
      <section className=" py-16 px-6 md:px-20">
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
      <section>
        {/* Vision & Mission */}
        <div className="container mx-auto px-24 py-14 grid md:grid-cols-2 gap-10">
          <div className="border-l-4 border-gray-400 pl-6">
            <h4 className="text-2xl font-semibold mb-2">Vision</h4>
            <p className="text-gray-700">
              To redefine vertical transportation by setting benchmarks in innovation, safety, and long-term performance, shaping the future of smart infrastructure worldwide.
            </p>
          </div>
          <div className="border-l-4 border-gray-400 pl-6">
            <h4 className="text-2xl font-semibold mb-2">Mission</h4>
            <p className="text-gray-700">
              To deliver cutting-edge elevator and escalator solutions by combining advanced engineering, precision manufacturing, and dedicated customer support, ensuring excellence in every installation.
            </p>
          </div>
        </div>

      </section>

    </>
  );
};

export default AboutUs;
