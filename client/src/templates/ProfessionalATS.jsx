import { buildRootStyle } from '../utils/styleConfig';
import { dateRange } from '../utils/normalizeResume';

export default function ProfessionalATS({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor || '#000000';

  const SectionHeading = ({ children }) => (
    <h2 className="text-[13px] font-bold uppercase tracking-widest mb-2 mt-4" style={{ color: c, borderBottom: `1px solid ${c}`, paddingBottom: '2px' }}>
      {children}
    </h2>
  );

  return (
    <div className="w-full h-fit min-h-[1123px] bg-white p-12 print:p-0 print:min-h-0 print:h-auto"
      style={buildRootStyle(style)}>
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-[24px] font-bold text-gray-900 uppercase tracking-wider">{p.fullName}</h1>
        <div className="text-[11px] text-gray-700 mt-2">
          {[p.email, p.phone, p.location, p.linkedin, p.website].filter(Boolean).join('  |  ')}
        </div>
      </div>

      {p.summary && (
        <>
          <SectionHeading>Professional Summary</SectionHeading>
          <p className="text-[12px] text-gray-800 leading-relaxed text-justify">{p.summary}</p>
        </>
      )}

      {experience.length > 0 && (
        <>
          <SectionHeading>Professional Experience</SectionHeading>
          {experience.map((e, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline mb-0.5">
                <span className="font-bold text-[13px] text-gray-900">{e.position}</span>
                <span className="text-[11px] text-gray-700 font-semibold">{dateRange(e.startDate, e.endDate, e.current)}</span>
              </div>
              <div className="flex justify-between items-baseline mb-1.5">
                <span className="text-[12px] text-gray-800 font-medium italic">{e.company}{e.location ? `, ${e.location}` : ''}</span>
              </div>
              {e.description && <p className="text-[11px] text-gray-800 mb-1.5 leading-relaxed">{e.description}</p>}
              {e.bullets?.length > 0 && (
                <ul className="list-disc pl-5 space-y-1">
                  {e.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-800 leading-relaxed">{b}</li>)}
                </ul>
              )}
              {e.tools && e.tools.length > 0 && <div className="text-[11px] text-gray-600 mt-1.5"><span className="font-semibold">Technologies:</span> {e.tools.join(', ')}</div>}
            </div>
          ))}
        </>
      )}

      {skills.length > 0 && (
        <>
          <SectionHeading>Technical Skills</SectionHeading>
          <div className="text-[12px] text-gray-800 leading-relaxed">
            {skills.map((g, i) => (
              <div key={i} className="mb-1">
                {g.category && <span className="font-bold">{g.category}: </span>}
                {g.items.join(', ')}
              </div>
            ))}
          </div>
        </>
      )}

      {projects.length > 0 && (
        <>
          <SectionHeading>Key Projects</SectionHeading>
          {projects.map((pr, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline mb-0.5">
                <span className="font-bold text-[13px] text-gray-900">{pr.name}</span>
                {(pr.startDate || pr.endDate) && <span className="text-[11px] text-gray-700 font-semibold">{dateRange(pr.startDate, pr.endDate)}</span>}
              </div>
              <div className="text-[11px] text-gray-700 mb-1 italic">
                {[pr.link, pr.github].filter(Boolean).join(' | ')}
              </div>
              {pr.description && <p className="text-[11px] text-gray-800 leading-relaxed mb-1">{pr.description}</p>}
              {pr.bullets?.length > 0 && (
                <ul className="list-disc pl-5 space-y-1">
                  {pr.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-800 leading-relaxed">{b}</li>)}
                </ul>
              )}
              {pr.technologies?.length > 0 && <div className="text-[11px] text-gray-600 mt-1"><span className="font-semibold">Technologies:</span> {pr.technologies.join(', ')}</div>}
            </div>
          ))}
        </>
      )}

      {education.length > 0 && (
        <>
          <SectionHeading>Education</SectionHeading>
          {education.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline mb-0.5">
                <span className="font-bold text-[13px] text-gray-900">{e.school}</span>
                <span className="text-[11px] text-gray-700 font-semibold">{dateRange(e.startDate, e.endDate)}</span>
              </div>
              <div className="text-[12px] text-gray-800 italic mb-1">
                {e.degree}{e.field ? ` in ${e.field}` : ''}{e.gpa && ` (GPA: ${e.gpa})`}
              </div>
              {e.description && <p className="text-[11px] text-gray-800 leading-relaxed mb-1">{e.description}</p>}
              {e.bullets?.length > 0 && (
                <ul className="list-disc pl-5 space-y-1">
                  {e.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-800 leading-relaxed">{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {certifications.length > 0 && (
        <>
          <SectionHeading>Certifications</SectionHeading>
          {certifications.map((c, i) => (
            <div key={i} className="mb-2 flex justify-between items-baseline">
              <div className="text-[12px] text-gray-800">
                <span className="font-bold">{c.name}</span>
                {c.issuer && <span> — {c.issuer}</span>}
              </div>
              <span className="text-[11px] text-gray-700 font-semibold">{c.issueDate}</span>
            </div>
          ))}
        </>
      )}

      {achievements.length > 0 && (
        <>
          <SectionHeading>Achievements</SectionHeading>
          {achievements.map((a, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between items-baseline mb-0.5">
                <span className="font-bold text-[13px] text-gray-900">{a.title}</span>
                {a.date && <span className="text-[11px] text-gray-700 font-semibold">{a.date}</span>}
              </div>
              {a.issuer && <div className="text-[11px] text-gray-800 italic mb-1">{a.issuer}</div>}
              {a.description && <p className="text-[11px] text-gray-800 leading-relaxed mb-1">{a.description}</p>}
              {a.bullets?.length > 0 && (
                <ul className="list-disc pl-5 space-y-1">
                  {a.bullets.map((b, j) => <li key={j} className="text-[11px] text-gray-800 leading-relaxed">{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {languages.length > 0 && (
        <>
          <SectionHeading>Languages</SectionHeading>
          <div className="text-[12px] text-gray-800 leading-relaxed">
            {languages.map((l, i) => (
              <span key={i}><span className="font-bold">{l.language}:</span> {l.proficiency}{i < languages.length - 1 ? '  |  ' : ''}</span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
