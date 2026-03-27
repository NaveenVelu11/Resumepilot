import { Heading, SkillTag, ExperienceItem, EducationItem, ProjectItem, CertificationItem, AchievementItem, LanguageItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';

export default function ExecutivePro({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;
  const rootStyle = { ...buildRootStyle(style) };

  return (
    <div className="w-full h-fit min-h-[1123px] bg-white p-12 print:p-0 print:min-h-0 print:h-auto" style={rootStyle}>
      {/* Centered header */}
      <div className="text-center mb-6 pb-5" style={{ borderBottom: `3px double ${c}` }}>
        <Heading style={{ color: '#1a1a1a', fontSize: '28px', letterSpacing: '3px', textTransform: 'uppercase' }}>
          {p.fullName}
        </Heading>
        <div className="flex justify-center flex-wrap gap-4 mt-2 text-[11px] text-gray-500">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>|</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>|</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>|</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
        </div>
      </div>

      {p.summary && (
        <div className="mb-5 text-center">
          <p className="text-[12px] text-gray-600 leading-relaxed italic max-w-xl mx-auto">{p.summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div className="mb-5">
          <h3 className="text-[13px] font-bold uppercase tracking-[3px] text-center mb-3" style={{ color: c }}>
            Professional Experience
          </h3>
          <div className="h-px mb-4" style={{ background: `${c}40` }} />
          {experience.map((e, i) => <ExperienceItem key={i} {...e} style={style} />)}
        </div>
      )}

      <div className="grid grid-cols-2 gap-8">
        {education.length > 0 && (
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[3px] mb-3" style={{ color: c }}>Education</h3>
            <div className="h-px mb-3" style={{ background: `${c}40` }} />
            {education.map((e, i) => <EducationItem key={i} {...e} style={style} />)}
          </div>
        )}
        {skills.length > 0 && (
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[3px] mb-3" style={{ color: c }}>Core Competencies</h3>
            <div className="h-px mb-3" style={{ background: `${c}40` }} />
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {skills.flatMap(g => g.items).map((s, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[11px] text-gray-700">
                  <span style={{ color: c }}>▸</span> {s}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {projects.length > 0 && (
        <div className="mt-5">
          <h3 className="text-[13px] font-bold uppercase tracking-[3px] mb-3" style={{ color: c }}>Notable Projects</h3>
          <div className="h-px mb-3" style={{ background: `${c}40` }} />
          {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
        </div>
      )}

      {achievements.length > 0 && (
        <div className="mt-5">
          <h3 className="text-[13px] font-bold uppercase tracking-[3px] mb-3" style={{ color: c }}>Key Achievements</h3>
          <div className="h-px mb-3" style={{ background: `${c}40` }} />
          {achievements.map((a, i) => <AchievementItem key={i} {...a} style={style} />)}
        </div>
      )}

      <div className="grid grid-cols-2 gap-8 mt-5">
        {certifications.length > 0 && (
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[3px] mb-3" style={{ color: c }}>Certifications</h3>
            <div className="h-px mb-3" style={{ background: `${c}40` }} />
            {certifications.map((cert, i) => <CertificationItem key={i} {...cert} style={style} />)}
          </div>
        )}
        {languages.length > 0 && (
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[3px] mb-3" style={{ color: c }}>Languages</h3>
            <div className="h-px mb-3" style={{ background: `${c}40` }} />
            {languages.map((l, i) => <LanguageItem key={i} {...l} style={style} />)}
          </div>
        )}
      </div>
    </div>
  );
}
