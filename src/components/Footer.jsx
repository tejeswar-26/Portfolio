import React from 'react';
import { FaHeart, FaLinkedinIn, FaGithub } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-darkCard border-t border-gray-200 dark:border-gray-800 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        
        <div className="flex space-x-6 mb-6">
          <a href="#" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-all duration-300 transform hover:-translate-y-1">
            <FaLinkedinIn />
          </a>
          <a href="#" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-900 hover:text-white dark:hover:bg-gray-700 dark:hover:text-white transition-all duration-300 transform hover:-translate-y-1">
            <FaGithub />
          </a>
        </div>
        
        <p className="text-gray-500 dark:text-gray-400 text-center mb-2">
          &copy; {currentYear} Yarnagula Tejeswar Rao. All rights reserved.
        </p>
        
        <p className="text-sm text-gray-400 flex items-center justify-center">
          Built with React & Tailwind CSS
        </p>

      </div>
    </footer>
  );
};

export default Footer;
