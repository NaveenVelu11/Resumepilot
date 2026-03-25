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
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-200">Work Experience</h2>
        <button onClick={add} className="btn-secondary text-xs py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
          No experience added yet
        </div>
      )}

      {data.map((exp, i) => (
        <div key={i} className="card overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === i ? -1 : i)}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <span className="text-sm font-medium truncate">{exp.position || exp.company || `Experience ${i + 1}`}</span>
            <div className="flex items-center gap-2">
              <button onClick={e => { e.stopPropagation(); remove(i); }} className="text-red-400 hover:text-red-600 p-1">
                <FiTrash2 size={13} />
              </button>
              {expanded === i ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
            </div>
          </button>

          {expanded === i && (
            <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Company</label>
                  <input value={exp.company} onChange={e => update(i, 'company', e.target.value)} className="input" placeholder="Google" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Position</label>
                  <input value={exp.position} onChange={e => update(i, 'position', e.target.value)} className="input" placeholder="Software Engineer" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Location</label>
                <CityInput value={exp.location} onChange={v => update(i, 'location', v)} placeholder="City, State or Remote" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Start Date</label>
                  <MonthYearPicker value={exp.startDate} onChange={v => update(i, 'startDate', v)} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">End Date</label>
                  {exp.current
                    ? <div className="input text-xs text-gray-400 flex items-center">Present</div>
                    : <MonthYearPicker value={exp.endDate} onChange={v => update(i, 'endDate', v)} />
                  }
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input type="checkbox" checked={exp.current} onChange={e => update(i, 'current', e.target.checked)} className="rounded" />
                <span className="text-gray-600 dark:text-gray-400">Currently working here</span>
              </label>

              <div>
                <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">Bullet Points</label>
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
