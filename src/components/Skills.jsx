import React from 'react';
import { FaPython, FaDatabase, FaChartBar, FaBrain, FaCalculator, FaChartPie, FaFileExcel } from 'react-icons/fa';

const Skills = () => {
  const categories = [
    {
      title: "Programming & Data Tools",
      icon: <FaDatabase className="text-2xl text-primary" />,
      skills: [
        { name: "Python", icon: <FaPython /> },
        { name: "SQL", icon: <FaDatabase /> },
        { name: "Microsoft Excel", icon: <FaFileExcel /> }
      ]
    },
    {
      title: "Analytical Skills",
      icon: <FaChartBar className="text-2xl text-green-500" />,
      skills: [
        { name: "Statistical Analysis", icon: <FaCalculator /> },
        { name: "Data Cleaning", icon: <FaDatabase /> },
        { name: "Data Interpretation", icon: <FaChartBar /> },
        { name: "Data Visualization (Basic)", icon: <FaChartPie /> }
      ]
    },
    {
      title: "Core Strengths",
      icon: <FaBrain className="text-2xl text-orange-500" />,
      skills: [
        { name: "Strong Mathematical Ability" },
        { name: "Logical & Analytical Thinking" },
        { name: "Problem Solving" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white/50 dark:bg-darkBg/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Professional Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-darkCard rounded-2xl p-8 shadow-md border border-gray-100 dark:border-gray-800 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 rounded-full bg-gray-50 dark:bg-gray-800/50">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>
              
              <ul className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center space-x-3 group">
                    <span className="w-2 h-2 rounded-full bg-purple-300 dark:bg-purple-700 group-hover:bg-primary dark:group-hover:bg-primary transition-colors"></span>
                    <span className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                      {skill.icon && <span className="text-gray-400 group-hover:text-primary transition-colors">{skill.icon}</span>}
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Skills;
