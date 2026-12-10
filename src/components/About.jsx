import React from "react";
import { ArrowRight } from "lucide-react";
import {
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

import about from "../assets/Gemini2.png";

const About = () => {
  const socialLinks = [

    {
      icon: FaLinkedin,
      label: "LinkedIn",
      link: " https://www.linkedin.com/in/suraj-bisht-a8846b332",
      color: "hover:text-blue-600 hover:border-blue-600/40",
    },
    {
      icon: FaGithub,
      label: "GitHub",
      link: "https://github.com/SurajSingh8954",
      color: "hover:text-gray-900 dark:hover:text-white hover:border-gray-500/40",
    },
    // {
    //   icon: FaInstagram,
    //   label: "Instagram",
    //   link: "#",
    //   color: "hover:text-pink-500 hover:border-pink-500/40",
    // },
    // {
    //   icon: FaTwitter,
    //   label: "Twitter",
    //   link: "#",
    //   color: "hover:text-blue-400 hover:border-blue-400/40",
    // },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-20 px-4 sm:px-6 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <div
          className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left"
          data-aos="fade-right"
        >
          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>

            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase dark:text-red-300 text-red-600">
              About Me
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 dark:text-white text-gray-900 leading-tight">
            Turning Ideas Into
            <span className="text-red-600 dark:text-red-400 block">
              Digital Reality
            </span>
          </h2>

          {/* Description */}
          <p className="text-base lg:text-lg mb-8 leading-relaxed dark:text-gray-300 text-gray-700 max-w-xl">
            I'm an aspiring full-stack developer and BCA student passionate
            about building responsive, modern, and user-friendly web
            applications. I enjoy turning ideas into practical digital
            solutions while continuously improving my skills in modern web
            technologies.
          </p>

          {/* Social Links */}
          <div className="flex gap-4 mb-8">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;

              return (
                <a
                  key={index}
                  href={social.link}
                  aria-label={social.label}
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm dark:text-gray-300 text-gray-700 transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
                >
                  <IconComponent />
                </a>
              );
            })}
          </div>

          {/* Let's Talk Button */}
          <a
            href="#contact"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <button className="group inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-red-600 to-red-800 hover:shadow-[0_0_40px_rgba(250,38,38,0.7)] transition-all duration-300 transform hover:scale-105">
              Let's Talk

              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </button>
          </a>
        </div>

        {/* RIGHT IMAGE */}
<div
  className="relative order-1 lg:order-2 flex justify-center"
  data-aos="fade-left"
>
  <div className="relative w-full max-w-xs sm:max-w-sm">

    {/* Glow */}
    <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-[40%_60%_60%_40%] blur-xl opacity-40 animate-pulse"></div>

    {/* Red Background Shape */}
    <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-[40%_60%_60%_40%] transform rotate-3 scale-105"></div>

    {/* Image */}
    <img
      src={about}
      alt="About Suraj"
      className="relative z-10 rounded-[40%_60%_60%_40%] shadow-2xl w-full h-auto object-cover border-2 border-red-500/30"
    />

  </div>
</div>

      </div>
    </section>
  );
};

export default About;
