import React, { forwardRef } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

const Template2 = forwardRef(({ resumeData }, ref) => {
  if (!resumeData) {
    return (
      <div className="p-8 bg-gray-50 rounded-lg max-w-4xl mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-500">No resume data available</p>
        </div>
      </div>
    );
  }

  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages } = resumeData;

  return (
    <div ref={ref} className="bg-white rounded-lg max-w-4xl mx-auto overflow-hidden">
      {/* Header with Sidebar */}
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <div className="md:w-1/3 bg-gray-900 text-white p-8">
          {/* Profile Image */}
          {personalInfo.profileImage && (
            <div className="mb-6">
              <img
                src={personalInfo.profileImage}
                alt="Profile"
                className="h-40 w-40 rounded-full object-cover mx-auto border-4 border-white"
              />
            </div>
          )}

          <h1 className="text-2xl font-bold mb-2 text-center md:text-left">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          
          {summary && (
            <p className="text-gray-300 mb-6 text-center md:text-left">
              {summary}
            </p>
          )}

          {/* Contact Information */}
          <div className="space-y-4 mb-8">
            {personalInfo.email && (
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.address && (
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{personalInfo.address}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center space-x-3">
                <Linkedin className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center space-x-3">
                <Github className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{personalInfo.github}</span>
              </div>
            )}
          </div>

          {/* Skills */}
          {skills && skills.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2">Skills</h2>
              <div className="space-y-3">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <span className="text-sm">{skill}</span>
                    <div className="w-full bg-gray-800 rounded-full h-1.5 mt-1">
                      <div 
                        className="h-1.5 rounded-full bg-white"
                        style={{ width: `${Math.min(100, 70 + (index * 5))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div>
              <h2 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2">Languages</h2>
              <div className="space-y-3">
                {languages.map((lang, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm">{lang.language}</span>
                    <span className="text-xs text-gray-300 bg-gray-800 px-2 py-1 rounded">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="md:w-2/3 p-8">
          {/* Work Experience */}
          {workExperience && workExperience.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="h-1 w-8 bg-gray-900 mr-3"></div>
                Work Experience
              </h2>
              <div className="space-y-6">
                {workExperience.map((exp, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{exp.position}</h3>
                        <p className="text-gray-700">{exp.company}</p>
                        {exp.location && (
                          <p className="text-gray-600 text-sm">{exp.location}</p>
                        )}
                      </div>
                      {(exp.startDate || exp.endDate) && (
                        <span className="text-gray-600 text-sm bg-gray-100 px-3 py-1 rounded-full">
                          {exp.startDate} - {exp.endDate || 'Present'}
                        </span>
                      )}
                    </div>
                    {exp.description && (
                      <p className="text-gray-700 text-sm">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="h-1 w-8 bg-gray-900 mr-3"></div>
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                        <p className="text-gray-700">{edu.institution}</p>
                        {edu.field && <p className="text-gray-600 text-sm">{edu.field}</p>}
                      </div>
                      {(edu.startDate || edu.endDate) && (
                        <span className="text-gray-600 text-sm">
                          {edu.startDate} - {edu.endDate}
                        </span>
                      )}
                    </div>
                    {edu.gpa && (
                      <p className="text-gray-700 text-sm">
                        <span className="font-medium">GPA:</span> {edu.gpa}
                      </p>
                    )}
                    {edu.description && (
                      <p className="text-gray-700 text-sm">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="h-1 w-8 bg-gray-900 mr-3"></div>
                Projects
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {projects.map((project, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <h3 className="font-bold text-gray-900">{project.title}</h3>
                    {project.technologies && (
                      <p className="text-gray-600 text-sm">
                        <span className="font-medium">Technologies:</span> {project.technologies}
                      </p>
                    )}
                    {project.description && (
                      <p className="text-gray-700 text-sm">{project.description}</p>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        className="text-gray-900 hover:text-gray-700 text-sm flex items-center"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Globe className="h-3 w-3 mr-1" />
                        View Project
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <div className="h-1 w-8 bg-gray-900 mr-3"></div>
                Certifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="border border-gray-200 p-4 rounded-lg">
                    <h3 className="font-medium text-gray-900">{cert.name}</h3>
                    {cert.issuer && (
                      <p className="text-gray-600 text-sm mt-1">{cert.issuer}</p>
                    )}
                    {cert.date && (
                      <p className="text-gray-500 text-xs mt-2">{cert.date}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
});

Template2.displayName = 'Template2';

export default Template2;