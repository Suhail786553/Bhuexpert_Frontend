"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MdOutlineEmail } from "react-icons/md";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false); // Loading state

  const baseURL =
    window.location.hostname === "localhost"
      ? "http://localhost:5001/api/contact"
      : "https://yourbackend.com/api/contact";


  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Debugging: Log Form Data Before Sending
    console.log("Submitting Data:", formData);

    // Trim input values to avoid empty field errors
    const trimmedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    // Check for Empty Fields
    if (!trimmedData.name || !trimmedData.email || !trimmedData.message) {
      alert("Please fill in all fields.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(baseURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(trimmedData),
      });

      const responseData = await response.json();
      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" }); // Reset form
      } else {
        alert(`Error: ${responseData.error || "Something went wrong"}`);
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="p-10 bg-white">
      <h1 className="text-2xl font-bold text-center text-gray-900">
        Get in Touch
      </h1>

      <div className="flex flex-col md:flex-row justify-center items-center mt-10 max-w-6xl mx-auto gap-10">
        {/* Left Side Content */}
        <motion.div
          className="flex flex-col w-full md:w-1/2 justify-center items-center md:items-start text-center md:text-left px-4"
          initial={{ x: "-100vw", opacity: 0 }}
          animate={{ x: 0, opacity: 1, transition: { duration: 1 } }}
        >
          <h2 className="text-2xl md:text-4xl font-semibold bg-gradient-to-r from-blue-600 to-blue-300 bg-clip-text text-transparent leading-10">
            Are you ready to talk to us?
          </h2>
          <div className="h-px w-3/4 bg-gray-400 my-4"></div>
          <div className="flex items-center space-x-4 text-gray-900">
            <MdOutlineEmail className="text-3xl text-black" />
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-gray-600">query@atlanai.com</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side Contact Form */}
        <motion.div
          className="w-full md:w-1/2 shadow-lg p-8 rounded-lg bg-white"
          initial={{ x: "100vw", opacity: 0 }}
          animate={{ x: 0, opacity: 1, transition: { duration: 1 } }}
        >
          <h4 className="text-2xl font-semibold bg-gradient-to-r from-blue-600 to-blue-300 bg-clip-text text-transparent text-center mb-6">
            Send us a message
          </h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full p-4 border border-gray-300 rounded-md text-black"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full p-4 border border-gray-300 rounded-md text-black"
              required
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full p-3 border border-gray-300 rounded-md text-black"
              rows="4"
              required
            />

            <button
              type="submit"
              className={`w-full p-3 text-white rounded-md shadow-lg bg-gradient-to-r from-[#0062ff] to-[#4a90e2] hover:from-[#004ecb] hover:to-[#357ab7] transition-all ${loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              style={{ fontSize: "18px" }}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
