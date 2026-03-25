import { Heading, SkillTag, ExperienceItem, EducationItem, ContactItem, ProjectItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';

export default function CardBased({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  const Card = ({ title, children }) => (
    <div className="mb-4 rounded-xl overflow-hidden shadow-sm border border-gray-100">
      {title && (
        <div className="px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest text-white" style={{ background: c }}>
          {title}
        </div>
      )}
      <div className="px-5 py-4 bg-white">{children}</div>
    </div>
  );

  return (
    <div className="w-[794px] min-h-[1123px] p-10" style={{ ...buildRootStyle(style), background: '#f1f5f9' }}>
      {/* Header card */}
      <div className="rounded-2xl text-white px-8 py-6 mb-5 flex items-center justify-between" style={{ background: `linear-gradient(135deg, ${c}, ${c}bb)` }}>
        <div>
          <Heading className="text-white text-[22px]">{p.fullName}</Heading>
          {p.summary && <p className="text-white/80 text-[11px] mt-1 max-w-md">{p.summary}</p>}
        </div>
        <div className="text-right space-y-1 text-white/80">
          <ContactItem icon="✉" value={p.email} />
          <ContactItem icon="📞" value={p.phone} />
          <ContactItem icon="📍" value={p.location} />
          <ContactItem icon="🔗" value={p.linkedin} />
        </div>
      </div>

      <div className="grid grid-cols-[1.4fr_1fr] gap-4">
        <div>
          {experience.length > 0 && (
            <Card title="Experience">
              {experience.map((e, i) => <ExperienceItem key={i} {...e} style={style} />)}
            </Card>
          )}
          {projects.length > 0 && (
            <Card title="Projects">
              {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
            </Card>
          )}
        </div>
        <div>
          {education.length > 0 && (
            <Card title="Education">
              {education.map((e, i) => <EducationItem key={i} {...e} style={style} />)}
            </Card>
          )}
          {skills.length > 0 && (
            <Card title="Skills">
              {skills.map((g, i) => (
                <div key={i} className="mb-3 last:mb-0">
                  {g.category && <div className="text-[10px] font-semibold text-gray-600 uppercase mb-1">{g.category}</div>}
                  <div className="flex flex-wrap gap-1">
                    {g.items.map((s, j) => <SkillTag key={j} style={style} variant="pill">{s}</SkillTag>)}
                  </div>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
