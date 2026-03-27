import { useDispatch, useSelector } from 'react-redux';
import { updateStyle, resetStyle } from '../store/slices/styleSlice';
import { FONT_OPTIONS } from '../utils/styleConfig';
import { FiRefreshCw, FiType, FiLayout, FiDroplet, FiChevronDown } from 'react-icons/fi';

const COLORS = ['#6366f1','#0ea5e9','#10b981','#f59e0b','#ef4444','#8b5cf6','#ec4899','#14b8a6','#f97316','#1e40af','#374151','#7c3aed'];

const Slider = ({ label, value, min, max, step = 1, unit = '', onChange }) => (
  <div className="flex flex-col gap-4 mb-8 last:mb-0">
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-black uppercase tracking-[1.5px] text-black opacity-30">{label}</span>
      <div className="px-2.5 py-1 rounded-full bg-black text-white text-[10px] font-black tabular-nums shadow-lg shadow-black/10">
        {value}{unit}
      </div>
    </div>
    <div className="relative h-6 flex items-center group">
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-1 bg-slate-100 rounded-full appearance-none cursor-pointer accent-black transition-all outline-none" />
    </div>
    <div className="flex justify-between -mt-2">
      <span className="text-[8px] font-bold text-slate-300 uppercase tracking-tighter">{min}{unit}</span>
      <span className="text-[8px] font-bold text-slate-300 uppercase tracking-tighter">{max}{unit}</span>
    </div>
  </div>
);

const SectionHeader = ({ title }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="flex flex-col">
      <h3 className="text-[14px] font-black tracking-tight text-black leading-none">{title}</h3>
      <div className="w-3 h-0.5 bg-blue-600 rounded-full mt-1.5" />
    </div>
    <div className="flex-1 h-px bg-slate-100 ml-2" />
  </div>
);

export default function StylePanel() {
  const dispatch = useDispatch();
  const style = useSelector(s => s.style);
  const set = (key, val) => dispatch(updateStyle({ [key]: val }));

  return (
    <div className="space-y-12 pb-4">
      
      {/* Typography Section */}
      <div>
        <SectionHeader title="Typography" />
        <div className="space-y-8">
          <div className="flex flex-col gap-2 relative">
            <span className="text-[11px] font-black uppercase tracking-[1.5px] text-black opacity-30">Document Face</span>
            <div className="relative group">
              <select value={style.fontFamily} onChange={e => set('fontFamily', e.target.value)} 
                className="w-full h-12 px-5 rounded-xl border border-slate-200 bg-white text-[14px] font-black text-black focus:border-black appearance-none cursor-pointer shadow-sm transition-all pr-12">
                {FONT_OPTIONS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black opacity-40 group-hover:opacity-100 transition-opacity">
                <FiChevronDown size={14} strokeWidth={3} />
              </div>
            </div>
          </div>
          <div className="space-y-6 bg-slate-50/50 p-5 rounded-2xl border border-slate-100">
            <Slider label="Standard Size" value={style.fontSize} min={10} max={16} unit="px" onChange={v => set('fontSize', v)} />
            <Slider label="Header Scale" value={style.headingSize} min={16} max={32} unit="px" onChange={v => set('headingSize', v)} />
            <Slider label="Line Breath" value={style.lineHeight} min={1.2} max={2.0} step={0.1} onChange={v => set('lineHeight', v)} />
          </div>
        </div>
      </div>

      {/* Layout & Spacing */}
      <div>
        <SectionHeader title="Layout" />
        <div className="space-y-4">
          <Slider label="Section Spacing" value={style.sectionSpacing} min={8} max={36} unit="px" onChange={v => set('sectionSpacing', v)} />
        </div>
      </div>

      {/* Colors */}
      <div>
        <SectionHeader title="Color Theme" />
        <div className="grid grid-cols-6 gap-3 mb-6">
          {COLORS.map(c => (
            <button key={c} onClick={() => set('primaryColor', c)}
              className="aspect-square rounded-xl transition-all hover:scale-105 active:scale-95 border-2"
              style={{
                background: c,
                borderColor: style.primaryColor === c ? 'white' : 'transparent',
                boxShadow: style.primaryColor === c ? `0 0 0 2px ${c}, var(--shadow-sm)` : 'none',
              }} />
          ))}
        </div>
        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
          <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-slate-200 shadow-sm bg-white">
            <input type="color" value={style.primaryColor} onChange={e => e.stopPropagation() || set('primaryColor', e.target.value)}
              className="absolute inset-0 w-[200%] h-[200%] -top-[50%] -left-[50%] cursor-pointer p-0 border-0 bg-transparent" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[2px] text-black opacity-30">Custom Color</span>
            <span className="text-[12px] font-bold text-black uppercase">{style.primaryColor}</span>
          </div>
        </div>
      </div>

      {/* Reset */}
      <div className="pt-2">
        <button onClick={() => dispatch(resetStyle())}
          className="w-full h-12 rounded-xl text-[11px] font-black uppercase tracking-[2px] text-slate-400 bg-white border border-dashed border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-all flex items-center justify-center gap-2">
          <FiRefreshCw size={12} className="opacity-40" /> Reset Settings
        </button>
      </div>
    </div>
  );
}
