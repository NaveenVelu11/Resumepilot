import { useState } from 'react';
import { FiZap, FiUser, FiMail, FiPhone, FiMapPin, FiGlobe, FiLinkedin } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { CityInput } from './formUtils';

const FIELDS = [
  { name: 'firstName',  label: 'First Name',  icon: FiUser,     placeholder: 'Alex',              col: 1 },
  { name: 'lastName',   label: 'Last Name',   icon: FiUser,     placeholder: 'Morgan',             col: 1 },
  { name: 'email',      label: 'Email',       icon: FiMail,     placeholder: 'alex@example.com',   col: 1, type: 'email' },
  { name: 'phone',      label: 'Phone',       icon: FiPhone,    placeholder: '+1 555 000 1234',    col: 1 },
  { name: 'location',   label: 'Location',    icon: FiMapPin,   placeholder: 'San Francisco, CA',  col: 1 },
  { name: 'website',    label: 'Website',     icon: FiGlobe,    placeholder: 'yoursite.io',        col: 1 },
  { name: 'linkedin',   label: 'LinkedIn',    icon: FiLinkedin, placeholder: 'linkedin.com/in/you', col: 2 },
];

function GlowField({ label, icon: Icon, children }) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative group">
      <label style={{
        display: 'block',
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: focused ? '#818cf8' : 'rgba(255,255,255,0.35)',
        marginBottom: '6px',
        transition: 'color 150ms',
      }}>{label}</label>
      <div className="relative"
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}>
        {/* Glow */}
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '10px',
          opacity: focused ? 1 : 0,
          transition: 'opacity 200ms',
          boxShadow: '0 0 0 2px rgba(99,102,241,0.5), 0 0 20px rgba(99,102,241,0.2)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />
        {Icon && (
          <Icon size={13} style={{
            position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
            color: focused ? '#818cf8' : 'rgba(255,255,255,0.25)',
            transition: 'color 150ms', zIndex: 2, pointerEvents: 'none',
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

  const set = (field, value) => onChange({ ...data, [field]: value });

  const generateSummary = async () => {
    setAiLoading(true);
    try {
      const res = await api.post('/ai/improve', { text: `Name: ${data.firstName} ${data.lastName}, Location: ${data.location}`, type: 'summary' });
      set('summary', res.data.result);
      toast.success('Summary generated!');
    } catch { toast.error('AI unavailable'); }
    setAiLoading(false);
  };

  const inputStyle = {
    width: '100%',
    padding: '9px 12px 9px 34px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
    color: '#ffffff',
    fontSize: '13px',
    fontWeight: 400,
    outline: 'none',
    transition: 'border-color 150ms, background 150ms',
    position: 'relative',
    zIndex: 2,
  };

  const textareaStyle = {
    ...inputStyle,
    padding: '10px 12px',
    resize: 'none',
    minHeight: '96px',
    lineHeight: 1.6,
  };

  return (
    <div className="space-y-4">
      <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff', letterSpacing: '-0.01em' }}>
        Personal Information
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {['firstName', 'lastName'].map(name => {
          const f = FIELDS.find(x => x.name === name);
          return (
            <GlowField key={name} label={f.label} icon={f.icon}>
              <input
                value={data[name] || ''}
                onChange={e => set(name, e.target.value)}
                placeholder={f.placeholder}
                style={inputStyle}
                onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.background = 'rgba(99,102,241,0.06)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }} />
            </GlowField>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {['email', 'phone'].map(name => {
          const f = FIELDS.find(x => x.name === name);
          return (
            <GlowField key={name} label={f.label} icon={f.icon}>
              <input
                value={data[name] || ''}
                onChange={e => set(name, e.target.value)}
                placeholder={f.placeholder}
                type={f.type || 'text'}
                style={inputStyle}
                onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.background = 'rgba(99,102,241,0.06)'; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }} />
            </GlowField>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <GlowField label="Location" icon={FiMapPin}>
          <CityInput
            value={data.location || ''}
            onChange={v => set('location', v)}
            placeholder="San Francisco, CA"
            inputStyle={inputStyle}
            onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.background = 'rgba(99,102,241,0.06)'; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }}
          />
        </GlowField>
        <GlowField label="Website" icon={FiGlobe}>
          <input
            value={data.website || ''}
            onChange={e => set('website', e.target.value)}
            placeholder="yoursite.io"
            style={inputStyle}
            onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.background = 'rgba(99,102,241,0.06)'; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }} />
        </GlowField>
      </div>

      <GlowField label="LinkedIn" icon={FiLinkedin}>
        <input
          value={data.linkedin || ''}
          onChange={e => set('linkedin', e.target.value)}
          placeholder="linkedin.com/in/you"
          style={inputStyle}
          onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.background = 'rgba(99,102,241,0.06)'; }}
          onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }} />
      </GlowField>

      {/* Summary */}
      <div className="relative group">
        <div className="flex items-center justify-between mb-1.5">
          <label style={{
            fontSize: '10px', fontWeight: 600, letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: summaryFocused ? '#818cf8' : 'rgba(255,255,255,0.35)',
            transition: 'color 150ms',
          }}>Professional Summary</label>
          <button onClick={generateSummary} disabled={aiLoading}
            className="flex items-center gap-1 transition-opacity disabled:opacity-40"
            style={{ fontSize: '11px', fontWeight: 600, color: '#818cf8' }}>
            <FiZap size={11} /> {aiLoading ? 'Generating…' : 'AI Generate'}
          </button>
        </div>
        <div className="relative"
          onFocusCapture={() => setSummaryFocused(true)}
          onBlurCapture={() => setSummaryFocused(false)}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '10px',
            opacity: summaryFocused ? 1 : 0, transition: 'opacity 200ms',
            boxShadow: '0 0 0 2px rgba(99,102,241,0.5), 0 0 20px rgba(99,102,241,0.2)',
            pointerEvents: 'none', zIndex: 1,
          }} />
          <textarea
            value={data.summary || ''}
            onChange={e => set('summary', e.target.value)}
            rows={4}
            placeholder="Write a brief professional summary…"
            style={textareaStyle}
            onFocus={e => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.background = 'rgba(99,102,241,0.06)'; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }} />
        </div>
      </div>
    </div>
  );
}
