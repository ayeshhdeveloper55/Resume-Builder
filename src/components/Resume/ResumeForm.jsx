import React, { useState } from 'react';
import { Plus, Trash2, Save, Upload } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const initialFormData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    github: '',
    profileImage: null
  },
  education: [{
    id: uuidv4(),
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    gpa: '',
    description: ''
  }],
  workExperience: [{
    id: uuidv4(),
    company: '',
    position: '',
    location: '',
    startDate: '',
    endDate: '',
    description: ''
  }],
  skills: [''],
  projects: [{
    id: uuidv4(),
    title: '',
    description: '',
    technologies: '',
    link: ''
  }],
  certifications: [{
    id: uuidv4(),
    name: '',
    issuer: '',
    date: '',
    credentialId: ''
  }],
  languages: [{
    id: uuidv4(),
    language: '',
    proficiency: 'Intermediate'
  }],
  summary: ''
};

export default function ResumeForm({ onSubmit, initialData = initialFormData }) {
  const [formData, setFormData] = useState(initialData);
  const [selectedTemplate, setSelectedTemplate] = useState('template1');

  const handlePersonalInfoChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handleArrayAdd = (section) => {
    const newItem = {
      id: uuidv4(),
      ...(section === 'education' ? {
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: '',
        description: ''
      } : section === 'workExperience' ? {
        company: '',
        position: '',
        location: '',
        startDate: '',
        endDate: '',
        description: ''
      } : section === 'projects' ? {
        title: '',
        description: '',
        technologies: '',
        link: ''
      } : section === 'certifications' ? {
        name: '',
        issuer: '',
        date: '',
        credentialId: ''
      } : {
        language: '',
        proficiency: 'Intermediate'
      })
    };
    
    setFormData(prev => ({
      ...prev,
      [section]: [...prev[section], newItem]
    }));
  };

  const handleArrayChange = (section, index, field, value) => {
    const updatedArray = [...formData[section]];
    updatedArray[index] = {
      ...updatedArray[index],
      [field]: value
    };
    
    setFormData(prev => ({
      ...prev,
      [section]: updatedArray
    }));
  };

  const handleArrayRemove = (section, index) => {
    if (formData[section].length > 1) {
      const updatedArray = formData[section].filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        [section]: updatedArray
      }));
    }
  };

  const handleSkillsChange = (index, value) => {
    const updatedSkills = [...formData.skills];
    updatedSkills[index] = value;
    
    // Remove empty skills at the end
    const filteredSkills = updatedSkills.filter((skill, i) => 
      i === updatedSkills.length - 1 ? true : skill.trim() !== ''
    );
    
    // Add new empty skill if last one is filled
    if (filteredSkills[filteredSkills.length - 1].trim() !== '') {
      filteredSkills.push('');
    }
    
    setFormData(prev => ({
      ...prev,
      skills: filteredSkills
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handlePersonalInfoChange('profileImage', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Filter out empty skills
    const filteredSkills = formData.skills.filter(skill => skill.trim() !== '');
    onSubmit({ ...formData, skills: filteredSkills, template: selectedTemplate });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Template Selection */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Choose Template</h2>
        <div className="grid grid-cols-2 gap-4">
          {['template1', 'template2'].map(template => (
            <button
              key={template}
              type="button"
              onClick={() => setSelectedTemplate(template)}
              className={`p-4 border rounded-lg text-center transition-colors ${
                selectedTemplate === template
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 hover:border-primary-300'
              }`}
            >
              <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded mb-2"></div>
              <span className="font-medium">
                {template === 'template1' ? 'Modern Professional' : 'Clean Minimalist'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Personal Information */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={formData.personalInfo.fullName}
              onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
              className="input-field"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input
              type="email"
              required
              value={formData.personalInfo.email}
              onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
              className="input-field"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              type="tel"
              value={formData.personalInfo.phone}
              onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
              className="input-field"
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              type="text"
              value={formData.personalInfo.address}
              onChange={(e) => handlePersonalInfoChange('address', e.target.value)}
              className="input-field"
              placeholder="New York, NY"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
            <input
              type="url"
              value={formData.personalInfo.linkedin}
              onChange={(e) => handlePersonalInfoChange('linkedin', e.target.value)}
              className="input-field"
              placeholder="https://linkedin.com/in/username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">GitHub</label>
            <input
              type="url"
              value={formData.personalInfo.github}
              onChange={(e) => handlePersonalInfoChange('github', e.target.value)}
              className="input-field"
              placeholder="https://github.com/username"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image</label>
            <div className="flex items-center space-x-4">
              {formData.personalInfo.profileImage ? (
                <img
                  src={formData.personalInfo.profileImage}
                  alt="Profile"
                  className="h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <div className="h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center">
                  <Upload className="h-8 w-8 text-gray-400" />
                </div>
              )}
              <label className="btn-secondary cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <span className="flex items-center space-x-2">
                  <Upload className="h-4 w-4" />
                  <span>Upload Image</span>
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Summary */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Professional Summary</h2>
        <textarea
          value={formData.summary}
          onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
          className="input-field min-h-[120px]"
          placeholder="Briefly describe your professional background, skills, and career goals..."
          rows={4}
        />
      </div>

      {/* Work Experience */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Work Experience</h2>
          <button
            type="button"
            onClick={() => handleArrayAdd('workExperience')}
            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Experience</span>
          </button>
        </div>
        
        {formData.workExperience.map((exp, index) => (
          <div key={exp.id} className="mb-6 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-medium text-gray-900">Experience #{index + 1}</h3>
              {formData.workExperience.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleArrayRemove('workExperience', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                <input
                  type="text"
                  required
                  value={exp.company}
                  onChange={(e) => handleArrayChange('workExperience', index, 'company', e.target.value)}
                  className="input-field"
                  placeholder="Google Inc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
                <input
                  type="text"
                  required
                  value={exp.position}
                  onChange={(e) => handleArrayChange('workExperience', index, 'position', e.target.value)}
                  className="input-field"
                  placeholder="Senior Software Engineer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => handleArrayChange('workExperience', index, 'location', e.target.value)}
                  className="input-field"
                  placeholder="Mountain View, CA"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="month"
                    value={exp.startDate}
                    onChange={(e) => handleArrayChange('workExperience', index, 'startDate', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="month"
                    value={exp.endDate}
                    onChange={(e) => handleArrayChange('workExperience', index, 'endDate', e.target.value)}
                    className="input-field"
                    placeholder="Present"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={exp.description}
                  onChange={(e) => handleArrayChange('workExperience', index, 'description', e.target.value)}
                  className="input-field min-h-[80px]"
                  placeholder="Describe your responsibilities and achievements..."
                  rows={3}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Education</h2>
          <button
            type="button"
            onClick={() => handleArrayAdd('education')}
            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Education</span>
          </button>
        </div>
        
        {formData.education.map((edu, index) => (
          <div key={edu.id} className="mb-6 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-medium text-gray-900">Education #{index + 1}</h3>
              {formData.education.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleArrayRemove('education', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Institution *</label>
                <input
                  type="text"
                  required
                  value={edu.institution}
                  onChange={(e) => handleArrayChange('education', index, 'institution', e.target.value)}
                  className="input-field"
                  placeholder="Stanford University"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Degree *</label>
                <input
                  type="text"
                  required
                  value={edu.degree}
                  onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)}
                  className="input-field"
                  placeholder="Bachelor of Science"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Field of Study</label>
                <input
                  type="text"
                  value={edu.field}
                  onChange={(e) => handleArrayChange('education', index, 'field', e.target.value)}
                  className="input-field"
                  placeholder="Computer Science"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="month"
                    value={edu.startDate}
                    onChange={(e) => handleArrayChange('education', index, 'startDate', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="month"
                    value={edu.endDate}
                    onChange={(e) => handleArrayChange('education', index, 'endDate', e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">GPA</label>
                <input
                  type="text"
                  value={edu.gpa}
                  onChange={(e) => handleArrayChange('education', index, 'gpa', e.target.value)}
                  className="input-field"
                  placeholder="3.8/4.0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={edu.description}
                  onChange={(e) => handleArrayChange('education', index, 'description', e.target.value)}
                  className="input-field min-h-[80px]"
                  placeholder="Relevant coursework, honors, achievements..."
                  rows={3}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Skills</h2>
        <div className="space-y-2">
          {formData.skills.map((skill, index) => (
            <input
              key={index}
              type="text"
              value={skill}
              onChange={(e) => handleSkillsChange(index, e.target.value)}
              className="input-field"
              placeholder="e.g., JavaScript, React, Node.js"
            />
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-2">Press Enter after each skill or leave empty to remove</p>
      </div>

      {/* Projects */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Projects</h2>
          <button
            type="button"
            onClick={() => handleArrayAdd('projects')}
            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Project</span>
          </button>
        </div>
        
        {formData.projects.map((project, index) => (
          <div key={project.id} className="mb-6 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-medium text-gray-900">Project #{index + 1}</h3>
              {formData.projects.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleArrayRemove('projects', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={project.title}
                  onChange={(e) => handleArrayChange('projects', index, 'title', e.target.value)}
                  className="input-field"
                  placeholder="E-commerce Platform"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Technologies</label>
                <input
                  type="text"
                  value={project.technologies}
                  onChange={(e) => handleArrayChange('projects', index, 'technologies', e.target.value)}
                  className="input-field"
                  placeholder="React, Node.js, MongoDB"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Link</label>
                <input
                  type="url"
                  value={project.link}
                  onChange={(e) => handleArrayChange('projects', index, 'link', e.target.value)}
                  className="input-field"
                  placeholder="https://github.com/username/project"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={project.description}
                  onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)}
                  className="input-field min-h-[80px]"
                  placeholder="Describe the project, your role, and key features..."
                  rows={3}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Certifications</h2>
          <button
            type="button"
            onClick={() => handleArrayAdd('certifications')}
            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Certification</span>
          </button>
        </div>
        
        {formData.certifications.map((cert, index) => (
          <div key={cert.id} className="mb-6 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-medium text-gray-900">Certification #{index + 1}</h3>
              {formData.certifications.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleArrayRemove('certifications', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Certification Name *</label>
                <input
                  type="text"
                  required
                  value={cert.name}
                  onChange={(e) => handleArrayChange('certifications', index, 'name', e.target.value)}
                  className="input-field"
                  placeholder="AWS Certified Solutions Architect"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Issuing Organization</label>
                <input
                  type="text"
                  value={cert.issuer}
                  onChange={(e) => handleArrayChange('certifications', index, 'issuer', e.target.value)}
                  className="input-field"
                  placeholder="Amazon Web Services"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
                <input
                  type="month"
                  value={cert.date}
                  onChange={(e) => handleArrayChange('certifications', index, 'date', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Credential ID</label>
                <input
                  type="text"
                  value={cert.credentialId}
                  onChange={(e) => handleArrayChange('certifications', index, 'credentialId', e.target.value)}
                  className="input-field"
                  placeholder="ABC123XYZ"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Languages */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Languages</h2>
          <button
            type="button"
            onClick={() => handleArrayAdd('languages')}
            className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Language</span>
          </button>
        </div>
        
        {formData.languages.map((lang, index) => (
          <div key={lang.id} className="mb-4 p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-medium text-gray-900">Language #{index + 1}</h3>
              {formData.languages.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleArrayRemove('languages', index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Language *</label>
                <input
                  type="text"
                  required
                  value={lang.language}
                  onChange={(e) => handleArrayChange('languages', index, 'language', e.target.value)}
                  className="input-field"
                  placeholder="Spanish"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Proficiency Level</label>
                <select
                  value={lang.proficiency}
                  onChange={(e) => handleArrayChange('languages', index, 'proficiency', e.target.value)}
                  className="input-field"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Fluent">Fluent</option>
                  <option value="Native">Native</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <div className="sticky bottom-0 bg-white border-t p-4">
        <div className="max-w-7xl mx-auto">
          <button
            type="submit"
            className="w-full md:w-auto btn-primary flex items-center justify-center space-x-2 py-3 px-8"
          >
            <Save className="h-5 w-5" />
            <span>Save Resume</span>
          </button>
        </div>
      </div>
    </form>
  );
}