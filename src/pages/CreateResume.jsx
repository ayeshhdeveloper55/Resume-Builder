import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ResumeForm from '../components/Resume/ResumeForm';
import { ArrowLeft, Save } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CreateResume() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (resumeData) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Resume data:', resumeData);
      alert('Resume created successfully!');
      navigate('/dashboard');
      setLoading(false);
    }, 1000);
  };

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
              <h1 className="text-2xl font-bold text-gray-900">Create New Resume</h1>
              <p className="text-gray-600 mt-1">
                Fill in your details to create a professional resume
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-500">
                Auto-save: <span className="text-green-600 font-medium">On</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm font-medium text-primary-600">0%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full" style={{ width: '0%' }}></div>
          </div>
        </div>

        {/* Main Form */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="p-6 border-b">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                <Save className="h-4 w-4 text-primary-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Resume Details</h2>
                <p className="text-sm text-gray-600">Complete all sections for best results</p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <ResumeForm onSubmit={handleSubmit} />
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-medium text-yellow-800 mb-2">Need help?</h3>
          <p className="text-sm text-yellow-700">
            • Use specific numbers to quantify achievements (e.g., "Increased sales by 30%")<br/>
            • Tailor your resume to the job you're applying for<br/>
            • Proofread carefully for spelling and grammar errors
          </p>
        </div>
      </div>
    </div>
  );
}