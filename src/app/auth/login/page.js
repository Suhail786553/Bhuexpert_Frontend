"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5001/api/auth/login", formData);
      console.log("Server Response:", res.data);

      if (res.data.success) {
        toast.success("Login successful! Redirecting...");
        setMessage("Login successful! Redirecting...");
        setTimeout(() => router.push("/"), 2000);
      } else {
        setMessage(res.data.message || "Login failed.");
      }
    } catch (err) {
      console.error("Login Error:", err.response?.data || err.message);
      toast.error("Login failed! Please try again.");
      setMessage(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen" data-aos="fade-up">
      <div className="bg-blue-100 shadow-lg rounded-xl p-8 w-full max-w-sm" data-aos="zoom-in">
        <img src="/Logo_New.png" alt="Logo" className="h-10 mb-2 mx-auto" data-aos="fade-down" />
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
            className={`w-full py-2 mt-4 rounded-md transition flex items-center justify-center ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            } text-white`}
            // disabled={loading}
            // data-aos="zoom-in"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4" data-aos="fade-up">
          New on our platform?{" "}
          <Link href="/auth/signup" className="text-blue-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
      <ToastContainer/>
    </div>
  );
}
