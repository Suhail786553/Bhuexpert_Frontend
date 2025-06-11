"use client";

import { FaFacebookF, FaTwitter, FaYoutube, FaTiktok, FaPhoneAlt, FaEnvelope, FaBuilding } from "react-icons/fa";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0033a1] text-white py-12 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo and Contact */}
        <div className="space-y-4">
          <h1 className="text-2xl font-extrabold text-red-600">ELE-SPEC ELEVATOR</h1>
          <p className="text-sm text-red-200">エレスペック</p>
          <div className="flex items-center gap-3">
            <FaPhoneAlt className="text-white" />
            <div>
              <p className="text-sm">Call Us</p>
              <p className="font-semibold text-white">+230 5728 2090</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-white" />
            <div>
              <p className="text-sm">Email</p>
              <p className="font-semibold text-white">elespecltd@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Contact Info</h3>
          <div className="flex items-start gap-3">
            <FaBuilding className="text-white mt-1" />
            <div>
              {/* <p className="font-semibold">HQ</p> */}
              <p className="text-sm">11-13 Farquhar <br />St. Port Louis</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FaBuilding className="text-white mt-1" />
            <div>
              <p className="font-semibold">Branch</p>
              <p className="text-sm">6A, Level 1, Block 2 Worldwide Business Centre<br />Jalan Tinju 13/50 40000 Shah Alam, Selangor</p>
            </div>
          </div>
        </div>

        {/* Our Products */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Our Product</h3>
          <ul className="space-y-1 text-sm">
            <li>Lifting Hoist</li>
            <li>Good Lift</li>
            <li>Overhead Crane</li>
            <li>Aluminum Alloy Shaft</li>
            <li>Platform Villa Elevator</li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Newsletter Signup</h3>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded text-black"
          />
          <button className="w-full py-2 bg-red-600 hover:bg-red-700 rounded font-semibold">
            Submit
          </button>
          <p className="text-sm text-gray-100">
            Sign up to our monthly newsletter for useful articles, tips and tricks.
          </p>
          <div className="flex gap-4 text-xl mt-2">
            <FaFacebookF />
            <FaTwitter />
            <FaYoutube />
            <FaTiktok />
          </div>
        </div>
      </div>
    </footer>
  );
}
