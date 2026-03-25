import { useDispatch, useSelector } from 'react-redux';
import { updateStyle, resetStyle } from '../store/slices/styleSlice';
import { FONT_OPTIONS } from '../utils/styleConfig';
import { FiRefreshCw, FiType, FiLayout, FiDroplet } from 'react-icons/fi';

const COLORS = ['#6366f1','#0ea5e9','#10b981','#f59e0b','#ef4444','#8b5cf6','#ec4899','#14b8a6','#f97316','#1e40af','#374151','#7c3aed'];

const Slider = ({ label, value, min, max, step = 1, unit = '', onChange }) => (
  <div className="group">
    <div className="flex justify-between items-center mb-1.5">
      <span className="text-[11px] font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">{label}</span>
      <div className="flex items-center gap-1">
        <input 
          type="number"
          step={step}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="w-12 text-[11px] px-1 py-0.5 rounded bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 font-semibold tabular-nums text-right focus:ring-1 focus:ring-indigo-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none transition-all outline-none"
        />
        {unit && <span className="text-[10px] font-medium text-gray-400">{unit}</span>}
      </div>
    </div>
    <input type="range" min={min} max={max} step={step} value={value}
      onChange={e => onChange(Number(e.target.value))}
      className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-gray-200 dark:bg-gray-700 outline-none"
      style={{ accentColor: 'var(--color-accent-500, #6366f1)' }} />
  </div>
);

const SectionHeader = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-1.5 mb-4 pb-1.5 border-b border-gray-100 dark:border-gray-800">
    <Icon size={12} className="text-gray-400" />
    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">{title}</span>
  </div>
);

export default function StylePanel() {
  const dispatch = useDispatch();
  const style = useSelector(s => s.style);
  const set = (key, val) => dispatch(updateStyle({ [key]: val }));

  return (
    <div className="space-y-7 pb-4">
      
      {/* Typography Section */}
      <div>
        <SectionHeader icon={FiType} title="Typography" />
        <div className="space-y-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1.5">Font Family</label>
            <select value={style.fontFamily} onChange={e => set('fontFamily', e.target.value)} 
              className="w-full text-xs py-1.5 px-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-1 focus:ring-indigo-500 outline-none transition-all cursor-pointer">
              {FONT_OPTIONS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
            </select>
          </div>
          <Slider label="Base Font Size" value={style.fontSize} min={10} max={16} unit="px" onChange={v => set('fontSize', v)} />
          <Slider label="Line Height" value={style.lineHeight} min={1.2} max={2.0} step={0.1} onChange={v => set('lineHeight', v)} />
          <Slider label="Heading Size" value={style.headingSize} min={16} max={32} unit="px" onChange={v => set('headingSize', v)} />
        </div>
      </div>

      {/* Layout & Spacing */}
      <div>
        <SectionHeader icon={FiLayout} title="Layout" />
        <div className="space-y-4">
          <Slider label="Section Spacing" value={style.sectionSpacing} min={8} max={36} unit="px" onChange={v => set('sectionSpacing', v)} />
        </div>
      </div>

      {/* Colors */}
      <div>
        <SectionHeader icon={FiDroplet} title="Theme Color" />
        <div className="flex flex-wrap gap-2.5 mb-3">
          {COLORS.map(c => (
            <button key={c} onClick={() => set('primaryColor', c)}
              className="w-5 h-5 rounded-full transition-transform hover:scale-110 focus:outline-none"
              style={{
                background: c,
                boxShadow: style.primaryColor === c ? `0 0 0 2px white, 0 0 0 3px ${c}` : 'none',
              }} />
          ))}
        </div>
        <div className="flex items-center gap-2 mt-4 p-2.5 rounded-md bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          <input type="color" value={style.primaryColor} onChange={e => set('primaryColor', e.target.value)}
            className="w-6 h-6 rounded cursor-pointer border-0 p-0 bg-transparent flex-shrink-0" />
          <span className="text-[11px] font-medium text-gray-600 dark:text-gray-400">Custom hex color</span>
        </div>
      </div>

      {/* Reset */}
      <div className="pt-2">
        <button onClick={() => dispatch(resetStyle())}
          className="w-full py-2 px-3 rounded-md text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 transition-colors flex items-center justify-center gap-1.5 focus:outline-none">
          <FiRefreshCw size={11} /> Reset to Defaults
        </button>
      </div>
    </div>
  );
}
