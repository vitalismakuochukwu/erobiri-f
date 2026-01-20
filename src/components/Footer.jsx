import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-8 border-t-4 border-[#FFF700]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4"><span className="text-[#FFF700]">FUTO Hostels</span></h3>
            <p className="text-gray-300 leading-relaxed">
              Your home on campus. We are dedicated to providing a safe and conducive living environment for all students.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-[#FFF700]">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/#home" className="hover:text-white transition">Home</a></li>
              <li><Link to="/rooms" className="hover:text-white transition">Book a Room</Link></li>
              <li><a href="/#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="/#services" className="hover:text-white transition">Services</a></li>
              <li><a href="/#contact" className="hover:text-white transition">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-[#FFF700]">Get in Touch</h4>
            <ul className="space-y-2 text-gray-300">
              <li>PMB 1526, Owerri, Imo State</li>
              <li>helpdesk@futohostels.com</li>
              <li>+234 800 123 4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Federal University of Technology Owerri. All rights reserved.</p>
          <p className="mt-2 text-[#FFF700]">Developed by Achebe Kosiso Victor</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;