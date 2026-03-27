import { useState } from 'react';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import DescriptionWithBullets from './DescriptionWithBullets';

const DEGREES = [
  'High School Diploma','Associate\'s','Bachelor\'s','B.A.','B.S.','B.Tech','B.E.',
  'Master\'s','M.A.','M.S.','M.Tech','M.E.','MBA','M.Phil.',
  'Ph.D.','Doctorate','J.D.','M.D.','Postdoctoral','Certificate','Diploma','Other',
];

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const YEARS = Array.from({ length: 50 }, (_, i) => String(new Date().getFullYear() + 2 - i));

function MonthYearPicker({ value, onChange, placeholder }) {
  const [month, year] = value ? value.split(' ') : ['', ''];
  const update = (m, y) => {
    if (!m && !y) { onChange(''); return; }
    onChange([m, y].filter(Boolean).join(' '));
  };
  return (
    <div className="flex gap-1">
      <select
        value={month}
        onChange={e => update(e.target.value, year)}
        className="input flex-1 text-xs py-1.5 pr-1"
      >
        <option value="">Month</option>
        {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
      </select>
      <select
        value={year}
        onChange={e => update(month, e.target.value)}
        className="input w-20 text-xs py-1.5 pr-1"
      >
        <option value="">Year</option>
        {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
      </select>
    </div>
  );
}

const empty = () => ({ school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '', bullets: [] });

export default function Education({ data, onChange }) {
  const [expanded, setExpanded] = useState(0);

  const update = (i, field, value) =>
    onChange(data.map((item, idx) => idx === i ? { ...item, [field]: value } : item));

  const updateMultiple = (i, updates) =>
    onChange(data.map((item, idx) => idx === i ? { ...item, ...updates } : item));

  const add = () => { onChange([...data, empty()]); setExpanded(data.length); };
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-apple-label">Education</h2>
        <button onClick={add} className="btn-secondary text-apple-label py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-[13px] rounded-lg border-2 border-dashed"
          style={{ borderColor: 'var(--token-border)', color: 'var(--token-text-tertiary)' }}>
          No education added yet
        </div>
      )}

      {data.map((edu, i) => (
        <div key={i} className="card overflow-hidden transition-all duration-200" style={{ border: '1px solid var(--token-border)', borderRadius: '12px' }}>
          <button
            onClick={() => setExpanded(expanded === i ? -1 : i)}
            className="w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors"
            style={{ borderBottom: expanded === i ? '1px solid var(--token-border)' : 'none' }}
          >
            <span className="text-apple-label truncate font-semibold transition-colors" style={{ color: expanded === i ? 'var(--token-accent)' : 'var(--token-text-primary)' }}>{edu.school || `Education ${i + 1}`}</span>
            <div className="flex items-center gap-2">
              <button onClick={e => { e.stopPropagation(); remove(i); }} className="p-1 transition-colors" style={{ color: 'var(--color-danger-500)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--color-danger-600)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--color-danger-500)'}>
                <FiTrash2 size={13} />
              </button>
              {expanded === i ? <FiChevronUp size={14} style={{ color: 'var(--token-accent)' }} /> : <FiChevronDown size={14} style={{ color: 'var(--token-text-tertiary)' }} />}
            </div>
          </button>

          {expanded === i && (
            <div className="px-4 pb-4 space-y-4 pt-4" style={{ background: 'var(--token-surface)' }}>
              <div>
                <label className="block text-apple-label mb-2">School / University</label>
                <input
                  value={edu.school}
                  onChange={e => update(i, 'school', e.target.value)}
                  className="input" placeholder="MIT" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-apple-label mb-2">Degree</label>
                  <select
                    value={edu.degree}
                    onChange={e => update(i, 'degree', e.target.value)}
                    className="input text-xs"
                  >
                    <option value="">Select degree</option>
                    {DEGREES.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-apple-label mb-2">Field of Study</label>
                  <input
                    value={edu.field}
                    onChange={e => update(i, 'field', e.target.value)}
                    className="input" placeholder="Computer Science" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-apple-label mb-2">Start Date</label>
                  <MonthYearPicker value={edu.startDate} onChange={v => update(i, 'startDate', v)} />
                </div>
                <div>
                  <label className="block text-apple-label mb-2">End Date</label>
                  <MonthYearPicker value={edu.endDate} onChange={v => update(i, 'endDate', v)} />
                </div>
              </div>

              <div>
                <label className="block text-apple-label mb-2">GPA (optional)</label>
                <input
                  value={edu.gpa}
                  onChange={e => update(i, 'gpa', e.target.value)}
                  className="input" placeholder="3.8" />
              </div>
              <div>
                <label className="block text-apple-label mb-2">Notes / Bullets (optional)</label>
                <DescriptionWithBullets
                  description={edu.description || ''}
                  bullets={edu.bullets || []}
                  onChange={updates => updateMultiple(i, updates)}
                  placeholder="Relevant coursework, honors — or paste and click → Bullets"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
