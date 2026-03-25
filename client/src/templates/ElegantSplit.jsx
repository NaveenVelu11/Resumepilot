import { Heading, SkillTag, ExperienceItem, EducationItem, ContactItem, ProjectItem, CertificationItem, AchievementItem, LanguageItem } from '../components/ui/ResumeComponents';
import { buildRootStyle } from '../utils/styleConfig';

export default function ElegantSplit({ data, style }) {
  const { personalInfo: p, experience, education, skills, projects, certifications, achievements, languages } = data;
  const c = style.primaryColor;

  return (
    <div className="flex w-[794px] min-h-[1123px] bg-white" style={buildRootStyle(style)}>
      {/* Thin decorative left strip */}
      <div className="w-[8px] shrink-0" style={{ background: `linear-gradient(180deg, ${c}, ${c}55)` }} />

      {/* Sidebar */}
      <div className="w-[210px] shrink-0 pl-8 pr-6 py-10 space-y-5 border-r border-gray-100">
        <div>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white mb-4"
            style={{ background: `linear-gradient(135deg, ${c}, ${c}99)` }}>
            {p.firstName?.[0]}{p.lastName?.[0]}
          </div>
          <Heading className="text-[17px] text-gray-800 leading-tight">{p.fullName}</Heading>
          {p.location && <p className="text-[11px] text-gray-400 mt-1">{p.location}</p>}
        </div>

        <div>
          <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Contact</div>
          <div className="space-y-1.5 text-[11px] text-gray-500">
            {p.email && <div className="truncate">{p.email}</div>}
            {p.phone && <div>{p.phone}</div>}
            {p.linkedin && <div className="truncate">{p.linkedin}</div>}
            {p.website && <div className="truncate">{p.website}</div>}
          </div>
        </div>

        {education.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Education</div>
            {education.map((e, i) => (
              <div key={i} className="mb-3 last:mb-0 pb-2">
                <EducationItem {...e} style={{...style, primaryColor: c, secondaryColor: '#9ca3af'}} />
              </div>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Skills</div>
            {skills.map((g, i) => (
              <div key={i} className="mb-2">
                {g.category && <div className="text-[9px] text-gray-400 mb-1">{g.category}</div>}
                <div className="flex flex-wrap gap-1">
                  {g.items.map((s, j) => (
                    <span key={j} className="text-[9px] px-2 py-0.5 rounded-full border"
                      style={{ borderColor: `${c}60`, color: c, background: `${c}12` }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {languages.length > 0 && (
          <div className="mt-5">
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Languages</div>
            {languages.map((l, i) => <LanguageItem key={i} {...l} style={{...style, secondaryColor: '#9ca3af'}} />)}
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 pl-6 pr-10 py-10 flex flex-col gap-6">
        {p.summary && (
          <div className="mb-5">
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-2" style={{ color: c }}>Profile</div>
            <p className="text-[12px] text-gray-600 leading-relaxed">{p.summary}</p>
          </div>
        )}

        {experience.length > 0 && (
          <div className="mb-5">
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-3" style={{ color: c }}>Experience</div>
            {experience.map((e, i) => (
              <div key={i} className="mb-4 last:mb-0 pl-3" style={{ borderLeft: `2px solid ${c}30` }}>
                <ExperienceItem {...e} style={style} />
              </div>
            ))}
          </div>
        )}

        {projects.length > 0 && (
          <div className="mb-5">
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-3" style={{ color: c }}>Projects</div>
            {projects.map((pr, i) => <ProjectItem key={i} {...pr} style={style} />)}
          </div>
        )}

        {achievements.length > 0 && (
          <div className="mb-5">
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-3" style={{ color: c }}>Achievements</div>
            {achievements.map((a, i) => <AchievementItem key={i} {...a} style={style} />)}
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[2px] mb-3" style={{ color: c }}>Certifications</div>
            {certifications.map((cert, i) => <CertificationItem key={i} {...cert} style={style} />)}
          </div>
        )}
      </div>
    </div>
  );
}
