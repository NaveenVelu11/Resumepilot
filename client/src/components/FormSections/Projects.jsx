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
        <h2 className="text-apple-label">Projects</h2>
        <button onClick={add} className="btn-secondary text-apple-label py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-[13px] rounded-lg border-2 border-dashed"
          style={{ borderColor: 'var(--token-border)', color: 'var(--token-text-tertiary)' }}>
          No projects added yet
        </div>
      )}

      {data.map((proj, i) => {
        const filtered = getFilteredTech(i);
        const isOpen = showSuggestions[i] && filtered.length > 0;
        return (
          <div key={i} className="card overflow-hidden transition-all duration-200" style={{ border: '1px solid var(--token-border)', borderRadius: '12px' }}>
            <button
              onClick={() => setExpanded(expanded === i ? -1 : i)}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors"
              style={{ borderBottom: expanded === i ? '1px solid var(--token-border)' : 'none' }}
            >
              <span className="text-apple-label truncate font-semibold transition-colors" style={{ color: expanded === i ? 'var(--token-accent)' : 'var(--token-text-primary)' }}>{proj.name || `Project ${i + 1}`}</span>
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
                  <label className="block text-apple-label mb-2">Project Name</label>
                  <input value={proj.name} onChange={e => update(i, 'name', e.target.value)} className="input" placeholder="My Awesome Project" />
                </div>

                <div>
                  <label className="block text-apple-label mb-2">Description & Bullets</label>
                  <DescriptionWithBullets
                    description={proj.description || ''}
                    bullets={proj.bullets || []}
                    onChange={updates => updateMultiple(i, updates)}
                    placeholder="Describe what you built — or paste a paragraph and click → Bullets"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-apple-label mb-2">Start Date</label>
                    <MonthYearPicker value={proj.startDate} onChange={v => update(i, 'startDate', v)} />
                  </div>
                  <div>
                    <label className="block text-apple-label mb-2">End Date</label>
                    <MonthYearPicker value={proj.endDate} onChange={v => update(i, 'endDate', v)} />
                  </div>
                </div>

                <div>
                  <label className="block text-apple-label mb-2 flex items-center gap-1">
                    <FiExternalLink size={11} /> Live Link
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-medium" style={{ color: 'var(--token-text-tertiary)' }}>https://</span>
                    <input
                      value={proj.link?.replace(/^https?:\/\//, '')}
                      onChange={e => update(i, 'link', e.target.value ? `https://${e.target.value.replace(/^https?:\/\//, '')}` : '')}
                      className="input pl-12 text-xs" placeholder="yourproject.com" />
                  </div>
                </div>

                <div>
                  <label className="block text-apple-label mb-2 flex items-center gap-1">
                    <FiGithub size={11} /> GitHub Repository
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-medium" style={{ color: 'var(--token-text-tertiary)' }}>github.com/</span>
                    <input
                      value={proj.github?.replace(/^(https?:\/\/)?(www\.)?github\.com\//, '')}
                      onChange={e => update(i, 'github', e.target.value ? `github.com/${e.target.value.replace(/^(https?:\/\/)?(www\.)?github\.com\//, '')}` : '')}
                      className="input pl-[84px] text-xs" placeholder="username/repo" />
                  </div>
                </div>

                <div>
                  <label className="block text-apple-label mb-2">Technologies</label>
                  <div className="flex flex-wrap gap-1.5 mb-2 min-h-[24px]">
                    {(proj.technologies || []).map((t, j) => (
                      <span key={j} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border"
                        style={{ color: 'var(--token-accent)', background: 'var(--token-accent-subtle)', borderColor: 'var(--token-accent-border)' }}>
                        {t}
                        <button onClick={() => removeTech(i, j)} className="hover:opacity-75"><FiX size={10} /></button>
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
                      <div className="absolute z-20 top-full mt-1 left-0 right-0 rounded-lg shadow-md overflow-hidden max-h-48 overflow-y-auto"
                        style={{ background: 'var(--token-surface)', border: '1px solid var(--token-border)' }}>
                        {filtered.map(s => (
                          <button key={s} onMouseDown={() => addTech(i, s)}
                            className="w-full text-left px-3 py-2 text-xs transition-colors"
                            style={{ color: 'var(--token-text-primary)' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'var(--token-bg-subtle)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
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
