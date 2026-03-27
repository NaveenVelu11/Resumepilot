import { useState } from 'react';
import { FiZap, FiUser, FiMail, FiPhone, FiMapPin, FiGlobe, FiLinkedin } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { CityInput } from './formUtils';

const FIELDS = [
  { name: 'firstName', label: 'First Name', icon: FiUser, placeholder: 'Alex', col: 1 },
  { name: 'lastName', label: 'Last Name', icon: FiUser, placeholder: 'Morgan', col: 1 },
  { name: 'email', label: 'Email', icon: FiMail, placeholder: 'alex@example.com', col: 1, type: 'email' },
  { name: 'phone', label: 'Phone', icon: FiPhone, placeholder: '+1 555 000 1234', col: 1 },
  { name: 'location', label: 'Location', icon: FiMapPin, placeholder: 'San Francisco, CA', col: 1 },
  { name: 'website', label: 'Website', icon: FiGlobe, placeholder: 'yoursite.io', col: 1 },
  { name: 'linkedin', label: 'LinkedIn', icon: FiLinkedin, placeholder: 'linkedin.com/in/you', col: 2 },
];

function GlowField({ label, icon: Icon, children }) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative group">
      <label className="block text-[11px] font-bold uppercase tracking-wider mb-2 transition-colors"
        style={{ color: focused ? "var(--token-accent)" : "var(--token-text-primary)" }}>{label}</label>
      <div className="relative"
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}>
        {/* Soft focus shadow */}
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '12px',
          opacity: focused ? 1 : 0,
          transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: '0 0 0 3px var(--token-accent-subtle), var(--shadow-sm)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />
        {Icon && (
          <Icon size={16} style={{
            position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
            color: focused ? 'var(--token-accent)' : 'var(--token-text-tertiary)',
            transition: 'color 200ms', zIndex: 10, pointerEvents: 'none',
          }} />
        )}
        {children}
      </div>
    </div>
  );
}

export default function PersonalInfo({ data, onChange }) {
  const [aiLoading, setAiLoading] = useState(false);
  const [summaryFocused, setSummaryFocused] = useState(false);

  const set = (field, value) => {
    let finalValue = value;
    if ((field === 'firstName' || field === 'lastName') && value.length > 0) {
      finalValue = value.charAt(0).toUpperCase() + value.slice(1);
    }
    onChange({ ...data, [field]: finalValue });
  };

  const generateSummary = async () => {
    setAiLoading(true);
    try {
      const res = await api.post('/ai/improve', { text: `Name: ${data.firstName} ${data.lastName}, Location: ${data.location}`, type: 'summary' });
      set('summary', res.data.result);
      toast.success('Summary generated!');
    } catch { toast.error('AI unavailable'); }
    setAiLoading(false);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-[12px] font-black uppercase tracking-[3px] mb-6 opacity-40" style={{ color: 'var(--token-text-tertiary)' }}>Personal Details</h2>

      <div className="grid grid-cols-2 gap-4">
        {['firstName', 'lastName'].map(name => {
          const f = FIELDS.find(x => x.name === name);
          return (
            <GlowField key={name} label={f.label} icon={f.icon}>
              <input
                value={data[name] || ''}
                onChange={e => set(name, e.target.value)}
                placeholder={f.placeholder}
                className="w-full h-12 pl-12 pr-4 bg-white border border-[var(--token-border)] rounded-xl text-[14px] font-medium transition-all outline-none"
                style={{ position: 'relative', zIndex: 2 }} />
            </GlowField>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {['email', 'phone'].map(name => {
          const f = FIELDS.find(x => x.name === name);
          return (
            <GlowField key={name} label={f.label} icon={f.icon}>
              <input
                value={data[name] || ''}
                onChange={e => set(name, e.target.value)}
                placeholder={f.placeholder}
                type={f.type || 'text'}
                className="w-full h-12 pl-12 pr-4 bg-white border border-[var(--token-border)] rounded-xl text-[14px] font-medium transition-all outline-none"
                style={{ position: 'relative', zIndex: 2 }} />
            </GlowField>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <GlowField label="Location" icon={FiMapPin}>
          <CityInput
            value={data.location || ''}
            onChange={v => set('location', v)}
            placeholder="San Francisco, CA"
            className="w-full h-12 pl-12 pr-4 bg-white border border-[var(--token-border)] rounded-xl text-[14px] font-medium transition-all outline-none"
            style={{ position: 'relative', zIndex: 2 }}
          />
        </GlowField>
        <GlowField label="Website" icon={FiGlobe}>
          <input
            value={data.website || ''}
            onChange={e => set('website', e.target.value)}
            placeholder="yoursite.io"
            className="w-full h-12 pl-12 pr-4 bg-white border border-[var(--token-border)] rounded-xl text-[14px] font-medium transition-all outline-none"
            style={{ position: 'relative', zIndex: 2 }} />
        </GlowField>
      </div>

      <GlowField label="LinkedIn" icon={FiLinkedin}>
        <input
          value={data.linkedin || ''}
          onChange={e => set('linkedin', e.target.value)}
          placeholder="linkedin.com/in/you"
          className="w-full h-12 pl-12 pr-4 bg-white border border-[var(--token-border)] rounded-xl text-[14px] font-medium transition-all outline-none"
          style={{ position: 'relative', zIndex: 2 }} />
      </GlowField>

      {/* Summary */}
      <div className="relative group pt-4">
        <div className="flex items-center justify-between mb-3">
          <label className="block text-[12px] font-bold uppercase tracking-wider transition-all" style={{ color: summaryFocused ? "var(--token-accent)" : "var(--token-text-secondary)", opacity: summaryFocused ? 1 : 0.6 }}>Professional Summary</label>
          <button onClick={generateSummary} disabled={aiLoading}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all border border-blue-100 hover:bg-blue-50"
            style={{ fontSize: '11px', fontWeight: 800, color: 'var(--token-accent)', background: 'var(--token-accent-subtle)' }}>
            <FiZap size={12} className={aiLoading ? 'animate-pulse' : ''} /> {aiLoading ? 'GENERATING...' : 'AI ASSISTANT'}
          </button>
        </div>
        <div className="relative"
          onFocusCapture={() => setSummaryFocused(true)}
          onBlurCapture={() => setSummaryFocused(false)}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '16px',
            opacity: summaryFocused ? 1 : 0, transition: 'all 300ms',
            boxShadow: '0 0 0 3px var(--token-accent-subtle), var(--shadow-md)',
            pointerEvents: 'none', zIndex: 1,
          }} />
          <textarea
            value={data.summary || ''}
            onChange={e => set('summary', e.target.value)}
            rows={5}
            placeholder="Write a brief professional summary focusing on your key expertise…"
            className="w-full p-4 bg-white border border-[var(--token-border)] rounded-2xl text-[14px] font-medium transition-all outline-none leading-relaxed"
            style={{ position: 'relative', zIndex: 2 }} />
        </div>
      </div>
    </div>
  );
}
