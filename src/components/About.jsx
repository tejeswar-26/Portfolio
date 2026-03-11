import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white/50 dark:bg-darkBg/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="bg-white dark:bg-darkCard rounded-2xl p-8 md:p-10 shadow-lg border border-gray-100 dark:border-gray-800 transform hover:shadow-xl transition-shadow duration-300">
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed text-center md:text-left">
            "Strong foundation in data analysis, statistics, and mathematics with hands-on experience in Excel, SQL, and Python. Currently undergoing a 9-month Data Analytics internship training at Intellipaat, gaining practical knowledge in data analysis, data visualization, and analytical problem-solving."
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
