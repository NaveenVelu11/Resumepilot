import { templateMeta } from '../templates';

const COLORS = ['#6366f1','#0ea5e9','#10b981','#f59e0b','#ef4444','#8b5cf6','#ec4899','#14b8a6','#f97316','#1e40af'];

export default function TemplateSelector({ value, color, onTemplateChange, onColorChange }) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <select value={value} onChange={e => onTemplateChange(e.target.value)}
        className="input text-xs py-1 w-36">
        {templateMeta.map(t => (
          <option key={t.id} value={t.id}>{t.name}</option>
        ))}
      </select>
      <div className="flex gap-1">
        {COLORS.map(c => (
          <button key={c} onClick={() => onColorChange(c)}
            className={`w-5 h-5 rounded-full transition-transform hover:scale-110 ${color === c ? 'ring-2 ring-offset-1 ring-gray-400' : ''}`}
            style={{ background: c }} />
        ))}
      </div>
    </div>
  );
}
