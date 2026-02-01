import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Calendar, 
  Eye, 
  Edit2, 
  Trash2,
  Download,
  Plus
} from 'lucide-react';
import { useReactToPrint } from 'react-to-print';
import { useRef } from 'react';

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

export default function ResumeList({ resumes = sampleResumes, onDelete }) {
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div>
      {/* Hidden div for printing */}
      <div style={{ display: 'none' }}>
        <div ref={printRef}>
          {/* Print content would go here */}
          <h1>Resume Preview</h1>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Resumes</h1>
        <Link to="/create-resume" className="btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create New Resume</span>
        </Link>
      </div>

      {resumes.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No resumes yet</h3>
          <p className="text-gray-600 mb-6">Create your first professional resume to get started</p>
          <Link to="/create-resume" className="btn-primary inline-flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create Your First Resume</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map((resume) => (
            <div key={resume.id} className="card hover:shadow-lg transition-shadow duration-200">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{resume.title}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-500">
                      Updated {formatDate(resume.lastModified)}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 rounded-full">
                  {resume.template}
                </span>
              </div>

              <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <FileText className="h-12 w-12 text-gray-400" />
              </div>

              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  <Link
                    to={`/view-resume/${resume.id}`}
                    className="p-2 text-gray-600 hover:text-primary-600 rounded-lg hover:bg-gray-100"
                    title="Preview"
                  >
                    <Eye className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/edit-resume/${resume.id}`}
                    className="p-2 text-gray-600 hover:text-blue-600 rounded-lg hover:bg-gray-100"
                    title="Edit"
                  >
                    <Edit2 className="h-4 w-4" />
                  </Link>
                  <button
                    onClick={handlePrint}
                    className="p-2 text-gray-600 hover:text-green-600 rounded-lg hover:bg-gray-100"
                    title="Download PDF"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={() => onDelete && onDelete(resume.id)}
                  className="p-2 text-gray-600 hover:text-red-600 rounded-lg hover:bg-gray-100"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}