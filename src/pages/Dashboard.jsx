import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ResumeList from '../components/Resume/ResumeList';
import { FileText, User, Calendar, Download } from 'lucide-react';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading resumes
    setTimeout(() => {
      const sampleResumes = [
        {
          id: '1',
          title: 'Senior Developer Resume',
          lastModified: '2024-01-15',
          template: 'Modern Professional'
        },
        {
          id: '2',
          title: 'Project Manager Resume',
          lastModified: '2024-01-10',
          template: 'Clean Minimalist'
        },
        {
          id: '3',
          title: 'UX Designer Resume',
          lastModified: '2024-01-05',
          template: 'Modern Professional'
        }
      ];
      setResumes(sampleResumes);
      setLoading(false);
    }, 1000);
  }, []);

  const handleDeleteResume = (id) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      setResumes(resumes.filter(resume => resume.id !== id));
    }
  };

  const stats = [
    {
      label: 'Total Resumes',
      value: resumes.length,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Last Updated',
      value: 'Today',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Downloads',
      value: '24',
      icon: Download,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {currentUser?.displayName || currentUser?.email}!
              </h1>
              <p className="text-gray-600 mt-1">Here's an overview of your resumes</p>
            </div>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {currentUser?.displayName || 'User'}
                </p>
                <p className="text-xs text-gray-500">{currentUser?.email}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-full`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resumes Section */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <ResumeList resumes={resumes} onDelete={handleDeleteResume} />
        </div>

        {/* Quick Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">Tips for Better Resumes</h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start">
                <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span>Keep your resume to 1-2 pages maximum</span>
              </li>
              <li className="flex items-start">
                <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span>Use action verbs and quantify achievements</span>
              </li>
              <li className="flex items-start">
                <div className="h-2 w-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                <span>Customize for each job application</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-3">What's New</h3>
            <ul className="space-y-2 text-green-800">
              <li className="flex items-start">
                <div className="h-2 w-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                <span>New templates added this month</span>
              </li>
              <li className="flex items-start">
                <div className="h-2 w-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                <span>Improved PDF export quality</span>
              </li>
              <li className="flex items-start">
                <div className="h-2 w-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                <span>Mobile app coming soon</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}