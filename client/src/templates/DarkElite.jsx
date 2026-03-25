import { Heading, SkillTag, ExperienceItem, ContactItem, ProjectItem, CertificationItem, AchievementItem, LanguageItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';
import { dateRange } from '../utils/normalizeResume';

export default function DarkElite({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  const DarkSection = ({ title, children }) => (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] font-bold uppercase tracking-[3px]" style={{ color: c }}>{title}</span>
        <div className="flex-1 h-px" style={{ background: `${c}40` }} />
      </div>
      {children}
    </div>
  );

  return (
    <div className="w-[794px] min-h-[1123px]" style={{ ...buildRootStyle(style), background: '#0f172a', color: '#e2e8f0' }}>
      {/* Header */}
      <div className="px-10 py-10 border-b" style={{ borderColor: `${c}30` }}>
        <Heading style={{ color: c, fontSize: '26px' }}>{p.fullName}</Heading>
        <div className="flex flex-wrap gap-4 mt-2 text-slate-400">
          <ContactItem icon="✉" value={p.email} />
          <ContactItem icon="📞" value={p.phone} />
          <ContactItem icon="📍" value={p.location} />
          <ContactItem icon="🔗" value={p.linkedin} />
        </div>
        {p.summary && <p className="text-[12px] text-slate-400 mt-3 leading-relaxed max-w-2xl">{p.summary}</p>}
      </div>

      <div className="px-10 py-10 grid grid-cols-[1.5fr_1fr] gap-8">
        <div>
          {experience.length > 0 && (
            <DarkSection title="Experience">
              {experience.map((e, i) => (
                <div key={i} className="mb-4 last:mb-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-slate-100">{e.position}</div>
                      <div className="text-[12px]" style={{ color: c }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
                    </div>
                    <span className="text-[10px] text-slate-400">{dateRange(e.startDate, e.endDate, e.current)}</span>
                  </div>
                  {e.description && <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{e.description}</p>}
                  {e.bullets.length > 0 && (
                    <ul className="mt-1.5 space-y-0.5 pl-3 list-disc text-[11px] text-slate-400">
                      {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </DarkSection>
          )}
          {projects.length > 0 && (
            <DarkSection title="Projects">
              {projects.map((pr, i) => (
                <div key={i} className="mb-3 p-3 rounded-lg border" style={{ borderColor: `${c}25`, background: '#1e293b' }}>
                  <div className="font-semibold text-slate-100 text-[12px]">{pr.name}</div>
                  {pr.description && <p className="text-[11px] text-slate-400 mt-0.5">{pr.description}</p>}
                  {pr.bullets?.length > 0 && (
                    <ul className="mt-1.5 space-y-0.5 pl-3 list-disc text-[11px] text-slate-400">
                      {pr.bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  )}
                  {(pr.startDate || pr.endDate) && (
                    <div className="text-[10px] text-slate-500 mt-1">{pr.startDate}{pr.endDate ? ` – ${pr.endDate}` : ''}</div>
                  )}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {pr.technologies.map((t, j) => (
                      <span key={j} className="text-[10px] px-2 py-0.5 rounded" style={{ background: `${c}25`, color: c }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </DarkSection>
          )}

          {achievements.length > 0 && (
            <DarkSection title="Achievements">
              {achievements.map((a, i) => (
                <div key={i} className="mb-3 p-3 rounded-lg border" style={{ borderColor: `${c}25` }}>
                  <div className="font-semibold text-slate-100 text-[12px]">{a.title}</div>
                  {a.date && <div className="text-[10px] text-slate-500">{a.date}</div>}
                  {a.issuer && <div className="text-[10px] text-slate-400">{a.issuer}</div>}
                  {a.description && <p className="text-[11px] text-slate-400 mt-1">{a.description}</p>}
                  {a.bullets?.length > 0 && (
                    <ul className="mt-1 space-y-0.5 pl-3 list-disc text-[11px] text-slate-400">
                      {a.bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </DarkSection>
          )}

          {certifications.length > 0 && (
            <DarkSection title="Certifications">
              {certifications.map((cert, i) => (
                <div key={i} className="mb-2">
                  <div className="font-semibold text-slate-100 text-[12px]">{cert.name}</div>
                  <div className="text-[11px]" style={{ color: c }}>{cert.issuer}</div>
                  <div className="text-[10px] text-slate-500">{cert.issueDate}</div>
                </div>
              ))}
            </DarkSection>
          )}
        </div>
        <div>
          {education.length > 0 && (
            <DarkSection title="Education">
              {education.map((e, i) => (
                <div key={i} className="mb-3">
                  <div className="font-semibold text-slate-100 text-[12px]">{e.school}</div>
                  <div className="text-[11px] text-slate-400">{e.degree}{e.field ? ` in ${e.field}` : ''}</div>
                  <div className="text-[10px] text-slate-500">{e.startDate} – {e.endDate}</div>
                  {e.description && <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{e.description}</p>}
                  {e.bullets?.length > 0 && (
                    <ul className="mt-1 space-y-0.5 pl-3 list-disc text-[10px] text-slate-400">
                      {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </DarkSection>
          )}
          {skills.length > 0 && (
            <DarkSection title="Skills">
              {skills.map((g, i) => (
                <div key={i} className="mb-3">
                  {g.category && <div className="text-[10px] text-slate-400 mb-1">{g.category}</div>}
                  <div className="flex flex-wrap gap-1">
                    {g.items.map((s, j) => (
                      <span key={j} className="text-[10px] px-2 py-0.5 rounded-full border" style={{ borderColor: `${c}50`, color: c }}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </DarkSection>
          )}
          {languages.length > 0 && (
            <DarkSection title="Languages">
              {languages.map((l, i) => (
                <div key={i} className="mb-2">
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-slate-300">{l.language}</span>
                    <span className="text-slate-500">{l.proficiency}</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: { Native:'100%',Fluent:'85%',Advanced:'70%',Intermediate:'50%',Basic:'30%' }[l.proficiency] || '50%', background: c }} />
                  </div>
                </div>
              ))}
            </DarkSection>
          )}
        </div>
      </div>
    </div>
  );
}
