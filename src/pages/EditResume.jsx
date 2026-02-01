import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ResumeForm from '../components/Resume/ResumeForm';
import { ArrowLeft, Save, Trash2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EditResume() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [resumeData, setResumeData] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    // Simulate loading resume data
    setTimeout(() => {
      const sampleData = {
        personalInfo: {
          fullName: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1 (555) 123-4567',
          address: 'New York, NY',
          linkedin: 'linkedin.com/in/johndoe',
          github: 'github.com/johndoe',
          profileImage: null
        },
        summary: 'Experienced software engineer with 5+ years of expertise...',
        workExperience: [
          {
            id: '1',
            company: 'Tech Solutions Inc.',
            position: 'Senior Software Engineer',
            location: 'San Francisco, CA',
            startDate: '2020-01',
            endDate: '2023-12',
            description: 'Led development of microservices architecture...'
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
            description: 'Specialized in Artificial Intelligence...'
          }
        ],
        skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
        projects: [
          {
            id: '1',
            title: 'E-commerce Platform',
            description: 'Built a scalable e-commerce platform...',
            technologies: 'React, Node.js, MongoDB, Redis',
            link: 'https://github.com/johndoe/ecommerce'
          }
        ],
        certifications: [
          {
            id: '1',
            name: 'AWS Certified Solutions Architect',
            issuer: 'Amazon Web Services',
            date: '2022-03',
            credentialId: 'AWS-123456'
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
          }
        ],
        template: 'template1'
      };
      setResumeData(sampleData);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleSubmit = async (updatedData) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Updated resume data:', updatedData);
      alert('Resume updated successfully!');
      navigate('/dashboard');
      setLoading(false);
    }, 1000);
  };

  const handleDelete = () => {
    // Simulate delete API call
    setTimeout(() => {
      alert('Resume deleted successfully!');
      navigate('/dashboard');
    }, 1000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading resume...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Edit Resume</h1>
              <p className="text-gray-600 mt-1">
                Editing: Senior Developer Resume
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center space-x-2 text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete</span>
              </button>
              <Link
                to={`/view-resume/${id}`}
                className="btn-secondary"
              >
                Preview
              </Link>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-10 w-10 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Delete Resume</h3>
                  <p className="text-sm text-gray-600">This action cannot be undone</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                Are you sure you want to delete this resume? All data will be permanently removed.
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg"
                >
                  Delete Resume
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Form */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                <Save className="h-4 w-4 text-primary-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Edit Resume Details</h2>
                <p className="text-sm text-gray-600">Make changes and save your updated resume</p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            {resumeData && (
              <ResumeForm 
                onSubmit={handleSubmit} 
                initialData={resumeData}
              />
            )}
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Last saved: Just now • Auto-save enabled
        </div>
      </div>
    </div>
  );
}