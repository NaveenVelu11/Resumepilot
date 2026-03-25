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
        <h2 className="font-semibold text-sm text-gray-700 dark:text-gray-200 flex items-center gap-2">
          <FiAward size={14} className="text-indigo-500" /> Certifications
        </h2>
        <button onClick={add} className="btn-secondary text-xs py-1.5 flex items-center gap-1">
          <FiPlus size={12} /> Add
        </button>
      </div>

      {data.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
          No certifications added yet
        </div>
      )}

      {data.map((cert, i) => (
        <div key={i} className="card overflow-hidden">
          <button
            onClick={() => setExpanded(expanded === i ? -1 : i)}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <span className="text-sm font-medium truncate">{cert.name || `Certification ${i + 1}`}</span>
            <div className="flex items-center gap-2">
              <button onClick={(e) => { e.stopPropagation(); remove(i); }}
                className="text-red-400 hover:text-red-600 p-1"><FiTrash2 size={13} /></button>
              {expanded === i ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
            </div>
          </button>

          {expanded === i && (
            <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-3">
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Certificate Name</label>
                <input value={cert.name} onChange={e => update(i, 'name', e.target.value)}
                  className="input" placeholder="AWS Certified Solutions Architect" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Issuing Organization</label>
                <input value={cert.issuer} onChange={e => update(i, 'issuer', e.target.value)}
                  className="input" placeholder="Amazon Web Services" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Issue Date</label>
                  <input value={cert.issueDate} onChange={e => update(i, 'issueDate', e.target.value)}
                    className="input" placeholder="Jan 2023" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Expiry Date</label>
                  <input value={cert.expiryDate} onChange={e => update(i, 'expiryDate', e.target.value)}
                    className="input" placeholder="Jan 2026 (or No Expiry)" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Credential ID</label>
                <input value={cert.credentialId} onChange={e => update(i, 'credentialId', e.target.value)}
                  className="input" placeholder="ABC-123-XYZ" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-400">Credential URL</label>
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
