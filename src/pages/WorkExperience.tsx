import React from 'react';
import portfolioData from '../data/portfolio.json';
import { PortfolioData } from '../types/portfolio';

const data = portfolioData as PortfolioData;

const WorkExperience: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Work Experience</h1>
        <p className="text-xl text-gray-600">My professional journey and achievements</p>
      </div>

      <div className="space-y-8">
        {data.workExperience.map((work) => (
          <div key={work.id} className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
              <div className="mb-4 md:mb-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{work.title}</h2>
                <p className="text-xl text-primary-600 font-semibold">{work.company}</p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-gray-600 font-medium">{work.period}</p>
                <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium mt-2">
                  {work.type}
                </span>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Achievements</h3>
              <ul className="space-y-3">
                {work.achievements.map((achievement, index) => (
                  <li key={index} className="text-gray-700 flex items-start">
                    <span className="text-primary-600 mr-3 mt-1 text-lg">•</span>
                    <span className="leading-relaxed">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkExperience;
