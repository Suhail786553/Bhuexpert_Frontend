"use client";
import React from "react";
import { FaHandsHelping, FaUserGraduate, FaBriefcase, FaChartLine, FaCertificate, FaRegClock } from "react-icons/fa";
import { Card, CardContent, Typography } from "@mui/material";
import Image from "next/image";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaHandsHelping size={40} className="text-blue-500 mx-auto" />,
      title: "Expert Mentorship",
      description: "1:1 guidance from industry professionals working at top tech companies",
    },
    {
      icon: <FaUserGraduate size={40} className="text-blue-500 mx-auto" />,
      title: "Real-World Projects",
      description: "Work on actual company projects to build portfolio-worthy experience",
    },
    {
      icon: <FaBriefcase size={40} className="text-blue-500 mx-auto" />,
      title: "Career Support",
      description: "Resume building, interview prep, and job placement assistance",
    },
    {
      icon: <FaChartLine size={40} className="text-blue-500 mx-auto" />,
      title: "Skill Development",
      description: "Structured learning path with weekly skill-building workshops",
    },
    {
      icon: <FaCertificate size={40} className="text-blue-500 mx-auto" />,
      title: "Certification",
      description: "Earn recognized certificates upon successful completion",
    },
    {
      icon: <FaRegClock size={40} className="text-blue-500 mx-auto" />,
      title: "Flexible Schedule",
      description: "24/7 access to materials with both part-time and full-time options",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="text-center pt-20 pb-16 px-4 bg-gradient-to-b from-blue-50 to-white">
  <Typography variant="h3" className="font-bold mb-4">
    Why Choose AtlanAI Internships?
  </Typography>
  <Typography variant="h6" className="text-gray-600 mb-8 w-full mx-auto">
    Launch your tech career with the most comprehensive internship <br/>program designed for future innovators
  </Typography>

  <div className="relative h-64 w-full mb-8 mt-12 flex justify-center">
    <Image
      src="https://www.codealpha.tech/img/about-banner.jpg"
      alt="Team collaboration"
      width={700}
      height={500}
      className="rounded-2xl object-cover shadow-lg"
    />
  </div>
</div>


      {/* Features Grid */}
      <section className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:mx-24">
        {features.map((feature, index) => (
          <Card
            key={index}
            className="p-6 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            style={{ borderRadius: "1rem" }}
          >
            <CardContent className="text-center">
              <div className="mb-4">{feature.icon}</div>
              <Typography variant="h5" className="font-bold mb-3">
                {feature.title}
              </Typography>
              <Typography variant="body1" className="text-gray-600">
                {feature.description}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-16 my-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-4">
            <Typography variant="h3" className="font-bold mb-2">10,000+</Typography>
            <Typography variant="h6">Successful Interns</Typography>
          </div>
          <div className="p-4">
            <Typography variant="h3" className="font-bold mb-2">89%</Typography>
            <Typography variant="h6">Job Placement Rate</Typography>
          </div>
          <div className="p-4">
            <Typography variant="h3" className="font-bold mb-2">500+</Typography>
            <Typography variant="h6">Hiring Partners</Typography>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center py-16 px-4">
        <Typography variant="h4" className="font-bold mb-6">
          Ready to Launch Your Career?
        </Typography>
        <button
          variant="contained"
          className=" mt-4 bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white py-3 px-6 rounded-full text-lg transition-all shadow-lg hover:shadow-xl"
          href="/apply"
        >
          Start Your Application Now
        </button>
      </div>
    </div>
  );
};

export default WhyChooseUs;