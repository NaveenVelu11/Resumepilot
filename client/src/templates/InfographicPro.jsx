import { Heading, ExperienceItem, EducationItem, ProjectItem, CertificationItem, AchievementItem, LanguageItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';

export default function InfographicPro({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  return (
    <div className="flex w-[794px] min-h-[1123px]" style={buildRootStyle(style)}>
      {/* Dark sidebar */}
      <div className="w-[230px] shrink-0 pt-10 pb-10 pl-10 pr-6 flex flex-col gap-6" style={{ background: '#1e293b', color: '#e2e8f0' }}>
        {/* Avatar circle */}
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full border-4 flex items-center justify-center text-2xl font-black mb-3"
            style={{ borderColor: c, color: c, background: `${c}15` }}>
            {p.firstName?.[0]}{p.lastName?.[0]}
          </div>
          <Heading className="text-[16px] text-white leading-tight">{p.fullName}</Heading>
          {p.location && <p className="text-[10px] text-slate-400 mt-1">{p.location}</p>}
        </div>

        {/* Contact */}
        <div>
          <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Contact</div>
          <div className="space-y-1.5 text-[10px] text-slate-400">
            {p.email && <div className="truncate">✉ {p.email}</div>}
            {p.phone && <div>📞 {p.phone}</div>}
            {p.linkedin && <div className="truncate">in {p.linkedin}</div>}
            {p.website && <div className="truncate">🌐 {p.website}</div>}
          </div>
        </div>

        {/* Skills with visual bars */}
        {skills.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-3" style={{ color: c }}>Skills</div>
            {skills.flatMap(g => g.items).slice(0, 10).map((s, i) => {
              const pct = 65 + (i % 4) * 9; // visual variety
              return (
                <div key={i} className="mb-2">
                  <div className="flex justify-between text-[10px] mb-0.5">
                    <span className="text-slate-300">{s}</span>
                    <span className="text-slate-400">{pct}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-slate-700 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: c }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Education</div>
            {education.map((e, i) => (
              <div key={i} className="mb-2">
                <div className="text-[11px] font-semibold text-slate-200">{e.school}</div>
                <div className="text-[10px] text-slate-400">{e.degree}{e.field ? ` · ${e.field}` : ''}</div>
                <div className="text-[9px] text-slate-400">{e.endDate}</div>
                {e.description && <p className="text-[9px] text-slate-400 mt-0.5 leading-relaxed">{e.description}</p>}
                {e.bullets?.length > 0 && (
                  <ul className="list-disc pl-4 mt-1 space-y-0.5">
                    {e.bullets.map((b, j) => <li key={j} className="text-[9px] text-slate-400">{b}</li>)}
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
              <div key={i} className="mb-2">
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span className="text-slate-300">{l.language}</span>
                  <span className="text-slate-400">{l.proficiency}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main */}
      <div className="flex-1 pt-10 pb-10 pl-6 pr-10 bg-white">
        {p.summary && (
          <div className="mb-5 p-4 rounded-xl" style={{ background: `${c}10`, borderLeft: `4px solid ${c}` }}>
            <p className="text-[12px] text-gray-600 leading-relaxed">{p.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded flex items-center justify-center text-white text-[9px]" style={{ background: c }}>▶</div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Experience</span>
            </div>
            {experience.map((e, i) => <ExperienceItem key={i} {...e} style={style} />)}
          </div>
        )}

        {projects.length > 0 && (
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded flex items-center justify-center text-white text-[9px]" style={{ background: c }}>◆</div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Projects</span>
            </div>
            {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
          </div>
        )}

        {achievements.length > 0 && (
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded flex items-center justify-center text-white text-[9px]" style={{ background: c }}>★</div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Achievements</span>
            </div>
            {achievements.map((a, i) => <AchievementItem key={i} {...a} style={style} />)}
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded flex items-center justify-center text-white text-[9px]" style={{ background: c }}>🏆</div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-gray-700">Certifications</span>
            </div>
            {certifications.map((cert, i) => <CertificationItem key={i} {...cert} style={style} />)}
          </div>
        )}
      </div>
    </div>
  );
}
