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
  const [directInput, setDirectInput] = useState('');
  const [showDirectSug, setShowDirectSug] = useState(false);
  const directRef = useRef(null);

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

  const addDirectSkill = (val) => {
    const v = val?.trim();
    if (!v) return;
    
    let newData = [...data];
    let generalIdx = newData.findIndex(g => g.category.toLowerCase() === 'general' || g.category === '');
    
    if (generalIdx === -1) {
      newData.push({ category: 'General', items: [v] });
    } else {
      if (newData[generalIdx].items.includes(v)) return;
      newData[generalIdx] = { ...newData[generalIdx], items: [...newData[generalIdx].items, v] };
    }
    onChange(newData);
    setDirectInput('');
    setShowDirectSug(false);
  };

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

  const getFilteredSuggestions = (val, currentItems = []) => {
    const q = val?.toLowerCase() || '';
    return SKILL_SUGGESTIONS.filter(s =>
      s.toLowerCase().includes(q) && !currentItems.includes(s)
    ).slice(0, 8);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-black uppercase tracking-[2px] text-black opacity-40">Master Skills</label>
          <button onClick={addGroup} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all border border-blue-100/50 hover:bg-blue-50 text-blue-600">
            <FiPlus size={12} /> Add Category
          </button>
        </div>

        <div className="relative" ref={directRef}>
          <div className="flex gap-2 p-2 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm focus-within:ring-4 focus-within:ring-blue-500/5 focus-within:border-blue-500/50 transition-all">
            <input
              value={directInput}
              onChange={e => { setDirectInput(e.target.value); setShowDirectSug(true); }}
              onFocus={() => setShowDirectSug(true)}
              onBlur={() => setTimeout(() => setShowDirectSug(false), 150)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addDirectSkill(directInput))}
              className="flex-1 bg-transparent border-none outline-none text-[14px] font-bold px-2"
              placeholder="Fast add skills (e.g. React, Python) and press Enter"
            />
            <button onClick={() => addDirectSkill(directInput)} className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white shadow-lg shadow-black/10 active:scale-95 transition-all">
              <FiPlus size={18} />
            </button>
          </div>

          {showDirectSug && getFilteredSuggestions(directInput).length > 0 && (
            <div className="absolute z-20 top-full mt-2 left-0 right-0 rounded-2xl shadow-2xl overflow-hidden bg-white border border-slate-100 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2 grid grid-cols-2 gap-1">
                {getFilteredSuggestions(directInput).map(s => (
                  <button key={s} onMouseDown={() => addDirectSkill(s)} className="w-full text-left px-4 py-2.5 text-[12px] font-bold rounded-lg transition-colors hover:bg-slate-50 text-slate-700">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {data.map((group, i) => {
          const filtered = getFilteredSuggestions(inputs[i], group.items);
          const isOpen = showSuggestions[i] && filtered.length > 0;
          return (
            <div key={i} className="group p-5 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <input
                  value={group.category}
                  onChange={e => updateCategory(i, e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-[13px] font-black uppercase tracking-wider text-black placeholder:opacity-30"
                  placeholder="CATEGORY NAME"
                />
                <button onClick={() => removeGroup(i)} className="p-2 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all">
                  <FiTrash2 size={14} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-4 min-h-[32px]">
                {(group.items || []).map((item, j) => (
                  <span key={j} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-extrabold transition-all border shadow-sm group/tag"
                    style={{ color: 'var(--token-text-primary)', background: '#fff', borderColor: 'var(--token-border)' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--token-accent)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--token-border)'}>
                    {item}
                    <button onClick={() => removeItem(i, j)} className="text-slate-300 hover:text-red-500 transition-colors"><FiX size={12} /></button>
                  </span>
                ))}
              </div>

              <div className="relative">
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
                    className="flex-1 h-10 px-4 rounded-xl border border-slate-100 bg-slate-50/50 text-[12px] font-bold outline-none focus:bg-white focus:border-slate-200 transition-all"
                    placeholder="Add specific skill..."
                  />
                  <button onClick={() => addItem(i)} className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 hover:text-black hover:bg-slate-100 transition-all flex items-center justify-center border border-slate-100 shadow-sm active:scale-95">
                    <FiPlus size={14} />
                  </button>
                </div>

                {isOpen && (
                  <div className="absolute z-20 top-full mt-2 left-0 right-0 rounded-xl shadow-2xl overflow-hidden bg-white border border-slate-100">
                    <div className="p-2 grid grid-cols-2 gap-1">
                      {filtered.map(s => (
                        <button key={s} onMouseDown={() => addItem(i, s)} className="w-full text-left px-3 py-2 text-[11px] font-bold rounded-lg transition-colors hover:bg-slate-50 text-slate-700">
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
