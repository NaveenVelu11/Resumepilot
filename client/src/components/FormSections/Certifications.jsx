import { useState } from 'react';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp, FiAward } from 'react-icons/fi';

const empty = () => ({ name: '', issuer: '', issueDate: '', expiryDate: '', credentialId: '', url: '' });

export default function Certifications({ data, onChange }) {
  const [expanded, setExpanded] = useState(0);

  const update = (i, field, value) =>
    onChange(data.map((item, idx) => idx === i ? { ...item, [field]: value } : item));

  const add = () => { onChange([...data, empty()]); setExpanded(data.length); };
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-apple-label flex items-center gap-2 transition-colors" style={{ color: 'var(--token-text-primary)' }}>
          <FiAward size={14} style={{ color: 'var(--token-accent)' }} /> Certifications
        </h2>
        <button onClick={add} className="btn-secondary text-apple-label py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-[13px] rounded-lg border-2 border-dashed"
          style={{ borderColor: 'var(--token-border)', color: 'var(--token-text-tertiary)' }}>
          No certifications added yet
        </div>
      )}

      {data.map((cert, i) => (
        <div key={i} className="card overflow-hidden transition-all duration-200" style={{ border: '1px solid var(--token-border)', borderRadius: '12px' }}>
          <button
            onClick={() => setExpanded(expanded === i ? -1 : i)}
            className="w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors"
            style={{ borderBottom: expanded === i ? '1px solid var(--token-border)' : 'none' }}>
            <span className="text-apple-label truncate font-semibold transition-colors" style={{ color: expanded === i ? 'var(--token-accent)' : 'var(--token-text-primary)' }}>{cert.name || `Certification ${i + 1}`}</span>
            <div className="flex items-center gap-2">
              <button onClick={(e) => { e.stopPropagation(); remove(i); }}
                className="p-1 transition-colors" style={{ color: 'var(--color-danger-500)' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--color-danger-600)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--color-danger-500)'}><FiTrash2 size={13} /></button>
              {expanded === i ? <FiChevronUp size={14} style={{ color: 'var(--token-accent)' }} /> : <FiChevronDown size={14} style={{ color: 'var(--token-text-tertiary)' }} />}
            </div>
          </button>

          {expanded === i && (
            <div className="px-4 pb-4 space-y-4 pt-4" style={{ background: 'var(--token-surface)' }}>
              <div>
                <label className="block text-apple-label mb-2">Certificate Name</label>
                <input value={cert.name} onChange={e => update(i, 'name', e.target.value)}
                  className="input" placeholder="AWS Certified Solutions Architect" />
              </div>
              <div>
                <label className="block text-apple-label mb-2">Issuing Organization</label>
                <input value={cert.issuer} onChange={e => update(i, 'issuer', e.target.value)}
                  className="input" placeholder="Amazon Web Services" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-apple-label mb-2">Issue Date</label>
                  <input value={cert.issueDate} onChange={e => update(i, 'issueDate', e.target.value)}
                    className="input" placeholder="Jan 2023" />
                </div>
                <div>
                  <label className="block text-apple-label mb-2">Expiry Date</label>
                  <input value={cert.expiryDate} onChange={e => update(i, 'expiryDate', e.target.value)}
                    className="input" placeholder="Jan 2026 (or No Expiry)" />
                </div>
              </div>
              <div>
                <label className="block text-apple-label mb-2">Credential ID</label>
                <input value={cert.credentialId} onChange={e => update(i, 'credentialId', e.target.value)}
                  className="input" placeholder="ABC-123-XYZ" />
              </div>
              <div>
                <label className="block text-apple-label mb-2">Credential URL</label>
                <input value={cert.url} onChange={e => update(i, 'url', e.target.value)}
                  className="input" placeholder="https://verify.example.com/..." />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
