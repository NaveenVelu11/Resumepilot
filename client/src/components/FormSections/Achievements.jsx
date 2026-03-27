import { useState } from 'react';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp, FiStar } from 'react-icons/fi';
import DescriptionWithBullets from './DescriptionWithBullets';

const empty = () => ({ title: '', description: '', bullets: [], date: '', issuer: '' });

export default function Achievements({ data, onChange }) {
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
        <h2 className="text-apple-label flex items-center gap-2 transition-colors" style={{ color: 'var(--token-text-primary)' }}>
          <FiStar size={14} style={{ color: 'var(--token-accent)' }} /> Achievements
        </h2>
        <button onClick={add} className="btn-secondary text-apple-label py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-[13px] rounded-lg border-2 border-dashed"
          style={{ borderColor: 'var(--token-border)', color: 'var(--token-text-tertiary)' }}>
          No achievements added yet
        </div>
      )}

      {data.map((ach, i) => (
        <div key={i} className="card overflow-hidden transition-all duration-200" style={{ border: '1px solid var(--token-border)', borderRadius: '12px' }}>
          <button
            onClick={() => setExpanded(expanded === i ? -1 : i)}
            className="w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors"
            style={{ borderBottom: expanded === i ? '1px solid var(--token-border)' : 'none' }}>
            <span className="text-apple-label truncate font-semibold transition-colors" style={{ color: expanded === i ? 'var(--token-accent)' : 'var(--token-text-primary)' }}>{ach.title || `Achievement ${i + 1}`}</span>
            <div className="flex items-center gap-2">
              <button onClick={(e) => { e.stopPropagation(); remove(i); }}
                className="p-1 transition-colors" style={{ color: 'var(--color-danger-500)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--color-danger-600)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--color-danger-500)'}><FiTrash2 size={13} /></button>
              {expanded === i ? <FiChevronUp size={14} style={{ color: 'var(--token-accent)' }} /> : <FiChevronDown size={14} style={{ color: 'var(--token-text-tertiary)' }} />}
            </div>
          </button>

          {expanded === i && (
            <div className="px-4 pb-4 space-y-4 pt-4" style={{ background: 'var(--token-surface)' }}>
              <div>
                <label className="block text-apple-label mb-2">Achievement Title</label>
                <input value={ach.title} onChange={e => update(i, 'title', e.target.value)}
                  className="input" placeholder="1st Place — National Hackathon 2023" />
              </div>
              <div>
                <label className="block text-apple-label mb-2">Issuer / Organization</label>
                <input value={ach.issuer} onChange={e => update(i, 'issuer', e.target.value)}
                  className="input" placeholder="Google, IEEE, University..." />
              </div>
              <div>
                <label className="block text-apple-label mb-2">Date</label>
                <input value={ach.date} onChange={e => update(i, 'date', e.target.value)}
                  className="input" placeholder="Oct 2023" />
              </div>
              <div>
                <label className="block text-apple-label mb-2">Description & Bullets</label>
                <DescriptionWithBullets
                  description={ach.description || ''}
                  bullets={ach.bullets || []}
                  onChange={updates => updateMultiple(i, updates)}
                  placeholder="Describe the achievement — or paste a paragraph and click → Bullets"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
