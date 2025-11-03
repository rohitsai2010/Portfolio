
import React from "react";
import profilePic from "../assets/profile3.jpg";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-24 animate-fade-in overflow-hidden">
      <div className="relative z-10 container mx-auto flex flex-col items-center justify-center gap-10 px-6 text-center">
        {/* Profile Image */}
        <img
          src={profilePic}
          alt="K rohit Sai's Profile"
          className="w-48 h-48 rounded-full object-cover shadow-2xl border-4 border-cyan-400 mb-8"
        />
        {/* Heading and Intro */}
        <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl animate-pulse">
          Hi K rohit Sai
        </h1>
        <p className="text-xl md:text-2xl max-w-3xl leading-relaxed text-gray-300 font-light">
          A passionate Computer Science Engineering student and aspiring software
          developer. I love creating interactive, efficient, and user-friendly web
          applications that make an impact.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mt-8">
          <a
            href="#about"
            className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-bold rounded-full hover:bg-cyan-400 hover:text-slate-900 transform hover:scale-105 transition-all duration-300"
          >
            Learn More
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-bold rounded-full hover:bg-cyan-400 hover:text-slate-900 transform hover:scale-105 transition-all duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}