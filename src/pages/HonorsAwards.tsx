import React from 'react';
import portfolioData from '../data/portfolio.json';
import { PortfolioData } from '../types/portfolio';

const data = portfolioData as PortfolioData;

const HonorsAwards: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Honors & Awards</h1>
        <p className="text-xl text-gray-600">Recognition and achievements throughout my journey</p>
      </div>

      <div className="space-y-6">
        {data.honorsAndAwards.map((award) => (
          <div key={award.id} className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
              </div>
              <div className="ml-6">
                <h2 className="text-xl font-bold text-gray-900 mb-3">{award.title}</h2>
                <p className="text-gray-700 leading-relaxed">{award.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Education Section */}
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Education</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
            </div>
            <div className="ml-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{data.education.degree}</h3>
              <p className="text-primary-600 font-semibold mb-2">{data.education.institution}</p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
                <p className="text-gray-600">{data.education.period}</p>
                <span className="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium mt-2 sm:mt-0">
                  GPA: {data.education.gpa}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HonorsAwards;
