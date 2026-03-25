import { FiPlus, FiTrash2, FiGlobe } from 'react-icons/fi';

const LEVELS = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'];
const LEVEL_COLOR = {
  Native:       'bg-green-100 text-green-700',
  Fluent:       'bg-blue-100 text-blue-700',
  Advanced:     'bg-indigo-100 text-indigo-700',
  Intermediate: 'bg-yellow-100 text-yellow-700',
  Basic:        'bg-gray-100 text-gray-600',
};
const LEVEL_WIDTH = { Native: '100%', Fluent: '85%', Advanced: '70%', Intermediate: '50%', Basic: '30%' };

const empty = () => ({ language: '', proficiency: 'Intermediate' });

export default function Languages({ data, onChange }) {
  const update = (i, field, value) =>
    onChange(data.map((item, idx) => idx === i ? { ...item, [field]: value } : item));

  const add = () => onChange([...data, empty()]);
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-200 flex items-center gap-2">
          <FiGlobe size={14} className="text-indigo-500" /> Languages
        </h2>
        <button onClick={add} className="btn-secondary text-xs py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
          No languages added yet
        </div>
      )}

      <div className="space-y-2">
        {data.map((lang, i) => (
          <div key={i} className="card p-4">
            <div className="flex items-center gap-3 mb-3">
              <input
                value={lang.language}
                onChange={e => update(i, 'language', e.target.value)}
                className="input flex-1" placeholder="English, Spanish, French..." />
              <select
                value={lang.proficiency}
                onChange={e => update(i, 'proficiency', e.target.value)}
                className="input w-36 text-xs">
                {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <button onClick={() => remove(i)} className="text-red-400 hover:text-red-600 p-1 shrink-0">
                <FiTrash2 size={14} />
              </button>
            </div>
            {/* Visual proficiency bar */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                  style={{ width: LEVEL_WIDTH[lang.proficiency] || '50%' }} />
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${LEVEL_COLOR[lang.proficiency] || ''}`}>
                {lang.proficiency}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
