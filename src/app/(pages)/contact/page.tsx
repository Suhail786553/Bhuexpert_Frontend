"use client";

import React from "react";
import { FaPhone, FaEnvelope, FaBuilding, FaFacebookF, FaTwitter, FaYoutube, FaTiktok } from "react-icons/fa";

const Contact = () => {
  return (
    <>
    <div className="bg-blue-900 text-white py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Contact US</h1>
        <p className="text-sm">Home &gt; Contact Us</p>
      </div>
    </div><div className="w-full bg-white text-black py-10 px-6 md:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Contact Info */}
          <div className="space-y-8">
            {/* Call */}
            <div className="flex items-start gap-4">
              <FaPhone className="text-blue-800 text-2xl" />
              <div>
                <p className="text-gray-500">Call us</p>
                <p className="text-xl font-semibold">+230 5728 2090</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <FaEnvelope className="text-blue-800 text-2xl" />
              <div>
                <p className="text-gray-500">Email</p>
                <p className="font-semibold">elespecltd@gmail.com</p>
              </div>
            </div>

            {/* HQ */}
            <div className="flex items-start gap-4">
              <FaBuilding className="text-blue-800 text-2xl" />
              <div>
                <p className="text-gray-500">Location</p>
                <p className="font-semibold">
                  HQ <br />
                  11-13 Farquhar
                  St. Port Louis
                </p>
              </div>
            </div>

            {/* Branch */}
            <div className="flex items-start gap-4">
              <FaBuilding className="text-blue-800 text-2xl" />
              <div>
                <p className="text-gray-500">Location</p>
                <p className="font-semibold">
                  Branch <br />
                  6A, Level 1, Block 2 Worldwide Business Centre <br />
                  Jalan Tinju 13/50 40000 Shah Alam Selangor
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-gray-500 mb-2">Find us on social media</p>
              <div className="flex gap-4 text-blue-800">
                <FaFacebookF className="text-xl cursor-pointer" />
                <FaTwitter className="text-xl cursor-pointer" />
                <FaYoutube className="text-xl cursor-pointer" />
                <FaTiktok className="text-xl cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <form className="space-y-6">
            <h3 className="text-xl md:text-2xl font-bold">QUESTIONS? SEND US A MESSAGE!</h3>

            <div className="flex flex-col gap-4">
              <input type="text" placeholder="Name *" required className="border border-gray-300 p-3 rounded-md" />
              <input type="email" placeholder="Email *" required className="border border-gray-300 p-3 rounded-md" />
              <input type="text" placeholder="Topic" className="border border-gray-300 p-3 rounded-md" />
              <textarea placeholder="Message" rows={4} className="border border-gray-300 p-3 rounded-md" />
            </div>

            <div className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1" />
              <p>By using this form you agree with the storage and handling of your data by this website.</p>
            </div>

            <button type="submit" className="bg-blue-800 text-white py-3 px-6 rounded-md w-full font-semibold hover:bg-blue-900">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div></>
  );
};

export default Contact;
