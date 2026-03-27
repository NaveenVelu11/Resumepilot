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
                  className="flex items-center text-apple-label gap-1.5 px-3 py-1.5 rounded-md transition-all font-medium"
                  style={{ background: 'var(--token-bg-subtle)', color: 'var(--token-text-primary)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--token-accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--token-text-primary)'}
                >
                  <FiList size={12} style={{ color: 'var(--token-accent)' }} /> Convert to Bullets
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="space-y-1.5 pt-1">
            {bullets.map((b, i) => (
              <div key={i} className="flex gap-2 items-start">
                <span className="mt-2 text-[16px] shrink-0" style={{ color: 'var(--token-text-tertiary)' }}>•</span>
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
                <div className="flex flex-col gap-1.5 shrink-0 pt-0.5">
                  <button type="button" onClick={() => improveBullet(i)} disabled={aiLoading === i} title="AI Improve"
                    className="p-1.5 rounded disabled:opacity-40 transition-colors"
                    style={{ color: 'var(--token-accent)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--token-bg-subtle)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <FiZap size={13} />
                  </button>
                  <button type="button" onClick={() => removeBullet(i)} disabled={bullets.length === 1}
                    className="p-1.5 rounded disabled:opacity-30 transition-colors"
                    style={{ color: 'var(--color-danger-500)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--color-danger-100)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <FiTrash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-2">
            <button type="button" onClick={addBullet}
              className="flex items-center gap-1.5 text-xs font-semibold transition-colors"
              style={{ color: 'var(--token-accent)' }}>
              <FiPlus size={11} /> Add bullet
            </button>
            <button type="button" onClick={convertToText}
              className="flex items-center gap-1 text-[11px] font-medium transition-colors"
              style={{ color: 'var(--token-text-tertiary)' }}>
              ↩ Back to text
            </button>
          </div>
        </>
      )}
    </div>
  );
}
