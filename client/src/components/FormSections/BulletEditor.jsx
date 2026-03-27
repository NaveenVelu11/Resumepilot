import { FiPlus, FiTrash2, FiZap } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function BulletEditor({ bullets = [], onChange, placeholder = 'Add a bullet point...' }) {
  const [aiLoading, setAiLoading] = useState(null);

  const update = (i, val) => {
    const next = [...bullets];
    next[i] = val;
    onChange(next);
  };

  const add = () => onChange([...bullets, '']);

  const remove = (i) => onChange(bullets.filter((_, idx) => idx !== i));

  const improve = async (i) => {
    const text = bullets[i];
    if (!text?.trim()) return toast.error('Write something first');
    setAiLoading(i);
    try {
      const res = await api.post('/ai/improve', { text, type: 'bullet' });
      update(i, res.data.result);
      toast.success('Improved!');
    } catch { toast.error('AI unavailable'); }
    setAiLoading(null);
  };

  return (
    <div className="space-y-2">
      {bullets.map((b, i) => (
        <div key={i} className="flex gap-2 items-start">
          <span className="mt-2 text-[16px] shrink-0" style={{ color: 'var(--token-text-tertiary)' }}>•</span>
          <textarea
            value={b}
            onChange={e => update(i, e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                onChange([...bullets.slice(0, i + 1), '', ...bullets.slice(i + 1)]);
              }
              if (e.key === 'Backspace' && b === '' && bullets.length > 1) {
                e.preventDefault();
                remove(i);
              }
            }}
            className="input resize-none flex-1 text-xs"
            rows={2}
            placeholder={placeholder}
          />
          <div className="flex flex-col gap-1.5 shrink-0 pt-0.5">
            <button onClick={() => improve(i)} disabled={aiLoading === i} title="AI Improve"
              className="p-1.5 rounded disabled:opacity-40 transition-colors"
              style={{ color: 'var(--token-accent)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--token-bg-subtle)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <FiZap size={13} />
            </button>
            <button onClick={() => remove(i)} disabled={bullets.length === 1}
              className="p-1.5 rounded disabled:opacity-30 transition-colors"
              style={{ color: 'var(--color-danger-500)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--color-danger-100)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <FiTrash2 size={13} />
            </button>
          </div>
        </div>
      ))}
      <button onClick={add}
        className="flex items-center gap-1.5 text-xs font-semibold transition-colors mt-2"
        style={{ color: 'var(--token-accent)' }}>
        <FiPlus size={11} /> Add bullet
      </button>
    </div>
  );
}
