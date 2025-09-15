import React from 'react';
import { Link } from 'react-router-dom';
import portfolioData from '../data/portfolio.json';
import { PortfolioData } from '../types/portfolio';

const data = portfolioData as PortfolioData;

const Home: React.FC = () => {
  const latestWorkExperience = data.workExperience.slice(0, 3);
  const latestProjects = data.projectExperience.slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          {data.personalInfo.name}
        </h1>
        <p className="text-xl text-gray-600 mb-8">Backend Developer</p>
        <div className="flex justify-center space-x-4">
          <a
            href={`https://${data.personalInfo.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`https://${data.personalInfo.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-primary-600 text-primary-600 px-6 py-3 rounded-lg hover:bg-primary-50 transition-colors"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* Technical Skills */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Programming Languages</h3>
            <div className="flex flex-wrap gap-2">
              {data.technicalSkills.programmingLanguages.map((skill, index) => (
                <span key={index} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {data.technicalSkills.technologies.map((skill, index) => (
                <span key={index} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Frameworks</h3>
            <div className="flex flex-wrap gap-2">
              {data.technicalSkills.frameworks.map((skill, index) => (
                <span key={index} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Databases</h3>
            <div className="flex flex-wrap gap-2">
              {data.technicalSkills.databases.map((skill, index) => (
                <span key={index} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tools</h3>
            <div className="flex flex-wrap gap-2">
              {data.technicalSkills.tools.map((skill, index) => (
                <span key={index} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Others</h3>
            <div className="flex flex-wrap gap-2">
              {data.technicalSkills.others.map((skill, index) => (
                <span key={index} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Work Experience */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Latest Work Experience</h2>
          <Link
            to="/work-experience"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            View All →
          </Link>
        </div>
        <div className="space-y-6">
          {latestWorkExperience.map((work) => (
            <div key={work.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{work.title}</h3>
                  <p className="text-primary-600 font-medium">{work.company}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600">{work.period}</p>
                  <span className="inline-block bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                    {work.type}
                  </span>
                </div>
              </div>
              <ul className="space-y-2">
                {work.achievements.slice(0, 2).map((achievement, index) => (
                  <li key={index} className="text-gray-700 flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Projects */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Latest Projects</h2>
          <Link
            to="/projects"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestProjects.map((project) => (
            <div key={project.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-2">{project.period}</p>
              <p className="text-gray-700 mb-4">{project.description}</p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Honors & Awards */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Honors & Awards</h2>
          <Link
            to="/honors-awards"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            View All →
          </Link>
        </div>
        <div className="space-y-4">
          {data.honorsAndAwards.map((award) => (
            <div key={award.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{award.title}</h3>
              <p className="text-gray-700">{award.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
