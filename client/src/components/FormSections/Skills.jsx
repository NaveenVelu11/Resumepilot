import { useState, useEffect, useRef } from 'react';
import { FiPlus, FiTrash2, FiX } from 'react-icons/fi';

const SKILL_SUGGESTIONS = [
  'JavaScript','TypeScript','Python','Java','C++','C#','Go','Rust','PHP','Ruby','Swift','Kotlin',
  'React','Next.js','Vue.js','Angular','Svelte','Node.js','Express','NestJS','Django','FastAPI',
  'Spring Boot','Laravel','Rails','Flutter','React Native',
  'HTML','CSS','Tailwind CSS','SASS','Bootstrap','Material UI',
  'PostgreSQL','MySQL','MongoDB','Redis','SQLite','Firebase','Supabase',
  'AWS','GCP','Azure','Docker','Kubernetes','Terraform','CI/CD','GitHub Actions',
  'Git','REST API','GraphQL','WebSockets','Microservices','Linux',
  'Figma','Sketch','Adobe XD','Photoshop','Illustrator',
  'Machine Learning','TensorFlow','PyTorch','Pandas','NumPy','Scikit-learn',
  'Communication','Leadership','Problem Solving','Teamwork','Agile','Scrum',
];

const empty = () => ({ category: '', items: [] });

export default function Skills({ data, onChange }) {
  const [inputs, setInputs] = useState(() => data.map(() => ''));
  const [showSuggestions, setShowSuggestions] = useState({});
  const suggestionRefs = useRef({});

  // Sync inputs array length when data changes externally
  useEffect(() => {
    setInputs(prev => {
      if (prev.length === data.length) return prev;
      const next = data.map((_, i) => prev[i] ?? '');
      return next;
    });
  }, [data.length]);

  const updateCategory = (i, value) =>
    onChange(data.map((s, idx) => idx === i ? { ...s, category: value } : s));

  const addItem = (i, val) => {
    const v = (val ?? inputs[i])?.trim();
    if (!v) return;
    if (data[i].items.includes(v)) return;
    onChange(data.map((s, idx) => idx === i ? { ...s, items: [...(s.items || []), v] } : s));
    setInputs(prev => prev.map((x, idx) => idx === i ? '' : x));
    setShowSuggestions(prev => ({ ...prev, [i]: false }));
  };

  const removeItem = (i, j) =>
    onChange(data.map((s, idx) => idx === i ? { ...s, items: s.items.filter((_, k) => k !== j) } : s));

  const addGroup = () => {
    onChange([...data, empty()]);
    setInputs(prev => [...prev, '']);
  };

  const removeGroup = (i) => {
    onChange(data.filter((_, idx) => idx !== i));
    setInputs(prev => prev.filter((_, idx) => idx !== i));
  };

  const getFilteredSuggestions = (i) => {
    const val = inputs[i]?.toLowerCase() || '';
    return SKILL_SUGGESTIONS.filter(s =>
      s.toLowerCase().includes(val) && !data[i]?.items.includes(s)
    ).slice(0, 8);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-200">Skills</h2>
        <button onClick={addGroup} className="btn-secondary text-xs py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add Group
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
          No skills added yet
        </div>
      )}

      {data.map((group, i) => {
        const filtered = getFilteredSuggestions(i);
        const isOpen = showSuggestions[i] && filtered.length > 0;
        return (
          <div key={i} className="card p-4 space-y-3">
            <div className="flex items-center gap-2">
              <input
                value={group.category}
                onChange={e => updateCategory(i, e.target.value)}
                className="input flex-1"
                placeholder="Category (e.g. Frontend, Languages)"
              />
              <button onClick={() => removeGroup(i)} className="text-red-400 hover:text-red-600 p-1.5">
                <FiTrash2 size={14} />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5 min-h-[28px]">
              {(group.items || []).map((item, j) => (
                <span key={j} className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 rounded-full text-xs">
                  {item}
                  <button onClick={() => removeItem(i, j)} className="hover:text-red-500"><FiX size={10} /></button>
                </span>
              ))}
            </div>

            <div className="relative" ref={el => suggestionRefs.current[i] = el}>
              <div className="flex gap-2">
                <input
                  value={inputs[i] || ''}
                  onChange={e => {
                    setInputs(prev => prev.map((v, idx) => idx === i ? e.target.value : v));
                    setShowSuggestions(prev => ({ ...prev, [i]: true }));
                  }}
                  onFocus={() => setShowSuggestions(prev => ({ ...prev, [i]: true }))}
                  onBlur={() => setTimeout(() => setShowSuggestions(prev => ({ ...prev, [i]: false })), 150)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addItem(i))}
                  className="input flex-1 text-xs"
                  placeholder="Type skill and press Enter or pick below"
                />
                <button onClick={() => addItem(i)} className="btn-secondary text-xs px-3"><FiPlus size={12} /></button>
              </div>

              {isOpen && (
                <div className="absolute z-20 top-full mt-1 left-0 right-0 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-lg overflow-hidden">
                  {filtered.map(s => (
                    <button
                      key={s}
                      onMouseDown={() => addItem(i, s)}
                      className="w-full text-left px-3 py-1.5 text-xs hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-gray-700 dark:text-gray-300 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
