import { Heading, SkillTag, ExperienceItem, EducationItem, ContactItem, ProjectItem, CertificationItem, AchievementItem, LanguageItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';

export default function CreativeGrid({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  return (
    <div className="w-[794px] min-h-[1123px] bg-white" style={buildRootStyle(style)}>
      {/* Bold top header */}
      <div className="px-10 py-10" style={{ background: `${c}15` }}>
        <div className="flex items-end justify-between">
          <div>
            <Heading style={{ color: c, fontSize: '28px' }}>{p.fullName}</Heading>
            {p.summary && <p className="text-[12px] text-gray-500 mt-1 max-w-lg">{p.summary}</p>}
          </div>
          <div className="text-right space-y-1">
            <ContactItem icon="✉" value={p.email} />
            <ContactItem icon="📞" value={p.phone} />
            <ContactItem icon="📍" value={p.location} />
            <ContactItem icon="🔗" value={p.linkedin} />
          </div>
        </div>
      </div>

      {/* Skills grid bar */}
      {skills.length > 0 && (
        <div className="px-10 py-3 flex flex-wrap gap-1.5 border-b" style={{ borderColor: `${c}30` }}>
          {skills.flatMap(g => g.items).map((s, i) => (
            <SkillTag key={i} style={style} variant="pill">{s}</SkillTag>
          ))}
        </div>
      )}

      <div className="px-10 py-10 grid grid-cols-[1fr_1fr] gap-6">
        {/* Left column */}
        <div>
          {experience.length > 0 && (
            <div className="mb-[var(--section-gap)]">
              <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Experience</h3>
              {experience.map((e, i) => (
                <div key={i} className="mb-3 pl-3 border-l-2" style={{ borderColor: `${c}50` }}>
                  <ExperienceItem {...e} style={style} />
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Projects</h3>
              {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
            </div>
          )}
          {achievements.length > 0 && (
            <div className="mt-[var(--section-gap)]">
              <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Achievements</h3>
              {achievements.map((a, i) => <AchievementItem key={i} {...a} style={style} />)}
            </div>
          )}
          {certifications.length > 0 && (
            <div className="mt-[var(--section-gap)]">
              <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Certifications</h3>
              {certifications.map((cert, i) => <CertificationItem key={i} {...cert} style={style} />)}
            </div>
          )}
        </div>

        {/* Right column */}
        <div>
          {education.length > 0 && (
            <div className="mb-[var(--section-gap)]">
              <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Education</h3>
              {education.map((e, i) => (
                <div key={i} className="mb-3 p-3 rounded-lg" style={{ background: `${c}08` }}>
                  <EducationItem {...e} style={style} />
                </div>
              ))}
            </div>
          )}
          {skills.length > 0 && (
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Skills by Category</h3>
              {skills.map((g, i) => (
                <div key={i} className="mb-3">
                  <div className="text-[11px] font-semibold text-gray-500 mb-1">{g.category}</div>
                  <div className="flex flex-wrap gap-1">
                    {g.items.map((s, j) => <SkillTag key={j} style={style} variant="pill">{s}</SkillTag>)}
                  </div>
                </div>
              ))}
            </div>
          )}
          {languages.length > 0 && (
            <div className="mt-[var(--section-gap)]">
              <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Languages</h3>
              {languages.map((l, i) => <LanguageItem key={i} {...l} style={style} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
