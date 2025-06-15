"use client";

import { useState } from "react";
import {
  Menu,
  X,
  MapPin,
  Mail,
  PhoneCall,
  Facebook,
  Twitter,
  Youtube,
  Music,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // <-- for active link

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Product", href: "/product" },
  { label: "Project", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full border-b bg-white">
      {/* ─────────────────── Top Blue Bar (desktop only) ─────────────────── */}
      <div className="hidden lg:flex justify-between items-center bg-blue-900 text-white text-sm px-24 py-2">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1">
            <MapPin size={14} /> 11-13 Farquhar St. Port Louis
          </span>
          <span className="flex items-center gap-1">
            <Mail size={14} /> elespecltd@gmail.com
          </span>
        </div>
        <div className="flex gap-4">
          <Facebook size={16} />
          <Twitter size={16} />
          <Youtube size={16} />
          <Music size={16} />
        </div>
      </div>

      {/* ─────────────────────── Logo row (all sizes) ─────────────────────── */}
      <div className="flex justify-between items-center px-6 md:px-10 lg:px-24 py-4">
        {/* Logo */}
        <div className="text-left">
          <h1 className="text-2xl font-extrabold text-red-600">ELE-SPEC</h1>
          <p className="text-sm text-red-500">エレスペック</p>
        </div>

        {/* Contact (desktop) */}
        <div className="hidden lg:block text-right">
          <div className="flex items-center justify-end gap-1 text-blue-600 text-lg">
            <PhoneCall size={14} />
            Get Free Consultation!
          </div>
          <div className="text-blue-900 font-bold text-3xl">+230 5728 2090</div>
        </div>

        {/* Hamburger (mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-red-700"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ─────────────────────── Navigation bar ──────────────────────────── */}
      <nav className="border-t border-gray-200">
        {/* Desktop links */}
        <div className="hidden lg:flex justify-between items-center px-24 py-3">
          {/* Link set */}
          <div className="flex gap-8 text-base font-medium">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={`hover:text-red-700 transition ${
                  pathname === href
                    ? "text-red-700 border-b-2 border-red-700"
                    : "text-black"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md">
            Download Brochure
          </button>
        </div>

        {/* Mobile accordion links */}
        {isOpen && (
          <div className="lg:hidden flex flex-col gap-3 px-6 pb-6">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsOpen(false)}
                className={`${
                  pathname === href ? "text-red-700 font-semibold" : ""
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
