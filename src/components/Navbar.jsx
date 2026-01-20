import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <style>{`
        html { scroll-behavior: smooth; }
      `}</style>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* FIXED: Logo section was missing closing tags */}
          <Link to="/" className="text-2xl font-bold tracking-wide">
             <span className="text-white">HOSTEL</span>
             <span className="text-[#FFF700]">-APP</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="/#home" className="hover:text-[#FFF700] transition font-medium">Home</a>
            <Link to="/rooms" className="hover:text-[#FFF700] transition font-medium">Book Room</Link>
            <a href="/#about" className="hover:text-[#FFF700] transition font-medium">About Us</a>
            <a href="/#services" className="hover:text-[#FFF700] transition font-medium">Services</a>
            <a href="/#contact" className="hover:text-[#FFF700] transition font-medium">Contact</a>
            
            {isLoggedIn ? (
              <Link to="/dashboard" className="bg-[#FFF700] text-black px-4 py-2 rounded-full font-bold hover:bg-white transition">
                Dashboard
              </Link>
            ) : (
              <Link to="/AuthForm" className="bg-[#FFF700] text-black px-4 py-2 rounded-full font-bold hover:bg-white transition">
                Portal
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-800 mt-2 pt-2">
            <a href="/#home" className="block py-2 hover:text-[#FFF700]" onClick={() => setIsOpen(false)}>Home</a>
            <Link to="/rooms" className="block py-2 hover:text-[#FFF700]" onClick={() => setIsOpen(false)}>Book Room</Link>
            <a href="/#about" className="block py-2 hover:text-[#FFF700]" onClick={() => setIsOpen(false)}>About Us</a>
            <a href="/#services" className="block py-2 hover:text-[#FFF700]" onClick={() => setIsOpen(false)}>Services</a>
            <a href="/#contact" className="block py-2 hover:text-[#FFF700]" onClick={() => setIsOpen(false)}>Contact</a>
            {isLoggedIn ? (
              <>
                <Link to="/profile" className="block py-2 hover:text-[#FFF700]" onClick={() => setIsOpen(false)}>Profile</Link>
                <Link to="/dashboard" className="block py-2 hover:text-[#FFF700]" onClick={() => setIsOpen(false)}>Dashboard</Link>
              </>
            ) : (
              <Link to="/AuthForm" className="block py-2 hover:text-[#FFF700]" onClick={() => setIsOpen(false)}>Student Portal</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}