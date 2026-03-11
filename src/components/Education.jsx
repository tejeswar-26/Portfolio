import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
  return (
    <section id="education" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="relative border-l-2 border-purple-200 dark:border-purple-900/50 pl-8 ml-4 md:ml-0 md:pl-0 md:border-l-0">
          
          {/* Desktop Central Line Layout */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-purple-200 dark:bg-purple-900/50 transform -translate-x-1/2"></div>
          
          <div className="relative mb-12 md:flex justify-between items-center w-full">
            {/* Timeline dot */}
            <div className="absolute -left-[41px] md:left-1/2 top-0 md:top-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center transform md:-translate-x-1/2 md:-translate-y-1/2 shadow-lg z-10 border-4 border-white dark:border-darkBg">
              <FaGraduationCap className="text-white w-3 h-3" />
            </div>

            {/* Content Box */}
            <div className="md:w-[45%] bg-white dark:bg-darkCard p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-shadow duration-300 ml-0 md:ml-auto">
              <span className="text-sm font-semibold text-primary dark:text-purple-400 mb-2 block">
                Expected 2027 • 3rd Year
              </span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                Bachelor of Technology (B.Tech)
              </h3>
              <h4 className="text-md font-medium text-gray-600 dark:text-gray-300 mb-3">
                Computer Science & Engineering (AI & ML)
              </h4>
              <p className="text-gray-500 dark:text-gray-400 font-medium">
                Raghu Engineering College
              </p>
            </div>
            
            {/* Empty space for alternate sides in timeline */}
            <div className="hidden md:block md:w-[45%]"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Education;
