import { Heading, SkillTag, EducationItem, ContactItem, SidebarSectionTitle, ProjectItem, AchievementItem, CertificationItem, LanguageItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';
import { dateRange } from '../utils/normalizeResume';

export default function TimelinePro({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  return (
    <div className="flex w-[794px] min-h-[1123px] bg-white" style={buildRootStyle(style)}>
      {/* Narrow sidebar */}
      <div className="w-[200px] shrink-0 pt-10 pb-10 pl-10 pr-6 space-y-5" style={{ background: '#f8f9fa' }}>
        <div>
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white mb-3"
            style={{ background: c }}>
            {p.firstName?.[0]}{p.lastName?.[0]}
          </div>
          <Heading className="text-[16px] text-gray-800 leading-tight">{p.fullName}</Heading>
        </div>
        <div>
          <SidebarSectionTitle title="Contact" style={style} />
          <div className="space-y-1.5 text-gray-600">
            <ContactItem icon="✉" value={p.email} />
            <ContactItem icon="📞" value={p.phone} />
            <ContactItem icon="📍" value={p.location} />
            <ContactItem icon="🔗" value={p.linkedin} />
          </div>
        </div>
        {education.length > 0 && (
          <div>
            <SidebarSectionTitle title="Education" style={style} />
            {education.map((e, i) => (
              <div key={i} className="mb-2">
                <div className="font-semibold text-[11px] text-gray-700">{e.school}</div>
                <div className="text-[10px] text-gray-500">{e.degree}{e.field ? `, ${e.field}` : ''}</div>
                <div className="text-[10px] text-gray-400">{e.endDate}</div>
                {e.description && <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">{e.description}</p>}
                {e.bullets?.length > 0 && (
                  <ul className="list-disc pl-4 mt-1 space-y-0.5">
                    {e.bullets.map((b, j) => <li key={j} className="text-[10px] text-gray-500">{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {languages.length > 0 && (
          <div>
            <SidebarSectionTitle title="Languages" style={style} />
            {languages.map((l, i) => (
              <div key={i} className="mb-2">
                <div className="flex justify-between text-[11px] mb-0.5">
                  <span className="text-gray-700">{l.language}</span>
                  <span className="text-gray-500">{l.proficiency}</span>
                </div>
              </div>
            ))}
          </div>
        )}
        {skills.length > 0 && (
          <div>
            <SidebarSectionTitle title="Skills" style={style} />
            <div className="flex flex-wrap gap-1">
              {skills.flatMap(g => g.items).map((s, i) => (
                <span key={i} className="text-[10px] px-1.5 py-0.5 rounded border" style={{ borderColor: `${c}50`, color: c, background: `${c}10` }}>{s}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main: Timeline */}
      <div className="flex-1 pt-10 pb-10 pr-10 pl-6">
        {p.summary && (
          <div className="mb-5 p-4 rounded-xl" style={{ background: `${c}10` }}>
            <p className="text-[12px] text-gray-600 leading-relaxed">{p.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div className="mb-[var(--section-gap)]">
            <h3 className="text-[11px] font-bold uppercase tracking-widest mb-4" style={{ color: c }}>Experience</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[7px] top-2 bottom-2 w-px" style={{ background: `${c}30` }} />
              {experience.map((e, i) => (
                <div key={i} className="flex gap-4 mb-4 last:mb-0">
                  {/* Dot */}
                  <div className="w-3.5 h-3.5 rounded-full border-2 bg-white shrink-0 mt-1 z-10"
                    style={{ borderColor: c }} />
                  <div className="flex-1 pb-4 border-b border-gray-100 last:border-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-gray-800 text-[13px]">{e.position}</div>
                        <div className="text-[11px]" style={{ color: c }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
                      </div>
                      <span className="text-[10px] text-gray-400 whitespace-nowrap">{dateRange(e.startDate, e.endDate, e.current)}</span>
                    </div>
                    {e.description && <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">{e.description}</p>}
                    {e.bullets.length > 0 && (
                      <ul className="mt-1.5 space-y-0.5 pl-3 list-disc text-[11px] text-gray-600">
                        {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {projects.length > 0 && (
          <div className="mb-[var(--section-gap)]">
            <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Projects</h3>
            {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
          </div>
        )}

        {achievements.length > 0 && (
          <div className="mb-[var(--section-gap)]">
            <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Achievements</h3>
            {achievements.map((a, i) => <AchievementItem key={i} {...a} style={style} />)}
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: c }}>Certifications</h3>
            {certifications.map((cert, i) => <CertificationItem key={i} {...cert} style={style} />)}
          </div>
        )}
      </div>
    </div>
  );
}
