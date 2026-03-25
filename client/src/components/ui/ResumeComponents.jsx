import { dateRange } from '../../utils/normalizeResume';

/** Section wrapper with a styled title bar */
export function Section({ title, style = {}, children, className = '', titleClass = '' }) {
  return (
    <div className={`mb-[var(--section-gap)] ${className}`}>
      {title && (
        <div className={`flex items-center gap-2 mb-2 ${titleClass}`}>
          <span
            className="text-[length:var(--subheading-size)] font-bold uppercase tracking-widest"
            style={{ color: style.primaryColor || 'var(--primary)', letterSpacing: '2px' }}>
            {title}
          </span>
          <div className="flex-1 h-px" style={{ background: style.primaryColor || 'var(--primary)', opacity: 0.4 }} />
        </div>
      )}
      {children}
    </div>
  );
}

/** Section with a solid left border accent */
export function SectionAccent({ title, style = {}, children }) {
  return (
    <div className="mb-[var(--section-gap)]">
      {title && (
        <h3 className="text-[length:var(--subheading-size)] font-bold uppercase tracking-widest mb-2 pb-1 border-b-2"
          style={{ color: style.primaryColor || 'var(--primary)', borderColor: style.primaryColor || 'var(--primary)' }}>
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

/** Large name heading */
export function Heading({ children, style = {}, className = '' }) {
  return (
    <h1 className={`font-bold leading-tight ${className}`}
      style={{ fontSize: 'var(--heading-size)', ...style }}>
      {children}
    </h1>
  );
}

/** Generic text block */
export function Text({ children, className = '', style = {} }) {
  return (
    <p className={`leading-[var(--line-height)] text-gray-600 ${className}`} style={style}>
      {children}
    </p>
  );
}

/** Pill-style skill tag */
export function SkillTag({ children, style = {}, variant = 'pill' }) {
  const variants = {
    pill: 'px-2 py-0.5 rounded-full text-[10px] border',
    box: 'px-1.5 py-0.5 rounded text-[10px] border',
    dot: 'text-[11px] flex items-center gap-1.5 before:content-["•"] before:text-[var(--primary)]',
    plain: 'text-[11px]',
  };
  const primary = style.primaryColor || '#6366f1';
  const secondary = style.secondaryColor || '#64748b';
  return (
    <span className={`inline-block ${variants[variant]}`}
      style={variant !== 'dot' && variant !== 'plain' ? {
        borderColor: primary,
        color: primary,
        background: `${primary}18`,
      } : { color: secondary }}>
      {children}
    </span>
  );
}

/** Single experience/education entry */
export function ExperienceItem({ position, company, location, startDate, endDate, current, description, bullets = [], style = {} }) {
  return (
    <div className="mb-2 last:mb-0 break-inside-avoid">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-semibold text-gray-800 leading-tight text-[13px]">{position}</div>
          <div className="text-[11px]" style={{ color: style.secondaryColor || 'var(--secondary)' }}>
            {company}{location ? ` · ${location}` : ''}
          </div>
        </div>
        <span className="text-[11px] whitespace-nowrap shrink-0" style={{ color: style.secondaryColor || 'var(--secondary)' }}>
          {dateRange(startDate, endDate, current)}
        </span>
      </div>
      {description && <p className="text-[11px] text-gray-600 mt-1 leading-[1.45]">{description}</p>}
      {bullets.length > 0 && (
        <ul className="mt-1 space-y-0.5 pl-4 list-disc">
          {bullets.map((b, i) => (
            <li key={i} className="text-[11px] text-gray-600 leading-[1.45]">{b}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Education entry */
export function EducationItem({ school, degree, field, startDate, endDate, gpa, description, bullets = [], style = {} }) {
  return (
    <div className="mb-2 last:mb-0 break-inside-avoid">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-semibold text-gray-800 text-[13px]">{school}</div>
          <div className="text-[11px]" style={{ color: style.secondaryColor || 'var(--secondary)' }}>
            {degree}{field ? ` in ${field}` : ''}{gpa ? ` · GPA ${gpa}` : ''}
          </div>
        </div>
        <span className="text-[11px] whitespace-nowrap shrink-0" style={{ color: style.secondaryColor || 'var(--secondary)' }}>
          {dateRange(startDate, endDate)}
        </span>
      </div>
      {description && <p className="text-[12px] text-gray-600 mt-1 leading-relaxed">{description}</p>}
      {bullets.length > 0 && (
        <ul className="mt-1 space-y-0.5 pl-4 list-disc">
          {bullets.map((b, i) => <li key={i} className="text-[12px] text-gray-600 leading-relaxed">{b}</li>)}
        </ul>
      )}
    </div>
  );
}

/** Contact info row item */
export function ContactItem({ icon, value }) {
  if (!value) return null;
  return (
    <span className="flex items-center gap-1 text-[11px]">
      <span>{icon}</span>
      <span className="truncate max-w-[160px]">{value}</span>
    </span>
  );
}

/** Sidebar section title (for sidebar layouts) */
export function SidebarSectionTitle({ title, style = {} }) {
  return (
    <div className="mb-2">
      <span className="text-[10px] font-bold uppercase tracking-[2px]"
        style={{ color: style.primaryColor || 'var(--primary)' }}>
        {title}
      </span>
      <div className="h-px mt-1 opacity-40" style={{ background: style.primaryColor || 'var(--primary)' }} />
    </div>
  );
}

/** Certification entry */
export function CertificationItem({ name, issuer, issueDate, expiryDate, credentialId, style = {} }) {
  return (
    <div className="mb-2 last:mb-0">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-semibold text-gray-800 text-[12px]">{name}</div>
          <div className="text-[11px]" style={{ color: style.secondaryColor || 'var(--secondary)' }}>
            {issuer}{credentialId ? ` · ID: ${credentialId}` : ''}
          </div>
        </div>
        <span className="text-[11px] whitespace-nowrap shrink-0" style={{ color: style.secondaryColor || 'var(--secondary)' }}>
          {issueDate}{expiryDate ? ` – ${expiryDate}` : ''}
        </span>
      </div>
    </div>
  );
}

/** Project entry */
export function ProjectItem({ name, description, bullets = [], technologies = [], link, github, startDate, endDate, style = {} }) {
  return (
    <div className="mb-2 last:mb-0 break-inside-avoid">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-semibold text-gray-800">{name}</span>
          {link && <a href={link} className="text-[10px]" style={{ color: style.primaryColor || 'var(--primary)' }}>↗ Live</a>}
          {github && <a href={`https://${github}`} className="text-[10px]" style={{ color: style.primaryColor || 'var(--primary)' }}>↗ GitHub</a>}
        </div>
        {(startDate || endDate) && (
          <span className="text-[11px] whitespace-nowrap shrink-0" style={{ color: style.secondaryColor || 'var(--secondary)' }}>
            {dateRange(startDate, endDate)}
          </span>
        )}
      </div>
      {description && <p className="text-[11px] text-gray-600 mt-1 leading-[1.45]">{description}</p>}
      {bullets.length > 0 && (
        <ul className="mt-1 space-y-0.5 pl-4 list-disc">
          {bullets.map((b, i) => <li key={i} className="text-[11px] text-gray-600 leading-[1.45]">{b}</li>)}
        </ul>
      )}
      {technologies.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1.5">
          {technologies.map((t, i) => <SkillTag key={i} style={style} variant="box">{t}</SkillTag>)}
        </div>
      )}
    </div>
  );
}

/** Achievement entry */
export function AchievementItem({ title, description, bullets = [], date, issuer, style = {} }) {
  return (
    <div className="mb-2 last:mb-0 flex gap-2 break-inside-avoid">
      <span style={{ color: style.primaryColor || 'var(--primary)' }} className="mt-0.5 shrink-0">★</span>
      <div>
        <div className="font-semibold text-gray-800 text-[12px]">
          {title}
          {date && <span className="font-normal text-[10px] ml-1" style={{ color: style.secondaryColor || 'var(--secondary)' }}>· {date}</span>}
        </div>
        {issuer && <div className="text-[10px]" style={{ color: style.secondaryColor || 'var(--secondary)' }}>{issuer}</div>}
        {description && <p className="text-[11px] text-gray-600 mt-1 leading-[1.45]">{description}</p>}
        {bullets.length > 0 && (
          <ul className="mt-1 space-y-0.5 pl-3 list-disc">
            {bullets.map((b, i) => <li key={i} className="text-[11px] text-gray-600 leading-[1.45]">{b}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}

/** Language entry with proficiency bar */
export function LanguageItem({ language, proficiency, style = {} }) {
  const widths = { Native: '100%', Fluent: '85%', Advanced: '70%', Intermediate: '50%', Basic: '30%' };
  return (
    <div className="mb-2 last:mb-0">
      <div className="flex justify-between text-[11px] mb-0.5">
        <span className="font-medium text-gray-700">{language}</span>
        <span style={{ color: style.secondaryColor || 'var(--secondary)' }}>{proficiency}</span>
      </div>
      <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: widths[proficiency] || '50%', background: style.primaryColor || 'var(--primary)' }} />
      </div>
    </div>
  );
}
