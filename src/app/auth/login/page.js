"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // Initialize AOS with animation duration
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("clicked login");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      if (res.data.success) {
        setMessage("Login successful! Redirecting...");
        setTimeout(() => (window.location.href = "/dashboard"), 2000);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen"
      data-aos="fade-up"
    >
      <div
        className="bg-blue-100 shadow-lg rounded-xl p-8 w-full max-w-sm"
        data-aos="zoom-in"
      >
        <img
          src="/Logo_New.png"
          alt="Logo"
          className="h-10 mb-2 mx-auto"
          data-aos="fade-down"
        />
        <h2 className="text-2xl font-semibold text-center" data-aos="fade-up">
          Welcome to AtlanAI! 👋
        </h2>
        <p className="text-gray-500 text-sm text-center mt-1" data-aos="fade-up">
          Sign in to explore
        </p>
        {message && <p className="text-red-500 text-center mt-2">{message}</p>}
        <form className="mt-6" onSubmit={handleLogin}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            data-aos="fade-right"
          />
          <input
            name="password"
            type="password"
            placeholder="••••••••"
            onChange={handleChange}
            className="w-full px-4 py-2 mt-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            data-aos="fade-left"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 mt-4 rounded-md hover:bg-blue-700 transition"
            data-aos="zoom-in"
          >
            Sign in
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4" data-aos="fade-up">
          New on our platform?{" "}
          <Link href="/auth/signup" className="text-blue-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
