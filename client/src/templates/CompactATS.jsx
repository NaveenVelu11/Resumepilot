import { buildRootStyle } from '../utils/styleConfig';
import { dateRange } from '../utils/normalizeResume';

export default function CompactATS({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  const Divider = () => <div className="h-px bg-gray-300 my-3" />;

  return (
    <div className="w-full h-fit min-h-[1123px] bg-white p-10 print:p-0 print:min-h-0 print:h-auto"
      style={buildRootStyle(style)}>
      {/* Header — plain text, ATS safe */}
      <div className="text-center mb-4">
        <h1 className="text-[20px] font-bold text-gray-900 uppercase tracking-wide">{p.fullName}</h1>
        <div className="text-[11px] text-gray-600 mt-1">
          {[p.email, p.phone, p.location, p.linkedin, p.website].filter(Boolean).join(' | ')}
        </div>
      </div>
      <Divider />

      {p.summary && (
        <>
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-800 mb-1">Summary</h2>
            <p className="text-[11px] text-gray-700 leading-relaxed">{p.summary}</p>
          </div>
          <Divider />
        </>
      )}

      {experience.length > 0 && (
        <>
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-800 mb-2">Work Experience</h2>
            {experience.map((e, i) => (
              <div key={i} className="mb-3 break-inside-avoid">
                <div className="flex justify-between">
                  <span className="font-bold text-[12px] text-gray-800">{e.position}</span>
                  <span className="text-[11px] text-gray-600">{dateRange(e.startDate, e.endDate, e.current)}</span>
                </div>
                <div className="text-[11px] text-gray-600">{e.company}{e.location ? `, ${e.location}` : ''}</div>
                {e.description && <p className="text-[11px] text-gray-700 mt-0.5 leading-relaxed">{e.description}</p>}
                {e.bullets.length > 0 && (
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    {e.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-700">{b}</li>)}
                  </ul>
                )}
                {e.tools && e.tools.length > 0 && <div className="text-[11px] text-gray-500 mt-1">{e.tools.join(' · ')}</div>}
                {e.link && <div className="text-[11px] text-gray-600 mt-1">🔗 {e.link}</div>}
              </div>
            ))}
          </div>
          <Divider />
        </>
      )}

      {education.length > 0 && (
        <>
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-800 mb-2">Education</h2>
            {education.map((e, i) => (
              <div key={i} className="mb-2 break-inside-avoid">
                <div className="flex justify-between">
                  <div>
                    <span className="font-bold text-[12px] text-gray-800">{e.degree}{e.field ? ` in ${e.field}` : ''}</span>
                    <span className="text-[11px] text-gray-600"> — {e.school}</span>
                    {e.gpa && <span className="text-[11px] text-gray-500"> | GPA: {e.gpa}</span>}
                  </div>
                  <span className="text-[11px] text-gray-600 whitespace-nowrap">{e.startDate} – {e.endDate}</span>
                </div>
                {e.description && <p className="text-[11px] text-gray-700 mt-0.5 leading-relaxed">{e.description}</p>}
                {e.bullets?.length > 0 && (
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    {e.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-700">{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <Divider />
        </>
      )}

      {skills.length > 0 && (
        <>
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-800 mb-2">Skills</h2>
            {skills.map((g, i) => (
              <div key={i} className="text-[11px] text-gray-700 mb-1 break-inside-avoid">
                {g.category && <span className="font-semibold">{g.category}: </span>}
                {g.items.join(', ')}
              </div>
            ))}
          </div>
          {projects.length > 0 && <Divider />}
        </>
      )}

      {projects.length > 0 && (
        <>
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-800 mb-2">Projects</h2>
            {projects.map((pr, i) => (
              <div key={i} className="mb-3 break-inside-avoid">
                <div className="flex justify-between">
                  <span className="font-bold text-[12px] text-gray-800">{pr.name}</span>
                  {(pr.startDate || pr.endDate) && <span className="text-[11px] text-gray-600">{pr.startDate}{pr.endDate ? ` – ${pr.endDate}` : ''}</span>}
                </div>
                {pr.technologies.length > 0 && <div className="text-[11px] text-gray-500 mb-1">{pr.technologies.join(' · ')}</div>}
                {pr.description && <p className="text-[11px] text-gray-700 leading-relaxed">{pr.description}</p>}
                {pr.bullets?.length > 0 && (
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    {pr.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-700">{b}</li>)}
                  </ul>
                )}
                {pr.link && <div className="text-[11px] text-gray-600 mt-1">🔗 {pr.link}</div>}
                {pr.github && <div className="text-[11px] text-gray-600">GitHub: {pr.github}</div>}
              </div>
            ))}
          </div>
        </>
      )}

      {certifications.length > 0 && (
        <>
          <Divider />
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-800 mb-2">Certifications</h2>
            {certifications.map((c, i) => (
              <div key={i} className="mb-2 break-inside-avoid">
                <div className="flex justify-between">
                  <div>
                    <span className="font-semibold text-[12px] text-gray-800">{c.name}</span>
                    {c.issuer && <span className="text-[11px] text-gray-500"> — {c.issuer}</span>}
                    {c.credentialId && <span className="text-[11px] text-gray-400"> | ID: {c.credentialId}</span>}
                  </div>
                  <span className="text-[11px] text-gray-500 whitespace-nowrap">{c.issueDate}</span>
                </div>
                {c.description && <p className="text-[11px] text-gray-700 mt-0.5 leading-relaxed">{c.description}</p>}
                {c.bullets?.length > 0 && (
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    {c.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-700">{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {achievements.length > 0 && (
        <>
          <Divider />
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-800 mb-2">Achievements</h2>
            {achievements.map((a, i) => (
              <div key={i} className="mb-2 break-inside-avoid">
                <div className="flex justify-between">
                  <span className="font-semibold text-[12px] text-gray-800">{a.title}</span>
                  {a.date && <span className="text-[11px] text-gray-600">{a.date}</span>}
                </div>
                {a.issuer && <div className="text-[11px] text-gray-500">{a.issuer}</div>}
                {a.description && <p className="text-[11px] text-gray-700 mt-0.5 leading-relaxed">{a.description}</p>}
                {a.bullets?.length > 0 && (
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    {a.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-700">{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {languages.length > 0 && (
        <>
          <Divider />
          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-gray-800 mb-2">Languages</h2>
            <div className="text-[11px] text-gray-700">
              {languages.map((l, i) => (
                <span key={i}>{l.language} ({l.proficiency}){i < languages.length - 1 ? ' · ' : ''}</span>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
