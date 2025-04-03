"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


export default function Signup() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", otp: "" });
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();
  // Separate loading states for each button
  const [loadingOtp, setLoadingOtp] = useState(false);
  const [loadingVerify, setLoadingVerify] = useState(false);
  const [loadingSignup, setLoadingSignup] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // Initialize AOS animations
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoadingOtp(true);
    console.log("Sending OTP...");
    try {
      await axios.post("http://localhost:5001/api/auth/signup/send-otp", { email: formData.email });
      setOtpSent(true);
      toast.success("OTP Sent Successfully!");
      setMessage("OTP sent successfully to your email!");
      console.log("OTP Sent Successfully!");
    } catch (err) {
      setMessage("Error sending OTP. Try again.");
      console.error("OTP Send Error:", err);
    }
    finally {
      setLoadingOtp(false); // Hide loading after response
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoadingVerify(true); // Show loading
    console.log("Verifying OTP...");
    try {
      await axios.post("http://localhost:5001/api/auth/signup/verify-otp", { email: formData.email, otp: formData.otp });
      setOtpVerified(true);
      toast.success("OTP Verified! Now set your password.");
      setMessage("OTP Verified! Now set your password.");
      console.log("OTP Verified Successfully!");
    } catch (err) {
      setMessage("OTP verification failed.");
      console.error("OTP Verification Error:", err);
    }
    finally {
      setLoadingVerify(false);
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
    setLoadingSignup(true);
    try {
      const res = await axios.post("http://localhost:5001/api/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      console.log("Signup Response:", res.data);

      if (res.status === 201) {
        toast.success("Signup successful! Redirecting to login...");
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
    finally {
      setLoadingSignup(false);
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
                className="w-full bg-blue-600 text-white py-2 mt-3 rounded-md hover:bg-blue-400 transition flex justify-center items-center"
                data-aos="zoom-in"
              >
                {loadingOtp ? (
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                ) : (
                  "Send OTP"
                )}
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
                className="w-full bg-blue-600 text-white text-white py-2 mt-4 rounded-md hover:bg-blue-400 text-white transition flex justify-center items-center"
                data-aos="zoom-in"
              >
                {loadingVerify ? (
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                ) : (
                  "Verify OTP"
                )}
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
                className="w-full bg-blue-600 text-white text-white py-2 mt-4 rounded-md bg-blue-600 text-white transition flex justify-center items-center"
                data-aos="zoom-in"
              >
                {loadingSignup ? (
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                  </svg>
                ) : (
                  "Sign Up"
                )}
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
      <ToastContainer />
    </div>
  );
}
