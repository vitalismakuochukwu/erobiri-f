import React from 'react';
import { Link } from 'react-router-dom'
import heroImg from '../assets/hostel.jpg'
const Hero = () => {
  return (
    <div id="home" className="relative bg-black h-[600px] w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Different Hostels in FUTO"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90"></div>
        {/* White Stripes Overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 20px)' }}></div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center z-10">
        <span className="text-[#FFF700] font-bold tracking-widest uppercase mb-4 text-sm md:text-base animate-fade-in">
          Premium Student Accommodation
        </span>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
          Live Better, <br />
          <span className="text-white">
            Learn Better
          </span>
        </h1>

        <p className="text-gray-100 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed">
          Experience the best of campus life at FUTO. We provide a secure, comfortable, and inspiring environment so you can focus on what matters most—your studies.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            to="/rooms"
            className="px-8 py-4 bg-[#FFF700] text-black rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-lg text-center"
          >
            Book Now
          </Link>
          <a
            href="/#services"
            className="px-8 py-4 bg-transparent border-2 border-[#FFF700] text-[#FFF700] rounded-full font-bold text-lg hover:bg-[#FFF700] hover:text-black transition-all transform hover:scale-105 text-center"
          >
            View Amenities
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;