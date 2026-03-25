import { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp, FiX, FiGithub, FiExternalLink } from 'react-icons/fi';
import { MonthYearPicker } from './formUtils';
import DescriptionWithBullets from './DescriptionWithBullets';

const TECH_SUGGESTIONS = [
  'JavaScript','TypeScript','Python','Java','C++','C#','Go','Rust','PHP','Ruby','Swift','Kotlin',
  'React','Next.js','Vue.js','Angular','Svelte','Node.js','Express','NestJS','Django','FastAPI',
  'Spring Boot','Laravel','Rails','Flutter','React Native',
  'HTML','CSS','Tailwind CSS','SASS','Bootstrap',
  'PostgreSQL','MySQL','MongoDB','Redis','Firebase','Supabase',
  'AWS','GCP','Azure','Docker','Kubernetes','GraphQL','REST API',
  'TensorFlow','PyTorch','OpenAI API','Figma','Storybook',
];

const empty = () => ({ name: '', description: '', bullets: [], technologies: [], link: '', github: '', startDate: '', endDate: '' });

export default function Projects({ data, onChange }) {
  const [expanded, setExpanded] = useState(0);
  const [techInputs, setTechInputs] = useState({});
  const [showSuggestions, setShowSuggestions] = useState({});

  useEffect(() => {
    setTechInputs(prev => {
      const next = {};
      data.forEach((_, i) => { next[i] = prev[i] ?? ''; });
      return next;
    });
  }, [data.length]);

  const update = (i, field, value) =>
    onChange(data.map((item, idx) => idx === i ? { ...item, [field]: value } : item));

  const updateMultiple = (i, updates) =>
    onChange(data.map((item, idx) => idx === i ? { ...item, ...updates } : item));

  const addTech = (i, val) => {
    const v = (val ?? techInputs[i])?.trim();
    if (!v || data[i].technologies.includes(v)) return;
    update(i, 'technologies', [...(data[i].technologies || []), v]);
    setTechInputs(prev => ({ ...prev, [i]: '' }));
    setShowSuggestions(prev => ({ ...prev, [i]: false }));
  };

  const removeTech = (i, j) =>
    update(i, 'technologies', data[i].technologies.filter((_, k) => k !== j));

  const add = () => { onChange([...data, empty()]); setExpanded(data.length); };
  const remove = (i) => { onChange(data.filter((_, idx) => idx !== i)); };

  const getFilteredTech = (i) => {
    const val = techInputs[i]?.toLowerCase() || '';
    return TECH_SUGGESTIONS.filter(s =>
      s.toLowerCase().includes(val) && !data[i]?.technologies.includes(s)
    ).slice(0, 8);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-200">Projects</h2>
        <button onClick={add} className="btn-secondary text-xs py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
          No projects added yet
        </div>
      )}

      {data.map((proj, i) => {
        const filtered = getFilteredTech(i);
        const isOpen = showSuggestions[i] && filtered.length > 0;
        return (
          <div key={i} className="card overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === i ? -1 : i)}
              className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="text-sm font-medium truncate">{proj.name || `Project ${i + 1}`}</span>
              <div className="flex items-center gap-2">
                <button onClick={e => { e.stopPropagation(); remove(i); }} className="text-red-400 hover:text-red-600 p-1">
                  <FiTrash2 size={13} />
                </button>
                {expanded === i ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
              </div>
            </button>

            {expanded === i && (
              <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-3">
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Project Name</label>
                  <input value={proj.name} onChange={e => update(i, 'name', e.target.value)} className="input" placeholder="My Awesome Project" />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">Description & Bullets</label>
                  <DescriptionWithBullets
                    description={proj.description || ''}
                    bullets={proj.bullets || []}
                    onChange={updates => updateMultiple(i, updates)}
                    placeholder="Describe what you built — or paste a paragraph and click → Bullets"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Start Date</label>
                    <MonthYearPicker value={proj.startDate} onChange={v => update(i, 'startDate', v)} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">End Date</label>
                    <MonthYearPicker value={proj.endDate} onChange={v => update(i, 'endDate', v)} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <FiExternalLink size={11} /> Live Link
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">https://</span>
                    <input
                      value={proj.link?.replace(/^https?:\/\//, '')}
                      onChange={e => update(i, 'link', e.target.value ? `https://${e.target.value.replace(/^https?:\/\//, '')}` : '')}
                      className="input pl-14 text-xs" placeholder="yourproject.com" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <FiGithub size={11} /> GitHub Repository
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">github.com/</span>
                    <input
                      value={proj.github?.replace(/^(https?:\/\/)?(www\.)?github\.com\//, '')}
                      onChange={e => update(i, 'github', e.target.value ? `github.com/${e.target.value.replace(/^(https?:\/\/)?(www\.)?github\.com\//, '')}` : '')}
                      className="input pl-[88px] text-xs" placeholder="username/repo" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-2 text-gray-600 dark:text-gray-400">Technologies</label>
                  <div className="flex flex-wrap gap-1.5 mb-2 min-h-[24px]">
                    {(proj.technologies || []).map((t, j) => (
                      <span key={j} className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 rounded-full text-xs">
                        {t}
                        <button onClick={() => removeTech(i, j)} className="hover:text-red-500"><FiX size={10} /></button>
                      </span>
                    ))}
                  </div>
                  <div className="relative">
                    <div className="flex gap-2">
                      <input
                        value={techInputs[i] || ''}
                        onChange={e => {
                          setTechInputs(prev => ({ ...prev, [i]: e.target.value }));
                          setShowSuggestions(prev => ({ ...prev, [i]: true }));
                        }}
                        onFocus={() => setShowSuggestions(prev => ({ ...prev, [i]: true }))}
                        onBlur={() => setTimeout(() => setShowSuggestions(prev => ({ ...prev, [i]: false })), 150)}
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTech(i))}
                        className="input flex-1 text-xs"
                        placeholder="Type tech and press Enter (React, Node.js...)" />
                      <button onClick={() => addTech(i)} className="btn-secondary text-xs px-3"><FiPlus size={12} /></button>
                    </div>
                    {isOpen && (
                      <div className="absolute z-20 top-full mt-1 left-0 right-0 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-lg overflow-hidden">
                        {filtered.map(s => (
                          <button key={s} onMouseDown={() => addTech(i, s)}
                            className="w-full text-left px-3 py-1.5 text-xs hover:bg-indigo-50 dark:hover:bg-indigo-900/30 text-gray-700 dark:text-gray-300 transition-colors">
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
