import React from 'react';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="pt-28 pb-20 md:pt-40 md:pb-32 min-h-[90vh] flex items-center justify-center relative overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-darkBg dark:via-darkCard dark:to-darkBg z-0 pointer-events-none opacity-80"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex justify-center">
        {/* Large Circular White Card */}
        <div className="bg-white dark:bg-darkCard rounded-[3rem] shadow-[0_20px_50px_rgba(8,_112,_184,_0.07)] dark:shadow-[0_20px_50px_rgba(0,_0,_0,_0.3)] max-w-4xl w-full p-10 md:p-16 text-center transform hover:-translate-y-2 transition-transform duration-500 border border-gray-100 dark:border-gray-800 relative z-10">
          
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-primary dark:text-purple-300 font-medium text-sm border border-purple-200 dark:border-purple-800/50">
            Welcome to my portfolio
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Yarnagula Tejeswar Rao</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300 mb-6">
            Data Analyst | ML & AI Enthusiast | B.Tech Student
          </h2>
          
          <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
            Motivated B.Tech 3rd-year student specializing in Computer Science with AI & ML at Raghu Engineering College. Gaining practical knowledge in data analysis and visualization. Seeking to apply analytical skills to drive data-driven decision making.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a href="#skills" className="w-full sm:w-auto px-8 py-3 rounded-full bg-primary hover:bg-primaryDark text-white font-medium shadow-lg hover:shadow-primary/30 transition-all duration-300 text-center">
              View My Skills
            </a>
            <a href="/Yarnagula_Tejeswar_Rao_Resume.pdf" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium hover:bg-gray-800 dark:hover:gray-100 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
              Download Resume
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-3 rounded-full border-2 border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-primary text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition-all duration-300 text-center">
              Contact Me
            </a>
          </div>
          
          <div className="flex items-center justify-center space-x-6">
            <a href="#" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-primary transition-colors transform hover:scale-110" aria-label="LinkedIn">
              <FaLinkedinIn className="w-6 h-6" />
            </a>
            <a href="#" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors transform hover:scale-110" aria-label="GitHub">
              <FaGithub className="w-6 h-6" />
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
