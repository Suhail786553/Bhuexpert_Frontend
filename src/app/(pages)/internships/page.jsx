"use client";
import React, { useEffect, useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { auth } from '../../firebase'
import { onAuthStateChanged } from "firebase/auth";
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
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProgramSection from './program'
import CTASection from "./CTASection";

const InternshipPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (FirebaseUser) => {
      console.log("User logged in:", FirebaseUser);
      setUser(FirebaseUser);
    })
    return () => unsubscribe();
  }, []);

  const domains = [
  {
    icon: faLaptopCode,
    title: "Web Development",
    duration: "2-6 Months",
    type: "Remote",
    level: "Beginner",
    category: "tech",
    path: "https://coder-coder.com/learn-web-development/#:~:text=Steps%20to%20learn%20web%20development%20basics%3A%201%20Learn,Learn%20back-end%20basics%3A%20servers%20and%20databases%2C%20programming%20languages"
  },
  {
    icon: faMobileAlt,
    title: "Mobile App Development",
    duration: "3-6 Months",
    type: "Remote",
    level: "Beginner",
    category: "tech",
    path: "https://developer.android.com/courses/android-basics-kotlin/course"
  },
  {
    icon: faChartLine,
    title: "Digital Marketing",
    duration: "1-3 Months",
    type: "Remote",
    level: "Beginner",
    category: "non-tech",
    path: "https://learn.digital.google.com/digitalgarage/course/digital-marketing"
  },
  {
    icon: faGraduationCap,
    title: "UI/UX Design",
    duration: "2-4 Months",
    type: "Remote",
    level: "Beginner",
    category: "design",
    path: "https://www.coursera.org/specializations/ui-ux-design" 
  },
  {
    icon: faBriefcase,
    title: "Business Development",
    duration: "3-6 Months",
    type: "Remote",
    level: "Beginner",
    category: "management",
    path: "https://www.linkedin.com/learning/paths/become-a-business-development-representative" 
  },
  {
    icon: faLaptopCode,
    title: "Data Science",
    duration: "4-8 Months",
    type: "Remote",
    level: "Beginner",
    category: "tech",
    path: "https://www.coursera.org/specializations/data-science-python" 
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
              href="/auth/login"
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
                <div key={index} className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                      <FontAwesomeIcon icon={domain.icon} className="text-blue-600 text-xl" />
                    </div>
                    <span className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-600">
                      {domain.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{domain.title}</h3>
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

                    <button
                      onClick={() => {
                        if (user) {
                          window.location.href = domain.path;
                        } else {
                          toast.success("Please log in to view internship details.",);
                          setTimeout(() => {
                            window.location.href = '/auth/login'
                          }, 1000);
                        }
                      }}
                      className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-2 group-hover:underline"
                    >
                      View Details <span className="transition-transform group-hover:translate-x-1">→</span>
                    </button>

                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
      <ToastContainer />


      <ProgramSection />
      <CTASection />

    </div>
  );
};
export default InternshipPage;
