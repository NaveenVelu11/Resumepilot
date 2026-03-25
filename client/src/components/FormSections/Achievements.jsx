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
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-200 flex items-center gap-2">
          <FiStar size={14} className="text-indigo-500" /> Achievements
        </h2>
        <button onClick={add} className="btn-secondary text-xs py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
          No achievements added yet
        </div>
      )}

      {data.map((ach, i) => (
        <div key={i} className="card overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === i ? -1 : i)}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <span className="text-sm font-medium truncate">{ach.title || `Achievement ${i + 1}`}</span>
            <div className="flex items-center gap-2">
              <button onClick={(e) => { e.stopPropagation(); remove(i); }}
                className="text-red-400 hover:text-red-600 p-1"><FiTrash2 size={13} /></button>
              {expanded === i ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
            </div>
          </button>

          {expanded === i && (
            <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-3">
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Achievement Title</label>
                <input value={ach.title} onChange={e => update(i, 'title', e.target.value)}
                  className="input" placeholder="1st Place — National Hackathon 2023" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Issuer / Organization</label>
                <input value={ach.issuer} onChange={e => update(i, 'issuer', e.target.value)}
                  className="input" placeholder="Google, IEEE, University..." />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Date</label>
                <input value={ach.date} onChange={e => update(i, 'date', e.target.value)}
                  className="input" placeholder="Oct 2023" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">Description & Bullets</label>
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
