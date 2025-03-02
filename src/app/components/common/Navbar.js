"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
// import image from '../../../public/Logo_New.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const scriptModule = document.createElement("script");
    scriptModule.type = "module";
    scriptModule.src = "https://cdn.jsdelivr.net/npm/@ionic/core/dist/ionic/ionic.esm.js";

    const scriptNoModule = document.createElement("script");
    scriptNoModule.noModule = true;
    scriptNoModule.src = "https://cdn.jsdelivr.net/npm/@ionic/core/dist/ionic/ionic.js";

    document.body.appendChild(scriptModule);
    document.body.appendChild(scriptNoModule);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white text-black shadow-[0_4px_6px_rgba(74,144,226,0.4)] z-50">
      <div className="container mx-auto flex justify-between items-center px-40 py-4">
        {/* Logo */}
        <img src='/Logo_New.png' alt="AtlanAI" className="text-2xl font-bold" style={{height:"60px",width:"70px"}} />
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          <Link href="/" className="px-4 py-2 text-black font-semibold hover:text-blue-600 transition">Home</Link>
          <Link href="/internships" className="px-4 py-2 text-black font-semibold hover:text-blue-600 transition">Internships</Link>
          <Link href="/apply" className="px-4 py-2 text-black font-semibold hover:text-blue-600 transition">Apply Now</Link>
          <Link href="/mentors" className="px-4 py-2 text-black font-semibold hover:text-blue-600 transition">Mentors</Link>
          <Link href="/contact" className="px-4 py-2 text-black font-semibold hover:text-blue-600 transition">Contact</Link>

          {/* Enroll Button with Working Gradient */}
          <Link
            href="/auth/login"
            className="ml-4 flex items-center px-6 py-2 rounded-full transition shadow-md gap-2 
            bg-gradient-to-r from-blue-600 to-blue-300 hover:from-[#004ecb] hover:to-[#357ab7] text-white font-medium"
          >
            <span>Login</span>
            <ion-icon name="arrow-forward-outline" class="text-xl"></ion-icon>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-black" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu with Smooth Animation */}
      <div
        className={`md:hidden flex flex-col items-center bg-white shadow-lg absolute w-full transition-all duration-300 ease-in-out ${
          isOpen ? "top-16 opacity-100" : "-top-[300px] opacity-0"
        }`}
      >
        <Link href="/" className="px-4 py-3 w-full text-center font-semibold hover:bg-gray-100 transition">Home</Link>
        <Link href="/internships" className="px-4 py-3 w-full text-center font-semibold hover:bg-gray-100 transition">Internships</Link>
        <Link href="/apply" className="px-4 py-3 w-full text-center font-semibold hover:bg-gray-100 transition">Apply Now</Link>
        <Link href="/mentors" className="px-4 py-3 w-full text-center font-semibold hover:bg-gray-100 transition">Mentors</Link>
        <Link href="/contact" className="px-4 py-3 w-full text-center font-semibold hover:bg-gray-100 transition">Contact</Link>

        {/* Login Button in Mobile Menu with Gradient */}
        <Link
          href="/login"
          className="mt-2 mb-4 flex items-center px-6 py-2 rounded-full transition shadow-md gap-2 
          bg-gradient-to-r from-[#0062ff] to-[#4a90e2] hover:from-[#004ecb] hover:to-[#357ab7] text-white font-medium"
        >
          <span>Login</span>
          <ion-icon name="arrow-forward-outline" class="text-xl"></ion-icon>
        </Link>
      </div>
    </nav>
  );
}
