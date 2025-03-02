"use client";
import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import {
  faSearch,
  faClock,
  faBriefcase,
  faGraduationCap,
  faLaptopCode,
  faMobileAlt,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

const InternshipPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const domains = [
    {
      icon: faLaptopCode,
      title: "Web Development",
      duration: "2-6 Months",
      type: "Full-time",
      level: "Intermediate",
      category: "tech",
      status: "featured",
    },
    {
      icon: faMobileAlt,
      title: "Mobile App Development",
      duration: "3-6 Months",
      type: "Part-time",
      level: "Beginner",
      category: "tech",
      status: "popular",
    },
    {
      icon: faChartLine,
      title: "Digital Marketing",
      duration: "1-3 Months",
      type: "Remote",
      level: "Any",
      category: "non-tech",
    },
    {
      icon: faGraduationCap,
      title: "UI/UX Design",
      duration: "2-4 Months",
      type: "Full-time",
      level: "Advanced",
      category: "design",
      status: "featured",
    },
    {
      icon: faBriefcase,
      title: "Business Development",
      duration: "3-6 Months",
      type: "Hybrid",
      level: "Intermediate",
      category: "management",
    },
    {
      icon: faLaptopCode,
      title: "Data Science",
      duration: "4-8 Months",
      type: "Full-time",
      level: "Advanced",
      category: "tech",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Light Hero Section */}
      <div className="relative bg-gradient-to-br from-[#0062ff] to-[#4a90e2] text-white py-24 px-8 lg:px-36">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-200">
              <Typewriter
                words={[
                  "Launch Your Career 🚀",
                  "Industry-Ready Internships",
                  "Learn from the Best!",
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
              />
            </span>
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Get hands-on experience, mentorship, and career support to kickstart
            your professional journey.
          </p>

          {/* Search Bar */}
          <div className="mt-8 flex justify-center">
            <div className="relative w-full max-w-lg">
              <input
                type="text"
                placeholder="Search internships..."
                className="w-full px-6 py-3 rounded-full border-none focus:ring-2 focus:ring-white text-gray-800 placeholder-gray-400"
              />
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute right-4 top-4 text-gray-400"
              />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 flex justify-center gap-4">
            <Link
              href="/internships"
              className="px-6 py-3 rounded-full bg-white text-blue-600 font-semibold hover:bg-gray-200 transition"
            >
              Explore Internships
            </Link>
            <Link
              href="/login"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-white to-gray-300 text-gray-900 font-semibold hover:from-gray-200 hover:to-gray-400 transition"
            >
              Log In
            </Link>
          </div>
        </div>
      </div>


      {/* Internship Listings */}
      <div className="px-8 lg:px-36 py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">
            Current Opportunities
            <span className="text-gray-500 ml-2 font-normal">
              ({domains.length} positions)
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domains
              .filter((domain) => activeFilter === "all" || domain.category === activeFilter)
              .map((domain, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 relative"
                >
                  {domain.status && (
                    <span className={`absolute top-4 right-4 px-3 py-1 text-xs rounded-full ${
                      domain.status === "featured"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-green-100 text-green-800"
                    }`}>
                      {domain.status.charAt(0).toUpperCase() + domain.status.slice(1)}
                    </span>
                  )}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={domain.icon}
                        className="text-blue-600 text-xl"
                      />
                    </div>
                    <span className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-600">
                      {domain.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {domain.title}
                  </h3>
                  <div className="flex flex-col gap-2 mb-6">
                    <div className="flex items-center text-sm text-gray-600">
                      <FontAwesomeIcon icon={faClock} className="mr-2 w-4" />
                      <span>{domain.duration}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FontAwesomeIcon icon={faGraduationCap} className="mr-2 w-4" />
                      <span>{domain.level} level</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                    <button className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-2 group-hover:underline">
                      View Details
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </button>
                    <span className="text-sm text-gray-500">5 seats left</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Program Highlights */}
      <div className="bg-gray-50 py-16 px-8 lg:px-36 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Professional Development Framework
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                <FontAwesomeIcon icon={faBriefcase} className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Project Portfolio
              </h3>
              <p className="text-gray-600">
                Build 3-5 production-grade projects with code reviews from senior
                developers
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                <FontAwesomeIcon
                  icon={faGraduationCap}
                  className="text-green-600 text-2xl"
                />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Mentorship Program
              </h3>
              <p className="text-gray-600">
                Weekly 1:1 sessions with industry experts and career coaching
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-16 h-16 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
                <FontAwesomeIcon
                  icon={faChartLine}
                  className="text-purple-600 text-2xl"
                />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                Career Acceleration
              </h3>
              <p className="text-gray-600">
                Exclusive access to our partner network and interview preparation
                resources
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Light CTA Section */}
      <div className="bg-gradient-to-br from-blue-50 to-white py-16 px-8 lg:px-36 border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Start Your Professional Journey
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join our next cohort and gain the skills, experience, and network to
              succeed in today's competitive tech landscape
            </p>
            <div className="flex justify-center gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-[#0062ff] to-[#4a90e2] hover:from-[#004ecb] hover:to-[#357ab7] text-white rounded-lg font-medium transition-colors shadow-sm">
                Browse Internships
              </button>
              <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                Attend Info Session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternshipPage;