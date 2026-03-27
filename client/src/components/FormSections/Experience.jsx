import { useState } from 'react';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp, FiZap } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { MonthYearPicker, CityInput } from './formUtils';
import DescriptionWithBullets from './DescriptionWithBullets';

const empty = () => ({ company: '', position: '', location: '', startDate: '', endDate: '', current: false, bullets: [''] });

export default function Experience({ data, onChange }) {
  const [expanded, setExpanded] = useState(0);
  const [aiLoading, setAiLoading] = useState(null);

  const update = (i, field, value) =>
    onChange(data.map((item, idx) => idx === i ? { ...item, [field]: value } : item));

  const updateMultiple = (i, updates) =>
    onChange(data.map((item, idx) => idx === i ? { ...item, ...updates } : item));

  const updateBullet = (i, j, value) => {
    const bullets = [...(data[i].bullets || [])];
    bullets[j] = value;
    update(i, 'bullets', bullets);
  };

  const addBullet = (i) => update(i, 'bullets', [...(data[i].bullets || []), '']);
  const removeBullet = (i, j) => update(i, 'bullets', data[i].bullets.filter((_, idx) => idx !== j));

  const improveBullet = async (i, j) => {
    const text = data[i].bullets[j];
    if (!text.trim()) return toast.error('Write a bullet point first');
    setAiLoading({ i, j });
    try {
      const res = await api.post('/ai/improve', { text, type: 'bullet' });
      updateBullet(i, j, res.data.result);
      toast.success('Bullet improved!');
    } catch { toast.error('AI unavailable'); }
    setAiLoading(null);
  };

  const add = () => { onChange([...data, empty()]); setExpanded(data.length); };
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-apple-label">Work Experience</h2>
        <button onClick={add} className="btn-secondary text-apple-label py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-[13px] rounded-lg border-2 border-dashed"
          style={{ borderColor: 'var(--token-border)', color: 'var(--token-text-tertiary)' }}>
          No experience added yet
        </div>
      )}

      {data.map((exp, i) => (
        <div key={i} className="card overflow-hidden transition-all duration-200" style={{ border: '1px solid var(--token-border)', borderRadius: '12px' }}>
          <button
            onClick={() => setExpanded(expanded === i ? -1 : i)}
            className="w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors"
            style={{ borderBottom: expanded === i ? '1px solid var(--token-border)' : 'none' }}
          >
            <span className="text-apple-label truncate font-semibold transition-colors" style={{ color: expanded === i ? 'var(--token-accent)' : 'var(--token-text-primary)' }}>{exp.position || exp.company || `Experience ${i + 1}`}</span>
            <div className="flex items-center gap-2">
              <button onClick={e => { e.stopPropagation(); remove(i); }} className="p-1 transition-colors" style={{ color: 'var(--color-danger-500)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--color-danger-600)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--color-danger-500)'}>
                <FiTrash2 size={13} />
              </button>
              {expanded === i ? <FiChevronUp size={14} style={{ color: 'var(--token-accent)' }} /> : <FiChevronDown size={14} style={{ color: 'var(--token-text-tertiary)' }} />}
            </div>
          </button>

          {expanded === i && (
            <div className="px-4 pb-4 space-y-4 pt-4" style={{ background: 'var(--token-surface)' }}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-apple-label mb-2">Company</label>
                  <input value={exp.company} onChange={e => update(i, 'company', e.target.value)} className="input" placeholder="Google" />
                </div>
                <div>
                  <label className="block text-apple-label mb-2">Position</label>
                  <input value={exp.position} onChange={e => update(i, 'position', e.target.value)} className="input" placeholder="Software Engineer" />
                </div>
              </div>

              <div>
                <label className="block text-apple-label mb-2">Location</label>
                <CityInput value={exp.location} onChange={v => update(i, 'location', v)} placeholder="City, State or Remote" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-apple-label mb-2">Start Date</label>
                  <MonthYearPicker value={exp.startDate} onChange={v => update(i, 'startDate', v)} />
                </div>
                <div>
                  <label className="block text-apple-label mb-2">End Date</label>
                  {exp.current
                    ? <div className="input text-xs flex items-center" style={{ color: 'var(--token-text-tertiary)', background: 'var(--token-bg-subtle)' }}>Present</div>
                    : <MonthYearPicker value={exp.endDate} onChange={v => update(i, 'endDate', v)} />
                  }
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
                <input type="checkbox" checked={exp.current} onChange={e => update(i, 'current', e.target.checked)}
                  className="rounded border" style={{ borderColor: 'var(--token-border)', accentColor: 'var(--token-accent)' }} />
                <span style={{ color: 'var(--token-text-secondary)' }}>Currently working here</span>
              </label>

              <div>
                <label className="block text-apple-label mb-2">Bullet Points</label>
                <DescriptionWithBullets
                  description={exp.description || ''}
                  bullets={exp.bullets || []}
                  onChange={updates => updateMultiple(i, updates)}
                  placeholder="Paste your job description or achievements — click → Bullets to convert"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
