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
          <span className="mt-2.5 text-gray-400 text-xs shrink-0">•</span>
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
          <div className="flex flex-col gap-1 shrink-0">
            <button onClick={() => improve(i)} disabled={aiLoading === i} title="AI Improve"
              className="p-1.5 text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded disabled:opacity-40">
              <FiZap size={12} />
            </button>
            <button onClick={() => remove(i)} disabled={bullets.length === 1}
              className="p-1.5 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded disabled:opacity-30">
              <FiTrash2 size={12} />
            </button>
          </div>
        </div>
      ))}
      <button onClick={add}
        className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 mt-1">
        <FiPlus size={11} /> Add bullet
      </button>
    </div>
  );
}
