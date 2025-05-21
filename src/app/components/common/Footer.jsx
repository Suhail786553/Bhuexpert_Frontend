import { Facebook, Instagram, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Left Section */}
        <div className="w-full">
          <h2 className="text-2xl font-bold mb-3">Join the AtlanAI Internship</h2>
          <p className="text-gray-400 mb-4">
            Let's make something great together. We are trusted by over 70,000+ interns. 
            Join CodeClause internship and grow your career.
          </p>
          <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold">
            Join Us
          </button>
        </div>

        {/* Middle Section */}
        <div className="w-full flex justify-between text-gray-300 lg:ml-12">
          <div>
            <h3 className="font-bold text-lg mb-3">Need Help?</h3>
            <ul className="space-y-2">
              <li>Contact</li>
              <li>Apply Now</li>
              <li>Terms of Use</li>
              <li>Privacy Policy</li>
              <li>Refund Policy</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Learn More</h3>
            <ul className="space-y-2">
              <li>About Us</li>
              <li>Top Achievers</li>
              <li>Collab & MOU</li>
              <li>Why AtlanAI Internship?</li>
              <li>Be a Speaker</li>
            </ul>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full text-gray-300 lg:ml-24">
          <h3 className="font-bold text-lg mb-3">Get in Touch</h3>
          <p>403, Lane A-5, Kalashri Bungalow</p>
          <p className="mt-2">internship@AtlanAI.com</p>
          <p>+91 8090323243</p>
        </div>
      </div>

      {/* Social Icons */}
      <div className="flex flex-col md:flex-row items-center justify-center lg:gap-24 border-t border-gray-700 mt-6 pt-4">
        <p className="text-gray-400 text-sm text-center">
          © 2025 AtlanAI. All rights reserved.
        </p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-gray-600">
            <Facebook className="w-6 h-6 text-white" />
          </a>
          <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-gray-600">
            <Instagram className="w-6 h-6 text-white" />
          </a>
          <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-gray-600">
            <Linkedin className="w-6 h-6 text-white" />
          </a>
          <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-gray-600">
            <Youtube className="w-6 h-6 text-white" />
          </a>
        </div>
      </div>
    </footer>
  );
}
