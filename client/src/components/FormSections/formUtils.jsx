import { useState, useRef } from 'react';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const YEARS = Array.from({ length: 50 }, (_, i) => String(new Date().getFullYear() + 2 - i));

export function MonthYearPicker({ value, onChange }) {
  const parts = value ? value.split(' ') : [];
  const month = parts.length === 2 ? parts[0] : '';
  const year  = parts.length === 2 ? parts[1] : (parts[0] && /^\d{4}$/.test(parts[0]) ? parts[0] : '');

  const update = (m, y) => {
    if (!m && !y) { onChange(''); return; }
    if (m && y) { onChange(`${m} ${y}`); return; }
    onChange(m || y);
  };

  return (
    <div className="flex gap-1">
      <select value={month} onChange={e => update(e.target.value, year)} className="input flex-1 text-xs py-1.5">
        <option value="">Month</option>
        {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
      </select>
      <select value={year} onChange={e => update(month, e.target.value)} className="input w-[72px] text-xs py-1.5">
        <option value="">Year</option>
        {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
      </select>
    </div>
  );
}

const CITIES = [
  'New York, NY','Los Angeles, CA','Chicago, IL','Houston, TX','Phoenix, AZ',
  'Philadelphia, PA','San Antonio, TX','San Diego, CA','Dallas, TX','San Jose, CA',
  'Austin, TX','Jacksonville, FL','Fort Worth, TX','Columbus, OH','Charlotte, NC',
  'San Francisco, CA','Indianapolis, IN','Seattle, WA','Denver, CO','Boston, MA',
  'Nashville, TN','Oklahoma City, OK','El Paso, TX','Washington, DC','Las Vegas, NV',
  'Louisville, KY','Memphis, TN','Portland, OR','Baltimore, MD','Milwaukee, WI',
  'Atlanta, GA','Miami, FL','Minneapolis, MN','Tampa, FL','New Orleans, LA',
  'London, UK','Manchester, UK','Birmingham, UK','Leeds, UK','Glasgow, UK',
  'Toronto, Canada','Vancouver, Canada','Montreal, Canada','Calgary, Canada',
  'Sydney, Australia','Melbourne, Australia','Brisbane, Australia','Perth, Australia',
  'Mumbai, India','Delhi, India','Bangalore, India','Hyderabad, India','Chennai, India',
  'Pune, India','Kolkata, India','Ahmedabad, India','Jaipur, India','Surat, India',
  'Berlin, Germany','Munich, Germany','Hamburg, Germany','Frankfurt, Germany',
  'Paris, France','Lyon, France','Marseille, France',
  'Dubai, UAE','Abu Dhabi, UAE','Singapore','Tokyo, Japan','Seoul, South Korea',
  'Beijing, China','Shanghai, China','Shenzhen, China',
  'São Paulo, Brazil','Rio de Janeiro, Brazil','Mexico City, Mexico',
  'Remote','Hybrid','On-site',
];

export function CityInput({ value, onChange, placeholder = 'City, State', inputStyle, onFocus: onFocusProp, onBlur: onBlurProp }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const filtered = value
    ? CITIES.filter(c => c.toLowerCase().includes(value.toLowerCase())).slice(0, 8)
    : CITIES.slice(0, 8);

  const isStyled = !!inputStyle; // PersonalInfo passes inline styles

  return (
    <div className="relative" ref={ref}>
      <input
        value={value}
        onChange={e => { onChange(e.target.value); setOpen(true); }}
        onFocus={e => { setOpen(true); onFocusProp?.(e); }}
        onBlur={e => { setTimeout(() => setOpen(false), 150); onBlurProp?.(e); }}
        placeholder={placeholder}
        className="input pl-9"
        style={{ position: 'relative', zIndex: 2 }}
      />
      {open && filtered.length > 0 && (
        <div className="absolute z-30 top-full mt-1 left-0 right-0 rounded-lg shadow-md overflow-hidden max-h-48 overflow-y-auto"
          style={{ background: 'var(--token-surface)', border: '1px solid var(--token-border)' }}>
          {filtered.map(city => (
            <button
              key={city}
              onMouseDown={() => { onChange(city); setOpen(false); }}
              className="w-full text-left px-3 py-2 text-xs transition-colors"
              style={{ color: 'var(--token-text-primary)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--token-bg-subtle)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
