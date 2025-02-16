import React from "react";

const Header = () => {
  return (
    <header className="flex flex-col lg:flex-row items-center justify-between px-36 py-40 bg-white">
      {/* Left Section */}
      <div className="text-center lg:text-left lg:w-1/2">
        <h2 className="text-5xl font-bold text-black">
          Launch Your Tech Career with <span className="bg-gradient-to-r from-blue-600 to-blue-300 bg-clip-text text-transparent">Hands-On Internships</span>
        </h2>
        <p className="mt-4 text-gray-600 text-lg">
          Join industry-leading programs designed for<br/> Engineering & CS students.
        </p>
        <button className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-300 text-white rounded-full shadow-md text-lg font-semibold">
          Apply Now
        </button>
      </div>

      {/* Right Section - Images */}
      <div className="relative flex gap-6 mt-10 lg:mt-0 lg:w-1/2 justify-center ml-24">
        <div className="relative w-60 h-72 rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://www.codealpha.tech/img/hero-banner-1.jpg"
            alt="Student"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative w-60 h-72 rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://www.codealpha.tech/img/hero-banner-2.jpg"
            alt="Developer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
