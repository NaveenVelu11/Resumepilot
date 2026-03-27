import { FiPlus, FiTrash2, FiGlobe } from 'react-icons/fi';

const LEVELS = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'];
const LEVEL_COLOR = {
  Native:       'var(--color-success-100) var(--color-success-700)',
  Fluent:       'var(--color-accent-100) var(--color-accent-700)',
  Advanced:     'var(--token-accent-subtle) var(--token-accent)',
  Intermediate: 'var(--color-warning-100) var(--color-warning-700)',
  Basic:        'var(--token-bg-subtle) var(--token-text-secondary)',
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
        <h2 className="text-apple-label flex items-center gap-2 transition-colors" style={{ color: 'var(--token-text-primary)' }}>
          <FiGlobe size={14} style={{ color: 'var(--token-accent)' }} /> Languages
        </h2>
        <button onClick={add} className="btn-secondary text-apple-label py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-[13px] rounded-lg border-2 border-dashed"
          style={{ borderColor: 'var(--token-border)', color: 'var(--token-text-tertiary)' }}>
          No languages added yet
        </div>
      )}

      <div className="space-y-2">
        {data.map((lang, i) => (
          <div key={i} className="card p-4 transition-all duration-200" style={{ border: '1px solid var(--token-border)', borderRadius: '12px', background: 'var(--token-surface)' }}>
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
              <button onClick={() => remove(i)} className="p-1 shrink-0 transition-colors" style={{ color: 'var(--color-danger-500)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--color-danger-600)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--color-danger-500)'}>
                <FiTrash2 size={14} />
              </button>
            </div>
            {/* Visual proficiency bar */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--token-bg-subtle)' }}>
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ background: 'var(--token-accent)', width: LEVEL_WIDTH[lang.proficiency] || '50%' }} />
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                style={{
                  background: LEVEL_COLOR[lang.proficiency]?.split(' ')[0],
                  color: LEVEL_COLOR[lang.proficiency]?.split(' ')[1]
                }}>
                {lang.proficiency}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
