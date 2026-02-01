import React from 'react';
import { useParams } from 'react-router-dom';
import ResumePreview from '../components/Resume/ResumePreview';

export default function ViewResume() {
  const { id } = useParams();

  return <ResumePreview resumeId={id} />;
}