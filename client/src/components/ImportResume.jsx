import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUpload, FiX, FiFileText, FiLoader } from 'react-icons/fi';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function ImportResume({ onImport, onClose }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();

  const handleFile = (f) => {
    if (f?.type !== 'application/pdf') return toast.error('Only PDF files are supported');
    setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleImport = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const form = new FormData();
      form.append('resume', file);
      const { data } = await api.post('/ai/parse-resume', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onImport(data);
      toast.success('Resume imported successfully!');
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to parse resume');
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md rounded-2xl p-6"
        style={{ background: '#16151e', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-[15px] font-bold" style={{ color: '#e4e2f0' }}>Import from Resume</h2>
            <p className="text-[11px] mt-0.5" style={{ color: '#4a4a62' }}>Upload a PDF and we'll autofill your details</p>
          </div>
          <button onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors hover:bg-white/10"
            style={{ color: '#4a4a62' }}>
            <FiX size={15} />
          </button>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className="relative flex flex-col items-center justify-center gap-3 rounded-xl py-10 cursor-pointer transition-all"
          style={{
            border: `2px dashed ${dragging ? '#6366f1' : file ? '#10b981' : 'rgba(255,255,255,0.1)'}`,
            background: dragging ? 'rgba(99,102,241,0.06)' : file ? 'rgba(16,185,129,0.05)' : 'rgba(255,255,255,0.02)',
          }}
        >
          <input ref={inputRef} type="file" accept=".pdf" className="hidden" onChange={e => handleFile(e.target.files[0])} />
          {file ? (
            <>
              <FiFileText size={28} style={{ color: '#10b981' }} />
              <span className="text-[12px] font-semibold" style={{ color: '#10b981' }}>{file.name}</span>
              <span className="text-[10px]" style={{ color: '#4a4a62' }}>{(file.size / 1024).toFixed(0)} KB · Click to change</span>
            </>
          ) : (
            <>
              <FiUpload size={28} style={{ color: '#4a4a62' }} />
              <span className="text-[12px] font-semibold" style={{ color: '#6b6b80' }}>Drop your PDF here or click to browse</span>
              <span className="text-[10px]" style={{ color: '#3d3d52' }}>Max 5 MB · PDF only</span>
            </>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          <button onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-[12px] font-semibold transition-all hover:bg-white/5"
            style={{ color: '#6b6b80', border: '1px solid rgba(255,255,255,0.07)' }}>
            Cancel
          </button>
          <button onClick={handleImport} disabled={!file || loading}
            className="flex-1 py-2.5 rounded-xl text-[12px] font-bold transition-all disabled:opacity-40 flex items-center justify-center gap-2"
            style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)', color: 'white', boxShadow: '0 2px 12px rgba(99,102,241,0.35)' }}>
            {loading ? <><FiLoader size={13} className="animate-spin" /> Scanning…</> : <><FiUpload size={13} /> Import & Autofill</>}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
