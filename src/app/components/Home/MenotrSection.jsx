"use client";
import React from "react";
import Image from "next/image";
import { FaEnvelope, FaSearch, FaPhone } from "react-icons/fa";
import { Typography } from "@mui/material";
// import { Card, CardContent, Typography } from "@mui/material";
// import { FaUserTie } from "react-icons/fa";

const mentors = [
  {
    image: "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/a745a651-95f3-464d-3798-1bcee7963b00/public",
    title: "A Journey from Classroom to Industry",
    description:
      "Experience how our structured internship programs have transformed lives by turning academic knowledge into invaluable job-ready skills.",
    icon: <FaEnvelope size={24} />,
  },
  {
    image: "https://imagedelivery.net/xaKlCos5cTg_1RWzIu_h-A/80743e83-4240-416a-d8ea-abbd619e6c00/public",
    title: "Comprehensive Mentorship for Aspiring Innovators",
    description:
      "Learn from Tier 1 Industry Mentors who provide personalized guidance, helping you develop the technical and soft skills necessary for success in your chosen field.",
    icon: <FaSearch size={24} />,
  },
  {
    image: "https://images.unsplash.com/photo-1573166364902-982ae58a27ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0MzEzMzd8MHwxfHNlYXJjaHwxNXx8Y2FyZWVyJTIwZGV2ZWxvcG1lbnR8ZW58MHwwfHx8MTc0MTQ2NjI1OXww&ixlib=rb-4.0.3&q=80&w=1920",
    title: "Job Guidance Tailored to Your Career Path",
    description:
      "Receive expert job guidance and support that aligns with your career goals, ensuring you are well-prepared to enter the job market with confidence.",
    icon: <FaPhone size={24} />,
  },
];


const MentorSection = () => {
  return (
    <>
     <section className="bg-white px-6 lg:px-32 py-16 relative">
            {/* Star Cluster SVG */}
            <div className="absolute left-1/2 -translate-x-1/2 top-24 lg:top-12 z-0">
                <img
                    src="https://landingsite-static-web-images.s3.us-east-2.amazonaws.com/template10/four-angle-star.svg"
                    alt="Decorative SVG"
                     className="w-10 lg:w-20 h-auto text-yellow-400 animate-pulse"
                />
            </div>

            {/* Heading */}
            <div className="relative flex flex-col lg:flex-row items-center justify-between z-10">
                <h1 className="text-4xl lg:text-5xl font-extrabold text-black leading-[1.4] lg:leading-[1.4]">
                    Empower <span className="relative">
                        Your Carrier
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
                Unlock your potential through hands-on experiences that bridge the gap between education and the tech industry. Our internship programs offer you the chance to work on live projects, gaining practical skills while being mentored by industry leaders.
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
        </section>
        <section className="p-12 bg-gray-100">
      <div className="max-w-6xl mx-auto text-center">
        <Typography variant="h4" className="text-4xl font-bold ">
        Unlock Your Potential with Industry Experts
        </Typography>
        <p className="text-lg text-gray-600 mt-2">
        Gain hands-on experience, career guidance, and real-world skills from top professionals
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 max-w-6xl mx-auto">
        {mentors.map((mentor, index) => (
          <div
            key={index}
            className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden rounded-2xl relative"
          >
            <div className="relative w-full h-60 overflow-hidden group">
              <Image
                src={mentor.image}
                alt={mentor.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-6 text-center">
              <h4 className="font-bold text-gray-900 text-xl">{mentor.title}</h4>
              <p className="text-gray-600 mt-2">{mentor.description}</p>
            </div>
            {/* <div className="absolute bottom-4 right-4 bg-gray-200 w-14 h-14 flex justify-center items-center rounded-2xl">
              {mentor.icon}
            </div> */}
          </div>
        ))}
      </div>
    </section>
    </>
  );
};

export default MentorSection;
