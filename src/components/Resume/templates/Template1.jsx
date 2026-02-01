import React, { forwardRef } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Template1 = forwardRef(({ resumeData }, ref) => {
  if (!resumeData) {
    return (
      <div className="p-8 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-500">No resume data available</p>
        </div>
      </div>
    );
  }

  const { personalInfo, summary, workExperience, education, skills, projects, certifications, languages } = resumeData;

  return (
    <div ref={ref} className="p-8 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            {summary || 'Professional Summary'}
          </p>
          
          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {personalInfo.email && (
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.address && (
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">{personalInfo.address}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center space-x-2">
                <Linkedin className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center space-x-2">
                <Github className="h-4 w-4 text-gray-500" />
                <span className="text-gray-700">{personalInfo.github}</span>
              </div>
            )}
          </div>
        </div>
        
        {personalInfo.profileImage && (
          <div className="ml-6">
            <img
              src={personalInfo.profileImage}
              alt="Profile"
              className="h-32 w-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Work Experience */}
          {workExperience && workExperience.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                Work Experience
              </h2>
              <div className="space-y-6">
                {workExperience.map((exp, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{exp.position}</h3>
                        <p className="text-gray-700">{exp.company}</p>
                      </div>
                      {(exp.startDate || exp.endDate) && (
                        <span className="text-gray-600 text-sm">
                          {exp.startDate} - {exp.endDate || 'Present'}
                        </span>
                      )}
                    </div>
                    {exp.location && (
                      <p className="text-gray-600 text-sm">{exp.location}</p>
                    )}
                    {exp.description && (
                      <p className="text-gray-700">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                        <p className="text-gray-700">{edu.institution}</p>
                        {edu.field && <p className="text-gray-600">{edu.field}</p>}
                      </div>
                      {(edu.startDate || edu.endDate) && (
                        <span className="text-gray-600 text-sm">
                          {edu.startDate} - {edu.endDate}
                        </span>
                      )}
                    </div>
                    {edu.gpa && (
                      <p className="text-gray-700">
                        <span className="font-medium">GPA:</span> {edu.gpa}
                      </p>
                    )}
                    {edu.description && (
                      <p className="text-gray-700">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                Projects
              </h2>
              <div className="space-y-6">
                {projects.map((project, index) => (
                  <div key={index} className="space-y-2">
                    <h3 className="font-bold text-gray-900">{project.title}</h3>
                    {project.technologies && (
                      <p className="text-gray-600 text-sm">
                        <span className="font-medium">Technologies:</span> {project.technologies}
                      </p>
                    )}
                    {project.description && (
                      <p className="text-gray-700">{project.description}</p>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        className="text-primary-600 hover:text-primary-700 text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Project →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Skills */}
          {skills && skills.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                Certifications
              </h2>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="space-y-1">
                    <h3 className="font-medium text-gray-900">{cert.name}</h3>
                    {cert.issuer && (
                      <p className="text-gray-600 text-sm">{cert.issuer}</p>
                    )}
                    {cert.date && (
                      <p className="text-gray-500 text-xs">{cert.date}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                Languages
              </h2>
              <div className="space-y-3">
                {languages.map((lang, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-900">{lang.language}</span>
                      <span className="text-gray-600 text-sm">{lang.proficiency}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          lang.proficiency === 'Native' ? 'bg-green-500 w-full' :
                          lang.proficiency === 'Fluent' ? 'bg-blue-500 w-4/5' :
                          lang.proficiency === 'Advanced' ? 'bg-blue-400 w-3/4' :
                          lang.proficiency === 'Intermediate' ? 'bg-blue-300 w-2/3' :
                          'bg-blue-200 w-1/2'
                        }`}
                      />
                    </div>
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

Template1.displayName = 'Template1';

export default Template1;