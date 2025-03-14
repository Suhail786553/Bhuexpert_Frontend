"use client";
import React from "react";
// import Link from "next/link";
import { FaGlobe, FaBullseye, FaSearch } from "react-icons/fa";

const HeroSection = () => {
    return (
        <section className="bg-[#FAF9F6] px-6 lg:px-32 py-16">
            {/* Heading */}
            <div className="relative flex flex-col lg:flex-row items-center justify-between z-10">
                <h1 className="text-4xl lg:text-5xl font-extrabold text-black leading-[1.4] lg:leading-[1.4]">
                    Unlock <span className="relative">
                        Your Potential
                        <img
                    src="https://landingsite-static-web-images.s3.us-east-2.amazonaws.com/template10/double-line.svg"
                    alt="Decorative SVG"
                     className="absolute -bottom-6 left-0 w-full h-12 text-yellow-400"
                   
                />
                    </span>
                    <br />
                     with <span className="text-blue-500">AtlanAI</span>
                </h1>
                <p className="mt-4 text-gray-600 max-w-xl">
                    Experience the intersection of education and industry with our live project opportunities. Gain hands-on skills directly from seasoned Tier 1 mentors, preparing you for a fulfilling career in computer science and engineering.


                </p>
            </div>

            {/* Decorative Arrow SVG */}
            <div className="relative mt-6 lg:mt-0">
                <img
                    src="https://landingsite-static-web-images.s3.us-east-2.amazonaws.com/template10/green-curve-shape.svg"
                    alt="Decorative SVG"
                    className="w-24 lg:w-32 absolute -top-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-20 lg:top-[-80]"
                />
            </div>

            {/* Features Grid */}
            <div className="mt-40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <FeatureCard
                    icon={<FaGlobe className="text-green-600 text-4xl" />}
                    title="Transform Theory into Practice"
                    description="Our internship programs provide real-world projects that enhance your resume and make you stand out."
                    highlight="Theory into Practice"
                />
                <FeatureCard
                    icon={<FaSearch className="text-blue-600 text-4xl" />}
                    title="Expert Mentorship for Career Advancement"
                    description="Work alongside experienced professionals who guide you through challenges, ensuring you acquire industry-ready skills."
                    highlight="Career Advancement"
                />
                <FeatureCard
                    icon={<FaBullseye className="text-green-600 text-4xl" />}
                    title="Comprehensive Support Every Step of the Way"
                    description="From job guidance to internship certificates, we equip you with essential resources that pave your path to success."
                    highlight="Every Step of the Way"
                />
            </div>
        </section>
    );
};

// Feature Card Component
const FeatureCard = ({ icon, title, description, highlight }) => {
    return (
        <div className="bg-gray-200 shadow-lg rounded-2xl p-6 relative flex flex-col gap-4">
            {icon}
            <h3 className="text-lg font-semibold">
                {title.split(highlight)[0]}
                <span className="text-blue-600"> {highlight}</span>
            </h3>
            <p className="text-gray-600">{description}</p>
            <div className="absolute bottom-4 right-4 p-3 bg-gray-200 rounded-full">
                <FaSearch className="text-gray-600 text-lg" />
            </div>
        </div>
    );
};

export default HeroSection;
