import { useState } from 'react';
import { FiList, FiZap, FiPlus, FiTrash2 } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';

// Splits a paragraph into bullet points by sentence / punctuation / newline
function paragraphToBullets(text) {
  if (!text?.trim()) return [];
  // Split on newlines first, then on ". " sentence boundaries
  const lines = text
    .split(/\n+/)
    .flatMap(line =>
      line.split(/(?<=\.)\s+(?=[A-Z])/)
    )
    .map(s => s.trim().replace(/^[-•*]\s*/, ''))
    .filter(Boolean);
  return lines.length ? lines : [text.trim()];
}

export default function DescriptionWithBullets({ description = '', bullets = [], onChange, placeholder = 'Describe...' }) {
  const [mode, setMode] = useState(bullets.length > 0 ? 'bullets' : 'text');
  const [aiLoading, setAiLoading] = useState(null);

  const convertToBullets = () => {
    const pts = paragraphToBullets(description);
    if (!pts.length) return toast.error('Write something first');
    onChange({ description: '', bullets: pts });
    setMode('bullets');
  };

  const convertToText = () => {
    const text = bullets.filter(Boolean).join('. ');
    onChange({ description: text, bullets: [] });
    setMode('text');
  };

  const updateBullet = (i, val) => {
    const next = [...bullets];
    next[i] = val;
    onChange({ description, bullets: next });
  };

  const addBullet = () => onChange({ description, bullets: [...bullets, ''] });

  const removeBullet = (i) => {
    const next = bullets.filter((_, idx) => idx !== i);
    onChange({ description, bullets: next.length ? next : [''] });
  };

  const improveBullet = async (i) => {
    const text = bullets[i];
    if (!text?.trim()) return toast.error('Write something first');
    setAiLoading(i);
    try {
      const res = await api.post('/ai/improve', { text, type: 'bullet' });
      updateBullet(i, res.data.result);
      toast.success('Improved!');
    } catch { toast.error('AI unavailable'); }
    setAiLoading(null);
  };

  return (
    <div className="space-y-2">
      {mode === 'text' ? (
        <>
          <div className="flex flex-col gap-2">
            <textarea
              value={description}
              onChange={e => onChange({ description: e.target.value, bullets })}
              className="input resize-none w-full"
              rows={3}
              placeholder={placeholder}
            />
            {description.trim() && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={convertToBullets}
                  title="Convert to bullet points"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold transition-all"
                  style={{ background: 'rgba(99,102,241,0.12)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.25)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.22)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(99,102,241,0.12)'}
                >
                  <FiList size={12} /> Convert to Bullets
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="space-y-1.5">
            {bullets.map((b, i) => (
              <div key={i} className="flex gap-2 items-start">
                <span className="mt-2.5 text-gray-400 text-xs shrink-0">•</span>
                <textarea
                  value={b}
                  onChange={e => updateBullet(i, e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      onBulletsChange([...bullets.slice(0, i + 1), '', ...bullets.slice(i + 1)]);
                    }
                    if (e.key === 'Backspace' && b === '' && bullets.length > 1) {
                      e.preventDefault();
                      removeBullet(i);
                    }
                  }}
                  className="input resize-none flex-1 text-xs"
                  rows={2}
                  placeholder="Bullet point..."
                />
                <div className="flex flex-col gap-1 shrink-0">
                  <button type="button" onClick={() => improveBullet(i)} disabled={aiLoading === i} title="AI Improve"
                    className="p-1.5 text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded disabled:opacity-40">
                    <FiZap size={12} />
                  </button>
                  <button type="button" onClick={() => removeBullet(i)} disabled={bullets.length === 1}
                    className="p-1.5 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded disabled:opacity-30">
                    <FiTrash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-1">
            <button type="button" onClick={addBullet}
              className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700">
              <FiPlus size={11} /> Add bullet
            </button>
            <button type="button" onClick={convertToText}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600">
              ↩ Back to text
            </button>
          </div>
        </>
      )}
    </div>
  );
}
