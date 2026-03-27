import { Heading, SkillTag, ExperienceItem, EducationItem, ContactItem, SidebarSectionTitle, ProjectItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';
import { dateRange } from '../utils/normalizeResume';

export default function TechFocus({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  return (
    <div className="flex h-fit min-h-[1123px] w-full bg-white print:min-h-0 print:h-auto" style={buildRootStyle(style)}>
      {/* Left sidebar */}
      <div className="w-[220px] shrink-0 pt-10 pb-10 pl-10 pr-6 flex flex-col gap-5" style={{ background: '#0f172a', color: '#e2e8f0' }}>
        <div>
          <div className="w-14 h-14 rounded-lg flex items-center justify-center text-xl font-bold mb-3"
            style={{ background: c, color: '#fff' }}>
            {p.firstName?.[0]}{p.lastName?.[0]}
          </div>
          <Heading className="text-[16px] leading-tight" style={{ color: '#f1f5f9' }}>{p.fullName}</Heading>
        </div>

        <div>
          <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Contact</div>
          <div className="space-y-1.5 text-slate-400 text-[10px]">
            {p.email && <div className="truncate">✉ {p.email}</div>}
            {p.phone && <div>📞 {p.phone}</div>}
            {p.location && <div>📍 {p.location}</div>}
            {p.linkedin && <div className="truncate">🔗 {p.linkedin}</div>}
            {p.website && <div className="truncate">🌐 {p.website}</div>}
          </div>
        </div>

        {skills.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Tech Stack</div>
            {skills.map((g, i) => (
              <div key={i} className="mb-3">
                {g.category && <div className="text-[9px] text-slate-400 uppercase mb-1">{g.category}</div>}
                <div className="flex flex-wrap gap-1">
                  {g.items.map((s, j) => (
                    <span key={j} className="text-[9px] px-1.5 py-0.5 rounded font-mono border"
                      style={{ borderColor: `${c}50`, color: c, background: `${c}15` }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {education.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Education</div>
            {education.map((e, i) => (
              <div key={i} className="mb-2">
                <div className="text-[11px] font-semibold text-slate-200">{e.school}</div>
                <div className="text-[10px] text-slate-400">{e.degree}{e.field ? ` · ${e.field}` : ''}</div>
                <div className="text-[9px] text-slate-400">{e.endDate}</div>
                {e.description && <p className="text-[9px] text-slate-500 mt-1 mb-1 leading-relaxed">{e.description}</p>}
                {e.bullets?.length > 0 && (
                  <ul className="mt-0.5 space-y-0.5 pl-3 list-disc text-[9px] text-slate-500">
                    {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {languages.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Languages</div>
            {languages.map((l, i) => (
              <div key={i} className="mb-1.5">
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span className="text-slate-300">{l.language}</span>
                  <span className="text-slate-400">{l.proficiency}</span>
                </div>
                <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: { Native:'100%',Fluent:'85%',Advanced:'70%',Intermediate:'50%',Basic:'30%' }[l.proficiency] || '50%', background: c }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 pt-10 pb-10 pr-10 pl-6 flex flex-col gap-6">
        {p.summary && (
          <div className="mb-5 p-3 rounded-lg border-l-4 bg-gray-50" style={{ borderColor: c }}>
            <p className="text-[12px] text-gray-600 leading-relaxed">{p.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c }}>Experience</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            {experience.map((e, i) => (
              <div key={i} className="mb-4 last:mb-0">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-gray-800">{e.position}</div>
                    <div className="text-[11px] font-mono" style={{ color: c }}>{e.company}{e.location ? ` @ ${e.location}` : ''}</div>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono whitespace-nowrap">{dateRange(e.startDate, e.endDate, e.current)}</span>
                </div>
                {e.description && <p className="text-[11px] text-gray-500 mt-1 mb-1 leading-relaxed">{e.description}</p>}
                {e.bullets.length > 0 && (
                  <ul className="mt-1.5 space-y-0.5 pl-4 list-disc text-[11px] text-gray-600">
                    {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c }}>Projects</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
          </div>
        )}
        {certifications.length > 0 && (
          <div className="mt-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c }}>Certifications</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            {certifications.map((cert, i) => (
              <div key={i} className="mb-2 flex justify-between">
                <div>
                  <span className="font-semibold text-gray-800 text-[12px]">{cert.name}</span>
                  {cert.issuer && <span className="text-[11px] font-mono ml-1" style={{ color: c }}>— {cert.issuer}</span>}
                </div>
                <span className="text-[10px] text-gray-400 font-mono">{cert.issueDate}</span>
              </div>
            ))}
          </div>
        )}

        {achievements.length > 0 && (
          <div className="mt-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c }}>Achievements</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            {achievements.map((a, i) => (
              <div key={i} className="mb-2 flex gap-2">
                <span style={{ color: c }} className="shrink-0">★</span>
                <div>
                  <span className="font-semibold text-gray-800 text-[12px]">{a.title}</span>
                  {a.date && <span className="text-[10px] text-gray-400 ml-1">{a.date}</span>}
                  {a.description && <p className="text-[11px] text-gray-500">{a.description}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
