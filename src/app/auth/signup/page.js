"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Signup() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", otp: "" });
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // Initialize AOS animations
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOtp = async () => {
    console.log("Sending OTP...");
    try {
      await axios.post("http://localhost:5000/api/auth/signup/send-otp", { email: formData.email });
      setOtpSent(true);
      setMessage("OTP sent successfully to your email!");
      console.log("OTP Sent Successfully!");
    } catch (err) {
      setMessage("Error sending OTP. Try again.");
      console.error("OTP Send Error:", err);
    }
  };

  const handleVerifyOtp = async () => {
    console.log("Verifying OTP...");
    try {
      await axios.post("http://localhost:5000/api/auth/signup/verify-otp", { email: formData.email, otp: formData.otp });
      setOtpVerified(true);
      setMessage("OTP Verified! Now set your password.");
      console.log("OTP Verified Successfully!");
    } catch (err) {
      setMessage("OTP verification failed.");
      console.error("OTP Verification Error:", err);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!otpVerified) {
      setMessage("Please verify your OTP first.");
      return;
    }
    if (formData.password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    console.log("Signing Up...");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      console.log("Signup Response:", res.data);

      if (res.status === 201) {
        setMessage("Signup successful! Redirecting to login...");
        setTimeout(() => {
          router.push("/auth/login");
        }, 2000);
      } else {
        setMessage(res.data.message || "Signup failed.");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Signup failed.");
      console.error("Signup Error:", err);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen "
      data-aos="fade-up"
    >
      <div
        className="bg-blue-100 shadow-lg rounded-xl p-8 w-full max-w-sm"
        data-aos="zoom-in"
      >
        <h2 className="text-2xl font-semibold text-center" data-aos="fade-up">
          Join Us! 🚀
        </h2>
        <p className="text-gray-500 text-sm text-center mt-1" data-aos="fade-up">
          Create an account to get started
        </p>
        {message && <p className="text-red-500 text-center mt-2" data-aos="fade-down">{message}</p>}

        <form className="mt-6" onSubmit={handleSignup}>
          {!otpSent && (
            <>
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                onChange={handleChange}
                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                data-aos="fade-right"
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full px-4 py-2 mt-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                data-aos="fade-left"
              />
              <button
                type="button"
                onClick={handleSendOtp}
                className="w-full bg-blue-600 text-white py-2 mt-3 rounded-md hover:bg-blue-400 transition"
                data-aos="zoom-in"
              >
                Send OTP
              </button>
            </>
          )}

          {otpSent && !otpVerified && (
            <>
              <input
                name="otp"
                type="text"
                placeholder="Enter OTP"
                onChange={handleChange}
                className="w-full px-4 py-2 mt-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                required
                data-aos="fade-right"
              />
              <button
                type="button"
                onClick={handleVerifyOtp}
                className="w-full bg-yellow-600 text-white py-2 mt-4 rounded-md hover:bg-yellow-700 transition"
                data-aos="zoom-in"
              >
                Verify OTP
              </button>
            </>
          )}

          {otpVerified && (
            <>
              <input
                name="password"
                type="password"
                placeholder="Set Password"
                onChange={handleChange}
                className="w-full px-4 py-2 mt-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                data-aos="fade-left"
              />
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 mt-4 rounded-md hover:bg-green-700 transition"
                data-aos="zoom-in"
              >
                Sign up
              </button>
            </>
          )}
        </form>

        <p className="text-center text-sm text-gray-600 mt-4" data-aos="fade-up">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
