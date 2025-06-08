"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { auth } from "../../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { UserCircle } from "lucide-react";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      console.log("User logged in:", firebaseUser);
      setUser(firebaseUser);
    });
    return () => unsubscribe();
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full bg-white z-50 transition-shadow duration-300 ${isScrolled
          ? 'shadow-lg shadow-blue-600/50 bg-gradient-to-r from-blue-600 to-blue-400'
          : 'shadow-md'}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-44">
          <div className="flex justify-between items-center h-16">
            {/* Logo - Left aligned */}
            <Link href="/" className="flex-shrink-0">
              <img
                src='/Logo_New.png'
                alt="AtlanAI"
                className="h-12 w-auto md:h-16 transition-all duration-300" />
            </Link>

            {/* Desktop Menu - Right aligned */}
            <div className="hidden md:flex items-center space-x-6 cursor-pointer">
              <NavLink href="/" isScrolled={isScrolled}>Home</NavLink>
              <NavLink href="/internships" isScrolled={isScrolled}>Internships</NavLink>
              <NavLink href="/apply" isScrolled={isScrolled}>Apply Now</NavLink>
              <NavLink href="/mentors" isScrolled={isScrolled}>Mentors</NavLink>
              <NavLink href="/contact" isScrolled={isScrolled}>Contact</NavLink>

              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 border border-black rounded-lg px-4 py-1">
                    <UserCircle className="w-6 h-6" />
                    <span className="font-medium">
                      {user.displayName?.split(" ")[0] || user.email.split("@")[0]}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-1 border border-black text-black rounded-lg transition"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth/login"
                  className={`ml-4 px-6 py-2 rounded-full font-medium flex items-center gap-2 transition-all shadow-md hover:shadow-lg
                   ${isScrolled ? 'bg-white text-black' : 'bg-gradient-to-r from-blue-600 to-blue-300 text-white hover:from-blue-700 hover:to-blue-500'
                    }`}
                >
                  Login
                  <span className="text-lg">→</span>
                </Link>
              )}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} pb-4`}>
          <div className="px-2 pt-2 space-y-1">
            <MobileNavLink href="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
            <MobileNavLink href="/internships" onClick={() => setIsOpen(false)}>Internships</MobileNavLink>
            <MobileNavLink href="/apply" onClick={() => setIsOpen(false)}>Apply Now</MobileNavLink>
            <MobileNavLink href="/mentors" onClick={() => setIsOpen(false)}>Mentors</MobileNavLink>
            <MobileNavLink href="/contact" onClick={() => setIsOpen(false)}>Contact</MobileNavLink>

            {user ? (
              <div className="text-center mt-4 space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <img
                    src={user.photoURL || "/default-avatar.png"}
                    alt="User"
                    className="w-8 h-8 rounded-full" />
                  <span className="font-medium text-gray-800">{user.displayName || user.email}</span>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="block w-full py-2 bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className={`mt-2 block px-4 py-2 text-center rounded-full font-medium transition-all ${isScrolled ? 'bg-white text-gray-600' : 'bg-gradient-to-r from-blue-600 to-blue-400 text-white'}`}
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
const NavLink = ({ href, children, isScrolled }) => (
  <Link
    href={href}
    className={`px-3 py-2 font-medium transition-colors relative
                after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] 
                after:bg-blue-600 after:transition-all hover:after:w-full
                ${isScrolled ? 'text-white hover:text-black' : 'black hover:text-blue-600'}`}
  >
    {children}
  </Link>
);
const MobileNavLink = ({ href, children, onClick }) => (
  <Link
    href={href}
    onClick={onClick}
    className="block px-3 py-2 rounded-md text-black font-medium transition-colors"
  >
    {children}
  </Link>

);
