import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import ResumePreview from '../components/ResumePreview';

export default function PublicResume() {
  const { publicId } = useParams();
  const [resume, setResume] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(`/resumes/public/${publicId}`)
      .then(res => setResume(res.data))
      .catch(() => setError('Resume not found or not publicly shared.'));
  }, [publicId]);

  if (error) return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--token-bg-base)' }}>
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ background: 'var(--color-danger-100)' }}>
          <span className="text-2xl">⚠</span>
        </div>
        <p className="font-semibold" style={{ color: 'var(--token-text-primary)' }}>Not Found</p>
        <p className="text-sm mt-1" style={{ color: 'var(--token-text-secondary)' }}>{error}</p>
      </div>
    </div>
  );

  if (!resume) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--token-bg-base)' }}>
      <div className="w-8 h-8 border-[3px] rounded-full animate-spin"
        style={{ borderColor: 'var(--color-accent-200)', borderTopColor: 'var(--color-accent-500)' }} />
    </div>
  );

  return (
    <div className="min-h-screen py-6 sm:py-10 px-4" style={{ background: 'var(--token-bg-subtle)' }}>
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3"
          style={{ background: 'var(--color-accent-50)', border: '1px solid var(--color-accent-200)' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="text-xs font-semibold" style={{ color: 'var(--color-accent-600)' }}>Shared via Resume Pilot</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold" style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)' }}>
          {resume.title}
        </h1>
      </div>

      {/* Resume — scrollable on mobile */}
      <div className="max-w-4xl mx-auto overflow-x-auto">
        <div className="min-w-[210mm] max-w-[210mm] mx-auto">
          <div className="shadow-xl rounded-sm overflow-hidden bg-white">
            <ResumePreview resume={resume} />
          </div>
        </div>
      </div>
    </div>
  );
}
