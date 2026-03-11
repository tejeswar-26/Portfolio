import React from 'react';
import { FaLaptopCode } from 'react-icons/fa';

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="bg-white dark:bg-darkCard rounded-3xl p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.2)] border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
          
          {/* Subtle Accent Background Graphic */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-100 to-transparent dark:from-purple-900/20 dark:to-transparent rounded-full -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:scale-110 transition-transform duration-700"></div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
              <div className="flex items-start md:items-center space-x-4 mb-4 md:mb-0">
                <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-900/30 text-primary mt-1 md:mt-0">
                  <FaLaptopCode className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    Data Analytics Intern
                  </h3>
                  <h4 className="text-lg font-medium text-primary dark:text-purple-400">
                    Intellipaat
                  </h4>
                </div>
              </div>
              <div className="inline-block px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-semibold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 self-start">
                9 Months (Ongoing)
              </div>
            </div>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p className="flex items-start">
                <span className="mr-3 text-primary mt-1.5">•</span>
                <span>Learning key areas including Data Analysis using <strong className="font-semibold text-gray-800 dark:text-gray-200">Python & Excel</strong>, Writing <strong className="font-semibold text-gray-800 dark:text-gray-200">SQL queries</strong> for data extraction, and Statistical analysis for data interpretation.</span>
              </p>
              <p className="flex items-start">
                <span className="mr-3 text-primary mt-1.5">•</span>
                <span>Focusing extensively on <strong className="font-semibold text-gray-800 dark:text-gray-200">Data cleaning and preprocessing</strong> techniques.</span>
              </p>
              <p className="flex items-start">
                <span className="mr-3 text-primary mt-1.5">•</span>
                <span>Understanding and executing real-world data analytics workflows from source to insight.</span>
              </p>
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
};

export default Experience;
