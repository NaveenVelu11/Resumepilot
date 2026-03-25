import { useSelector } from 'react-redux';
import { templateMap } from '../templates';
import { normalizeResume } from '../utils/normalizeResume';

export default function ResumePreview({ resume, styleOverride, selectedTemplate }) {
  const globalStyle = useSelector(s => s.style);
  const reduxSelectedTemplate = useSelector(s => s.resume.selectedTemplate);
  const style = styleOverride || globalStyle;

  if (!resume) return (
    <div className="w-[794px] min-h-[400px] bg-white flex items-center justify-center text-gray-300 text-sm">
      No resume data
    </div>
  );

  const data = normalizeResume(resume);
  const mergedStyle = { ...style, primaryColor: style.primaryColor || resume.themeColor || '#6366f1' };

  // Priority: explicit prop > redux selectedTemplate > resume.template > fallback
  const templateKey = selectedTemplate || reduxSelectedTemplate || resume.template || 'modernPro';
  const Template = templateMap[templateKey] || templateMap['modernPro'];

  return (
    <div className="w-[794px] overflow-hidden shadow-lg">
      <Template data={data} style={mergedStyle} />
    </div>
  );
}
