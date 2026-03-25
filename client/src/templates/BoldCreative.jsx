import { SkillTag, ExperienceItem, EducationItem, ProjectItem, AchievementItem, CertificationItem, LanguageItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';

export default function BoldCreative({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  return (
    <div className="w-[794px] min-h-[1123px] bg-white" style={buildRootStyle(style)}>
      {/* Giant header */}
      <div className="relative p-10 overflow-hidden" style={{ background: c }}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 bg-white translate-x-16 -translate-y-16" />
        <div className="absolute bottom-0 left-32 w-32 h-32 rounded-full opacity-10 bg-white translate-y-12" />
        <div className="relative z-10">
          <div className="text-white/80 text-[10px] uppercase tracking-[4px] mb-1">Resume</div>
          <h1 className="text-[32px] font-black text-white leading-none tracking-tight">{p.firstName}</h1>
          <h1 className="text-[32px] font-black leading-none tracking-tight text-white opacity-80">{p.lastName}</h1>
          <div className="flex flex-wrap gap-4 mt-4 text-white/70 text-[11px]">
            {p.email && <span>✉ {p.email}</span>}
            {p.phone && <span>📞 {p.phone}</span>}
            {p.location && <span>📍 {p.location}</span>}
            {p.linkedin && <span>🔗 {p.linkedin}</span>}
          </div>
        </div>
      </div>

      {/* Summary band */}
      {p.summary && (
        <div className="px-10 py-4 bg-gray-50 border-b border-gray-100">
          <p className="text-[12px] text-gray-600 leading-relaxed">{p.summary}</p>
        </div>
      )}

      <div className="p-10 grid grid-cols-[1.6fr_1fr] gap-8">
        {/* Left */}
        <div>
          {experience.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ background: c }}>E</div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Experience</span>
              </div>
              {experience.map((e, i) => <ExperienceItem key={i} {...e} style={style} />)}
            </div>
          )}
          {projects.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ background: c }}>P</div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Projects</span>
              </div>
              {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
            </div>
          )}
          {achievements.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ background: c }}>A</div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Achievements</span>
              </div>
              {achievements.map((a, i) => <AchievementItem key={i} {...a} style={style} />)}
            </div>
          )}
        </div>

        {/* Right */}
        <div>
          {education.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ background: c }}>Ed</div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Education</span>
              </div>
              {education.map((e, i) => <EducationItem key={i} {...e} style={style} />)}
            </div>
          )}
          {skills.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ background: c }}>S</div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Skills</span>
              </div>
              {skills.map((g, i) => (
                <div key={i} className="mb-3">
                  {g.category && <div className="text-[10px] font-semibold text-gray-600 mb-1.5">{g.category}</div>}
                  <div className="flex flex-wrap gap-1">
                    {g.items.map((s, j) => <SkillTag key={j} style={style} variant="pill">{s}</SkillTag>)}
                  </div>
                </div>
              ))}
            </div>
          )}
          {certifications.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ background: c }}>C</div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Certifications</span>
              </div>
              {certifications.map((cert, i) => <CertificationItem key={i} {...cert} style={style} />)}
            </div>
          )}
          {languages.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ background: c }}>L</div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Languages</span>
              </div>
              {languages.map((l, i) => <LanguageItem key={i} {...l} style={style} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
