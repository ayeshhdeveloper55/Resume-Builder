// Utility functions for resume data management

export const validateResumeData = (data) => {
  const errors = [];

  // Check required personal info
  if (!data.personalInfo?.fullName?.trim()) {
    errors.push('Full name is required');
  }

  if (!data.personalInfo?.email?.trim()) {
    errors.push('Email is required');
  } else if (!/\S+@\S+\.\S+/.test(data.personalInfo.email)) {
    errors.push('Valid email is required');
  }

  // Validate work experience dates
  data.workExperience?.forEach((exp, index) => {
    if (exp.startDate && exp.endDate) {
      const start = new Date(exp.startDate);
      const end = new Date(exp.endDate);
      if (end < start) {
        errors.push(`Work experience ${index + 1}: End date cannot be before start date`);
      }
    }
  });

  // Validate education dates
  data.education?.forEach((edu, index) => {
    if (edu.startDate && edu.endDate) {
      const start = new Date(edu.startDate);
      const end = new Date(edu.endDate);
      if (end < start) {
        errors.push(`Education ${index + 1}: End date cannot be before start date`);
      }
    }
  });

  return errors;
};

export const formatResumeForExport = (data) => {
  return {
    ...data,
    // Remove temporary IDs and empty arrays
    workExperience: data.workExperience?.filter(exp => 
      exp.company?.trim() || exp.position?.trim()
    ) || [],
    education: data.education?.filter(edu => 
      edu.institution?.trim() || edu.degree?.trim()
    ) || [],
    skills: data.skills?.filter(skill => skill?.trim()) || [],
    projects: data.projects?.filter(project => 
      project.title?.trim() || project.description?.trim()
    ) || [],
    certifications: data.certifications?.filter(cert => 
      cert.name?.trim() || cert.issuer?.trim()
    ) || [],
    languages: data.languages?.filter(lang => 
      lang.language?.trim()
    ) || [],
    exportDate: new Date().toISOString(),
    version: '1.0'
  };
};

export const generateResumeFileName = (personalInfo) => {
  const name = personalInfo?.fullName?.replace(/\s+/g, '_') || 'resume';
  const date = new Date().toISOString().split('T')[0];
  return `${name}_${date}.pdf`;
};

export const getDefaultResumeData = () => {
  return {
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      github: '',
      profileImage: null
    },
    summary: '',
    workExperience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    template: 'template1'
  };
};