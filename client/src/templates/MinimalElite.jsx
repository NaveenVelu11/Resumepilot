import { SectionAccent, Heading, SkillTag, ExperienceItem, EducationItem, ContactItem, CertificationItem, AchievementItem, LanguageItem, ProjectItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';

export default function MinimalElite({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  return (
    <div className="w-full h-fit min-h-[1123px] bg-white p-12 print:min-h-0 print:h-auto print:p-0" style={buildRootStyle(style)}>
      {/* Header */}
      <div className="mb-6 pb-4 border-b-2" style={{ borderColor: c }}>
        <Heading style={{ color: c }}>{p.fullName}</Heading>
        <div className="flex flex-wrap gap-4 mt-2">
          <ContactItem icon="✉" value={p.email} />
          <ContactItem icon="📞" value={p.phone} />
          <ContactItem icon="📍" value={p.location} />
          <ContactItem icon="🔗" value={p.linkedin} />
          <ContactItem icon="🌐" value={p.website} />
        </div>
      </div>

      {p.summary && (
        <SectionAccent title="Summary" style={style}>
          <p className="text-[12px] text-gray-600 leading-relaxed">{p.summary}</p>
        </SectionAccent>
      )}

      {experience.length > 0 && (
        <SectionAccent title="Experience" style={style}>
          {experience.map((e, i) => <ExperienceItem key={i} {...e} style={style} />)}
        </SectionAccent>
      )}

      {education.length > 0 && (
        <SectionAccent title="Education" style={style}>
          {education.map((e, i) => <EducationItem key={i} {...e} style={style} />)}
        </SectionAccent>
      )}

      {skills.length > 0 && (
        <SectionAccent title="Skills" style={style}>
          <div className="space-y-1.5">
            {skills.map((g, i) => (
              <div key={i} className="flex gap-2 items-start">
                {g.category && <span className="text-[11px] font-semibold text-gray-500 w-24 shrink-0 pt-0.5">{g.category}:</span>}
                <div className="flex flex-wrap gap-1">
                  {g.items.map((s, j) => <SkillTag key={j} style={style} variant="plain">{s}{j < g.items.length - 1 ? ',' : ''}</SkillTag>)}
                </div>
              </div>
            ))}
          </div>
        </SectionAccent>
      )}

      {projects.length > 0 && (
        <SectionAccent title="Projects" style={style}>
          {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
        </SectionAccent>
      )}
      {certifications.length > 0 && (
        <SectionAccent title="Certifications" style={style}>
          {certifications.map((c, i) => <CertificationItem key={i} {...c} style={style} />)}
        </SectionAccent>
      )}

      {achievements.length > 0 && (
        <SectionAccent title="Achievements" style={style}>
          {achievements.map((a, i) => <AchievementItem key={i} {...a} style={style} />)}
        </SectionAccent>
      )}

      {languages.length > 0 && (
        <SectionAccent title="Languages" style={style}>
          <div className="grid grid-cols-2 gap-x-6">
            {languages.map((l, i) => <LanguageItem key={i} {...l} style={style} />)}
          </div>
        </SectionAccent>
      )}
    </div>
  );
}
