"use client";
import React, { useState, useEffect, useRef } from "react";
import { FaHandsHelping, FaUserGraduate, FaBriefcase, FaChartLine, FaCertificate, FaRegClock } from "react-icons/fa";
import { Typography } from "@mui/material";
import Image from "next/image";
import Button from "../common/Button";
import Link from "next/link";

const WhyChooseUs = () => {
  const features = [
    { icon: <FaHandsHelping size={40} className="text-blue-500 mx-auto" />, title: "Expert Mentorship", description: "1:1 guidance from industry professionals working at top tech companies" },
    { icon: <FaUserGraduate size={40} className="text-blue-500 mx-auto" />, title: "Real-World Projects", description: "Work on actual company projects to build portfolio-worthy experience" },
    { icon: <FaBriefcase size={40} className="text-blue-500 mx-auto" />, title: "Career Support", description: "Resume building, interview prep, and job placement assistance" },
    { icon: <FaChartLine size={40} className="text-blue-500 mx-auto" />, title: "Skill Development", description: "Structured learning path with weekly skill-building workshops" },
    { icon: <FaCertificate size={40} className="text-blue-500 mx-auto" />, title: "Certification", description: "Earn recognized certificates upon successful completion" },
    { icon: <FaRegClock size={40} className="text-blue-500 mx-auto" />, title: "Flexible Schedule", description: "24/7 access to materials with both part-time and full-time options" },
  ];

  const statsData = [
    { target: 10000, label: "Successful Interns" },
    { target: 89, label: "Job Placement Rate" },
    { target: 500, label: "Hiring Partners" },
  ];

  const [stats, setStats] = useState(statsData.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true); // Ek baar sirf animate hoga, dubara scroll pe reset hoga
          animateNumbers();
        }
      },
      { threshold: 0.5 } // 50% section visible hone pe trigger hoga
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) observer.unobserve(statsRef.current);
    };
  }, [hasAnimated]);

  const animateNumbers = () => {
    const intervals = statsData.map((stat, index) => {
      return setInterval(() => {
        setStats((prev) => {
          const newStats = [...prev];
          if (newStats[index] < stat.target) {
            newStats[index] += Math.ceil(stat.target / 100);
          } else {
            newStats[index] = stat.target;
            clearInterval(intervals[index]);
          }
          return newStats;
        });
      }, 30);
    });

    setTimeout(() => {
      intervals.forEach(clearInterval);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="text-center pt-20 pb-16 px-4 bg-gradient-to-b from-blue-50 to-white">
        <Typography variant="h4" className="font-bold mb-4">
          Why Choose AtlanAI Internships?
        </Typography>
        <Typography variant="h6" className="text-gray-600 mb-8 w-full mx-auto">
          Launch your tech career with the most comprehensive internship <br />program designed for future innovators
        </Typography>

        <div className="relative h-64 w-full mb-8 mt-12 flex justify-center">
          <Image src="https://www.codealpha.tech/img/about-banner.jpg" alt="Team collaboration" width={700} height={500} className="rounded-2xl object-cover shadow-lg" />
        </div>
      </div>

      {/* Features Grid */}
      <section className="p-10">
        <Typography variant="h4" className="font-bold text-center mb-10">Our Features</Typography>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:mx-24">
          {features.map((feature, index) => (
            <div key={index} className="p-6 shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl bg-white rounded-xl text-center">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section with Animated Numbers */}
      <div ref={statsRef} className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-16 my-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((num, index) => (
            <div key={index} className="p-4">
              <h3 className="text-5xl font-bold mb-2">
                {num.toLocaleString()} {index === 1 ? "%" : "+"}
              </h3>
              <p className="text-lg">{statsData[index].label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center py-16 px-4">
        <Typography variant="h4" className="font-bold mb-6">Ready to Launch Your Career?</Typography>
        {/* <button className="mt-4 bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 text-white py-3 px-6 rounded-full text-lg transition-all shadow-lg hover:shadow-xl" href="/apply">
          Start Your Application Now
        </button> */}
        <Link href='/apply'>
          <Button>
            Start Your Application Now
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default WhyChooseUs;
