import { Section, Heading, SkillTag, ExperienceItem, EducationItem, ContactItem, SidebarSectionTitle, Text, CertificationItem, AchievementItem, LanguageItem, ProjectItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';

export default function ModernPro({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  return (
    <div className="flex h-fit min-h-[1123px] w-full bg-white print:min-h-0 print:h-auto" style={buildRootStyle(style)}>
      {/* Sidebar */}
      <div className="w-[240px] shrink-0 text-white flex flex-col" style={{ background: `color-mix(in srgb, ${c} 85%, #000 15%)` }}>
        <div className="pl-10 pr-6 pt-10 pb-6">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold mb-3">
            {p.firstName?.[0]}{p.lastName?.[0]}
          </div>
          <Heading className="text-white text-[18px]">{p.fullName}</Heading>
          {p.location && <p className="text-white/80 text-[11px] mt-1">{p.location}</p>}
        </div>
        <div className="pl-10 pr-6 pb-10 space-y-4 flex-1" style={{ background: `color-mix(in srgb, ${c} 70%, #000 30%)` }}>
          <div>
            <SidebarSectionTitle title="Contact" style={{ primaryColor: '#fff' }} />
            <div className="space-y-1.5 text-white/80">
              <ContactItem icon="✉" value={p.email} />
              <ContactItem icon="📞" value={p.phone} />
              <ContactItem icon="🔗" value={p.linkedin} />
              <ContactItem icon="🌐" value={p.website} />
            </div>
          </div>
          {skills.length > 0 && (
            <div>
              <SidebarSectionTitle title="Skills" style={{ primaryColor: '#fff' }} />
              {skills.map((g, i) => (
                <div key={i} className="mb-2">
                  {g.category && <p className="text-white/80 text-[10px] mb-1">{g.category}</p>}
                  <div className="flex flex-wrap gap-1">
                    {g.items.map((s, j) => (
                      <span key={j} className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
          {education.length > 0 && (
            <div>
              <SidebarSectionTitle title="Education" style={{ primaryColor: '#fff' }} />
              {education.map((e, i) => (
                <div key={i} className="mb-2 text-white/80">
                  <div className="font-semibold text-[12px] text-white">{e.school}</div>
                  <div className="text-[11px]">{e.degree}{e.field ? ` in ${e.field}` : ''}</div>
                  <div className="text-[10px] text-white/80">{e.startDate} – {e.endDate}</div>
                  {e.description && <p className="text-[10px] text-white/70 mt-0.5 leading-relaxed">{e.description}</p>}
                  {e.bullets?.length > 0 && (
                    <ul className="list-disc pl-4 mt-1 space-y-0.5">
                      {e.bullets.map((b, j) => <li key={j} className="text-[10px] text-white/70">{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
          {languages.length > 0 && (
            <div>
              <SidebarSectionTitle title="Languages" style={{ primaryColor: '#fff' }} />
              {languages.map((l, i) => (
                <div key={i} className="mb-2">
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-white">{l.language}</span>
                    <span className="text-white/80">{l.proficiency}</span>
                  </div>
                  <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white/70 rounded-full" style={{ width: { Native:'100%',Fluent:'85%',Advanced:'70%',Intermediate:'50%',Basic:'30%' }[l.proficiency] || '50%' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 pl-6 pr-10 py-10">
        {p.summary && (
          <Section title="Summary" style={style} className="break-inside-avoid">
            <Text className="text-[12px]">{p.summary}</Text>
          </Section>
        )}
        {experience.length > 0 && (
          <Section title="Experience" style={style} className="break-inside-avoid">
            {experience.map((e, i) => <ExperienceItem key={i} {...e} style={style} />)}
          </Section>
        )}
        {projects.length > 0 && (
          <Section title="Projects" style={style}>
            {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
          </Section>
        )}
        {achievements.length > 0 && (
          <Section title="Achievements" style={style}>
            {achievements.map((a, i) => <AchievementItem key={i} {...a} style={style} />)}
          </Section>
        )}
        {certifications.length > 0 && (
          <Section title="Certifications" style={style}>
            {certifications.map((c, i) => <CertificationItem key={i} {...c} style={style} />)}
          </Section>
        )}
      </div>
    </div>
  );
}
