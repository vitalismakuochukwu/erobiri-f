import React from 'react'
import aboutImg from '../assets/ero.jpeg'

const AboutUs = () => {
  return (
    <div id="about" className="py-20 bg-cover bg-center relative" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.8)), url(${aboutImg})` }}>
      <div className="container mx-auto px-4 flex flex-col items-center text-center relative z-10">
        <img 
          src={aboutImg} 
          alt="Emma" 
          className="w-48 h-48 rounded-full object-cover border-4 border-[#FFF700] mb-6 shadow-lg" 
        />
        
        <h2 className="text-3xl font-bold mb-2 text-[#FFF700]">Meet The Developer</h2>
        
        <h3 className="text-xl text-white font-semibold mb-4">
          Erobiri Oyintarila Chamberlain
        </h3>
        
        <div className="max-w-3xl text-gray-300 leading-relaxed space-y-4">
          <p>
            Welcome! I am Chamberlain, a dedicated software engineer with a passion for building user-centric applications. 
            My focus is on creating seamless digital experiences that solve real-world problems.
          </p>
          <p>
            This project represents my commitment to excellence and innovation in web development. 
            I enjoy tackling complex challenges and turning ideas into functional, aesthetically pleasing software solutions.
          </p>
          <p>
            I believe in the transformative power of technology. 
            Feel free to explore the application and reach out if you'd like to collaborate.
          </p>
        </div>
        
        <a 
          href="#contact" 
          className="mt-8 px-8 py-3 border-2 border-[#FFF700] text-[#FFF700] font-bold rounded-full hover:bg-[#FFF700] hover:text-black transition duration-300"
        >
          Get in Touch
        </a>
      </div>
    </div>
  )
}

export default AboutUs