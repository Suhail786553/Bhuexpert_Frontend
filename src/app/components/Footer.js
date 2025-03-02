import { Facebook, Instagram, Youtube,Linkedin } from "lucide-react";
export default function Footer() {
    return (
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between">
          {/* Left Section */}
          <div className="md:w-1/3 mb-6 md:mb-0">
            <h2 className="text-2xl font-bold mb-3">
              Join the AtlanAI Internship
            </h2>
            <p className="text-gray-400 mb-4">
              Let's make something great together. We are trusted by over 70,000+
              interns. Join CodeClause internship and grow your career.
            </p>
            <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold">
              Join Us
            </button>
          </div>
  
          {/* Middle Section */}
          <div className="md:w-1/3 flex justify-between text-gray-300">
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
          <div className="md:w-1/3 text-gray-300">
            <h3 className="font-bold text-lg mb-3">Get in Touch</h3>
            <p>403, Lane A-5, Kalashri Bungalow</p>
            <p className="mt-2">internship@codeclause.com</p>
            <p>+91 80 6218 1320</p>
          </div>
        </div>
  
        {/* Social Icons */}
      <div className="flex justify-center items-center border-t border-gray-700 mt-6 pt-4">
        <p className="text-gray-400 text-sm lg:mx-auto">© 2025 AtlanAI. All rights reserved.</p>
        <div className="flex space-x-4">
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
  