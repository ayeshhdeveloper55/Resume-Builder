import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Download, Printer, ArrowLeft, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import Template1 from './templates/Template1';
import Template2 from './templates/Template2';

const sampleResumeData = {
  personalInfo: {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: 'New York, NY',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
    profileImage: null
  },
  summary: 'Experienced software engineer with 5+ years of expertise in full-stack development, cloud architecture, and team leadership. Passionate about creating scalable solutions and mentoring junior developers.',
  workExperience: [
    {
      id: '1',
      company: 'Tech Solutions Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2020-01',
      endDate: '2023-12',
      description: 'Led development of microservices architecture. Improved system performance by 40%. Mentored 3 junior developers.'
    },
    {
      id: '2',
      company: 'StartUp Co.',
      position: 'Full Stack Developer',
      location: 'Austin, TX',
      startDate: '2018-06',
      endDate: '2019-12',
      description: 'Built customer-facing web applications using React and Node.js. Implemented CI/CD pipeline.'
    }
  ],
  education: [
    {
      id: '1',
      institution: 'Stanford University',
      degree: 'Master of Science',
      field: 'Computer Science',
      startDate: '2016-09',
      endDate: '2018-05',
      gpa: '3.9/4.0',
      description: 'Specialized in Artificial Intelligence and Machine Learning.'
    },
    {
      id: '2',
      institution: 'MIT',
      degree: 'Bachelor of Science',
      field: 'Computer Engineering',
      startDate: '2012-09',
      endDate: '2016-05',
      gpa: '3.8/4.0',
      description: 'Graduated with Honors. President of Coding Club.'
    }
  ],
  skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 'MongoDB'],
  projects: [
    {
      id: '1',
      title: 'E-commerce Platform',
      description: 'Built a scalable e-commerce platform serving 10,000+ daily users.',
      technologies: 'React, Node.js, MongoDB, Redis',
      link: 'https://github.com/johndoe/ecommerce'
    },
    {
      id: '2',
      title: 'AI Chatbot',
      description: 'Developed a customer service chatbot using NLP and machine learning.',
      technologies: 'Python, TensorFlow, Flask',
      link: 'https://github.com/johndoe/chatbot'
    }
  ],
  certifications: [
    {
      id: '1',
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2022-03',
      credentialId: 'AWS-123456'
    },
    {
      id: '2',
      name: 'Google Cloud Professional Developer',
      issuer: 'Google',
      date: '2021-11',
      credentialId: 'GCP-789012'
    }
  ],
  languages: [
    {
      id: '1',
      language: 'English',
      proficiency: 'Native'
    },
    {
      id: '2',
      language: 'Spanish',
      proficiency: 'Fluent'
    },
    {
      id: '3',
      language: 'French',
      proficiency: 'Intermediate'
    }
  ]
};

export default function ResumePreview({ resumeId }) {
  const componentRef = useRef();
  const [selectedTemplate, setSelectedTemplate] = React.useState('template1');

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `${sampleResumeData.personalInfo.fullName} - Resume`,
  });

  const handleDownloadPDF = () => {
    handlePrint();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
          <div>
            <Link to="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900 mb-2">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Resume Preview</h1>
            <p className="text-gray-600">Preview and download your resume</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Template:</label>
              <select
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
                className="input-field py-1 text-sm"
              >
                <option value="template1">Modern Professional</option>
                <option value="template2">Clean Minimalist</option>
              </select>
            </div>
            
            <button
              onClick={handleDownloadPDF}
              className="btn-primary flex items-center space-x-2"
            >
              <Printer className="h-4 w-4" />
              <span>Print/PDF</span>
            </button>
            
            <button
              onClick={handleDownloadPDF}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Preview Controls */}
        <div className="mb-6 p-4 bg-white rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">Live Preview</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-500">Template: </span>
                <span className="font-medium">
                  {selectedTemplate === 'template1' ? 'Modern Professional' : 'Clean Minimalist'}
                </span>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Last updated: Today
            </div>
          </div>
        </div>

        {/* Resume Preview */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-8">
          <div ref={componentRef}>
            {selectedTemplate === 'template1' ? (
              <Template1 resumeData={sampleResumeData} />
            ) : (
              <Template2 resumeData={sampleResumeData} />
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Download Instructions</h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start">
              <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span>Click "Print/PDF" to generate a PDF version of your resume</span>
            </li>
            <li className="flex items-start">
              <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span>In the print dialog, select "Save as PDF" as your printer</span>
            </li>
            <li className="flex items-start">
              <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span>Adjust margins and scale for optimal printing results</span>
            </li>
            <li className="flex items-start">
              <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
              <span>For best results, use A4 or Letter paper size</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Link
            to={`/edit-resume/${resumeId}`}
            className="btn-primary flex items-center space-x-2"
          >
            <span>Edit Resume</span>
          </Link>
          <button
            onClick={handleDownloadPDF}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Download PDF</span>
          </button>
          <Link
            to="/dashboard"
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}