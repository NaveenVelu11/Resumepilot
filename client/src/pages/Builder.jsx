import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { useReactToPrint } from 'react-to-print';
import {
  FiArrowLeft, FiDownload, FiShare2, FiCheck, FiLoader,
  FiLayout, FiSliders, FiEye, FiEyeOff, FiUser, FiBook,
  FiBriefcase, FiCode, FiFolder, FiAward, FiStar, FiGlobe,
  FiZoomIn, FiZoomOut, FiMaximize2, FiChevronRight, FiChevronLeft,
  FiMenu, FiX, FiUpload,
} from 'react-icons/fi';
import { fetchResume, updateResume, updateCurrentField, setSelectedTemplate } from '../store/slices/resumeSlice';
import ResumePreview from '../components/ResumePreview';
import PersonalInfo from '../components/FormSections/PersonalInfo';
import Education from '../components/FormSections/Education';
import Experience from '../components/FormSections/Experience';
import Skills from '../components/FormSections/Skills';
import Projects from '../components/FormSections/Projects';
import Certifications from '../components/FormSections/Certifications';
import Achievements from '../components/FormSections/Achievements';
import Languages from '../components/FormSections/Languages';
import TemplateGallery from '../components/TemplateGallery';
import StylePanel from '../components/StylePanel';
import ImportResume from '../components/ImportResume';
import api from '../services/api';
import toast from 'react-hot-toast';

const STEPS = [
  { key: 'personal',       label: 'Personal',       icon: FiUser,      color: '#6366f1' },
  { key: 'education',      label: 'Education',      icon: FiBook,      color: '#0ea5e9' },
  { key: 'experience',     label: 'Experience',     icon: FiBriefcase, color: '#10b981' },
  { key: 'skills',         label: 'Skills',         icon: FiCode,      color: '#f59e0b' },
  { key: 'projects',       label: 'Projects',       icon: FiFolder,    color: '#8b5cf6' },
  { key: 'certifications', label: 'Certifications', icon: FiAward,     color: '#ec4899' },
  { key: 'achievements',   label: 'Achievements',   icon: FiStar,      color: '#f97316' },
  { key: 'languages',      label: 'Languages',      icon: FiGlobe,     color: '#14b8a6' },
];

export default function Builder() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current: resume, saving, lastSaved, selectedTemplate } = useSelector(s => s.resume);
  const [step, setStep] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const [showStylePanel, setShowStylePanel] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [showPreview, setShowPreview] = useState(false); // mobile: preview hidden by default
  const [zoom, setZoom] = useState(0.75);
  const [mobileTab, setMobileTab] = useState('form'); // 'form' | 'preview'
  const autoSaveTimer = useRef(null);
  const printRef = useRef(null);

  useEffect(() => { dispatch(fetchResume(id)); }, [id, dispatch]);

  const triggerAutoSave = useCallback(() => {
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    autoSaveTimer.current = setTimeout(() => {
      if (resume?._id) {
        // Always include the selectedTemplate so auto-save never reverts it
        const dataToSave = selectedTemplate
          ? { ...resume, template: selectedTemplate }
          : resume;
        dispatch(updateResume({ id: resume._id, data: dataToSave }));
      }
    }, 5000);
  }, [resume, selectedTemplate, dispatch]);

  useEffect(() => {
    triggerAutoSave();
    return () => { if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current); };
  }, [resume, triggerAutoSave]);

  const handleUpdate = (field, value) => dispatch(updateCurrentField({ [field]: value }));

  const handleTemplateSelect = (templateId) => {
    // Cancel any pending auto-save so it doesn't race and overwrite the template
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    dispatch(setSelectedTemplate(templateId));
    dispatch(updateResume({ id: resume._id, data: { ...resume, template: templateId } }));
    toast.success('Template updated!');
  };

  const handleImportData = (imported) => {
    const fields = ['personalInfo', 'education', 'experience', 'skills', 'projects', 'certifications', 'achievements', 'languages'];
    const update = {};
    fields.forEach(f => { if (imported[f] !== undefined) update[f] = imported[f]; });
    // Cancel pending autosave, dispatch update, then immediately save merged data
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    dispatch(updateCurrentField(update));
    const merged = { ...resume, ...update, template: selectedTemplate || resume.template };
    dispatch(updateResume({ id: resume._id, data: merged }));
    setStep(0);
  };

  const handleDownload = useReactToPrint({
    contentRef: printRef,
    documentTitle: resume?.title || 'resume',
    onBeforeGetContent: () => toast.loading('Opening print dialog...', { id: 'pdf' }),
    onAfterPrint: () => toast.success('Generated successfully!', { id: 'pdf' }),
    onPrintError: () => toast.error('PDF generation failed', { id: 'pdf' }),
  });

  const handleShare = async () => {
    try {
      const res = await api.patch(`/resumes/${id}/toggle-public`);
      if (res.data.isPublic) {
        await navigator.clipboard.writeText(`${window.location.origin}/r/${res.data.publicId}`);
        toast.success('Public link copied!');
      } else {
        toast.success('Resume set to private');
      }
    } catch { toast.error('Failed to toggle sharing'); }
  };

  if (!resume) return (
    <div className="h-screen flex flex-col items-center justify-center gap-5" style={{ background: '#0c0c12' }}>
      <div className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg"
        style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)' }}>
        <span className="text-white font-black text-base tracking-tight">R</span>
      </div>
      <div className="w-5 h-5 border-2 border-indigo-500/20 border-t-indigo-400 rounded-full animate-spin" />
    </div>
  );

  const stepComponents = [
    <PersonalInfo data={resume.personalInfo || {}} onChange={v => handleUpdate('personalInfo', v)} />,
    <Education data={resume.education || []} onChange={v => handleUpdate('education', v)} />,
    <Experience data={resume.experience || []} onChange={v => handleUpdate('experience', v)} />,
    <Skills data={resume.skills || []} onChange={v => handleUpdate('skills', v)} />,
    <Projects data={resume.projects || []} onChange={v => handleUpdate('projects', v)} />,
    <Certifications data={resume.certifications || []} onChange={v => handleUpdate('certifications', v)} />,
    <Achievements data={resume.achievements || []} onChange={v => handleUpdate('achievements', v)} />,
    <Languages data={resume.languages || []} onChange={v => handleUpdate('languages', v)} />,
  ];

  const currentStep = STEPS[step];

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: '#0c0c12' }}>

      {/* TOP BAR */}
      <div className="shrink-0 flex items-center justify-between px-3 sm:px-4 h-[52px]"
        style={{ background: '#111118', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>

        {/* Left */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button onClick={() => navigate('/')}
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all hover:opacity-80 active:scale-95"
            style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)' }}>
            <span className="text-white font-black text-[11px]">R</span>
          </button>
          <div className="w-px h-4 shrink-0" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <input value={resume.title} onChange={e => handleUpdate('title', e.target.value)}
            className="text-[13px] font-semibold bg-transparent border-none outline-none text-white/90 max-w-[130px] sm:max-w-[220px] px-2 py-1 rounded-md transition-all"
            style={{ caretColor: '#6366f1' }}
            onFocus={e => e.target.style.background = 'rgba(255,255,255,0.05)'}
            onBlur={e => e.target.style.background = 'transparent'} />
          <div className="hidden sm:flex items-center gap-1.5">
            {saving
              ? <span className="flex items-center gap-1 text-[11px] font-medium" style={{ color: '#f59e0b' }}>
                  <FiLoader size={10} className="animate-spin" /> Saving
                </span>
              : lastSaved
              ? <span className="flex items-center gap-1 text-[11px] font-medium" style={{ color: '#10b981' }}>
                  <FiCheck size={10} /> Saved
                </span>
              : null}
          </div>
        </div>

        {/* Center: zoom */}
        <div className="hidden lg:flex items-center gap-0.5 px-1.5 py-1 rounded-lg"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <button onClick={() => setZoom(z => Math.max(0.4, z - 0.1))}
            className="w-6 h-6 flex items-center justify-center rounded-md transition-colors hover:bg-white/10"
            style={{ color: '#6b6b80' }}><FiZoomOut size={11} /></button>
          <span className="text-[11px] font-mono px-2 tabular-nums" style={{ color: '#6b6b80' }}>{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(z => Math.min(1.2, z + 0.1))}
            className="w-6 h-6 flex items-center justify-center rounded-md transition-colors hover:bg-white/10"
            style={{ color: '#6b6b80' }}><FiZoomIn size={11} /></button>
          <div className="w-px h-3.5 mx-1" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <button onClick={() => setZoom(0.75)}
            className="w-6 h-6 flex items-center justify-center rounded-md transition-colors hover:bg-white/10"
            style={{ color: '#6b6b80' }}><FiMaximize2 size={10} /></button>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1.5">
          <button onClick={() => setShowImport(true)}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all hover:bg-white/5"
            style={{ color: '#6b6b80', border: '1px solid rgba(255,255,255,0.07)' }}>
            <FiUpload size={12} /> <span className="hidden md:inline">Import Resume</span>
          </button>
          <button onClick={() => setShowGallery(true)}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all hover:bg-white/5"
            style={{ color: '#6b6b80', border: '1px solid rgba(255,255,255,0.07)' }}>
            <FiLayout size={12} /> <span className="hidden md:inline">Templates</span>
          </button>
          <button onClick={handleShare}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all hover:bg-white/5"
            style={{ color: '#6b6b80', border: '1px solid rgba(255,255,255,0.07)' }}>
            <FiShare2 size={12} /> <span className="hidden md:inline">Share</span>
          </button>
          <button onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all active:scale-95"
            style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)', color: 'white', boxShadow: '0 2px 12px rgba(99,102,241,0.35)' }}>
            <FiDownload size={12} /> <span className="hidden sm:inline">Export PDF</span>
          </button>
        </div>
      </div>

      {/* MOBILE TAB SWITCHER */}
      <div className="lg:hidden shrink-0 flex" style={{ background: '#0c0c12', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        {['form', 'preview'].map(tab => (
          <button key={tab} onClick={() => setMobileTab(tab)}
            className="flex-1 py-2.5 text-[11px] font-semibold tracking-wide uppercase transition-all"
            style={{
              color: mobileTab === tab ? '#818cf8' : '#3d3d52',
              borderBottom: mobileTab === tab ? '2px solid #6366f1' : '2px solid transparent',
            }}>
            {tab === 'form' ? 'Edit' : 'Preview'}
          </button>
        ))}
      </div>

      {/* MAIN BODY */}
      <div className="flex-1 flex overflow-hidden">

        {/* LEFT ICON RAIL */}
        <div className="hidden lg:flex w-[52px] shrink-0 flex-col items-center py-3 gap-0.5 z-20"
          style={{ background: '#111118', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = step === i;
            return (
              <button key={s.key} onClick={() => { setStep(i); setShowStylePanel(false); }} title={s.label}
                className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-150 group"
                style={{
                  background: isActive ? `${s.color}18` : 'transparent',
                  border: isActive ? `1px solid ${s.color}40` : '1px solid transparent',
                }}>
                <Icon size={15} style={{ color: isActive ? s.color : '#3d3d52', transition: 'color 150ms' }} />
                <div className="absolute left-full ml-2.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50"
                  style={{ background: '#1a1a24', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
                  {s.label}
                </div>
              </button>
            );
          })}
          <div className="mt-auto">
            <button onClick={() => setShowStylePanel(s => !s)} title="Style"
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-150"
              style={{
                background: showStylePanel ? 'rgba(99,102,241,0.15)' : 'transparent',
                border: showStylePanel ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
                color: showStylePanel ? '#818cf8' : '#3d3d52',
              }}>
              <FiSliders size={15} />
            </button>
          </div>
        </div>

        {/* FORM PANEL */}
        <div className={`${mobileTab === 'form' ? 'flex' : 'hidden'} lg:flex w-full lg:w-[360px] shrink-0 flex-col overflow-hidden z-10`}
          style={{ background: '#0f0f18', borderRight: '1px solid rgba(255,255,255,0.06)' }}>

          {/* Panel header */}
          <div className="shrink-0 px-4 pt-4 pb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${currentStep.color}18`, border: `1px solid ${currentStep.color}35` }}>
                <currentStep.icon size={13} style={{ color: currentStep.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h2 className="text-[13px] font-bold" style={{ color: '#e4e2f0' }}>{currentStep.label}</h2>
                  <span className="text-[10px] font-medium tabular-nums" style={{ color: '#3d3d52' }}>{step + 1}/{STEPS.length}</span>
                </div>
              </div>
            </div>
            <div className="h-[3px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <motion.div className="h-full rounded-full"
                style={{ background: currentStep.color }}
                animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                transition={{ duration: 0.35, ease: [0.16,1,0.3,1] }} />
            </div>
          </div>

          {/* Mobile step scroll */}
          <div className="lg:hidden shrink-0 flex overflow-x-auto thin-scroll px-3 py-2 gap-1"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <button key={s.key} onClick={() => { setStep(i); setShowStylePanel(false); }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all shrink-0"
                  style={{
                    background: step === i ? `${s.color}18` : 'transparent',
                    color: step === i ? s.color : '#3d3d52',
                    border: step === i ? `1px solid ${s.color}35` : '1px solid transparent',
                  }}>
                  <Icon size={11} /> {s.label}
                </button>
              );
            })}
          </div>

          {/* Dynamic Content Panel */}
          <div className="flex-1 overflow-y-auto thin-scroll position-relative bg-[#0f0f18]">
            <AnimatePresence mode="wait">
              {showStylePanel ? (
                <motion.div key="style-panel"
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.18 }}
                  className="px-4 py-5 block lg:block">
                  <div className="p-5 rounded-xl shadow-sm" style={{ background: '#13131a', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center justify-between mb-5">
                      <p className="text-[11px] font-bold uppercase tracking-[2px]" style={{ color: '#818cf8' }}>Global Style</p>
                      <button onClick={() => setShowStylePanel(false)} className="text-gray-500 hover:text-white lg:hidden">✕</button>
                    </div>
                    <div className="style-panel-dark">
                      <StylePanel />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key={`step-${step}`}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
                  className="px-4 py-4">
                  <div className="form-dark">{stepComponents[step]}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom nav */}
          <div className="shrink-0 px-4 py-3 flex items-center justify-between"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0c0c12' }}>
            <button onClick={() => { setStep(s => Math.max(0, s - 1)); setShowStylePanel(false); }} disabled={step === 0 || showStylePanel}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-semibold transition-all disabled:opacity-25 hover:bg-white/5"
              style={{ color: '#6b6b80', border: '1px solid rgba(255,255,255,0.07)' }}>
              <FiChevronLeft size={12} /> Prev
            </button>

            <div className="flex items-center gap-1">
              {STEPS.map((s, i) => (
                <button key={i} onClick={() => { setStep(i); setShowStylePanel(false); }}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === step ? '16px' : '4px',
                    height: '4px',
                    background: i === step ? currentStep.color : i < step ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.07)',
                  }} />
              ))}
            </div>

            <button onClick={() => { setStep(s => Math.min(STEPS.length - 1, s + 1)); setShowStylePanel(false); }} disabled={step === STEPS.length - 1 || showStylePanel}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-semibold transition-all disabled:opacity-25"
              style={{ background: `${currentStep.color}18`, color: currentStep.color, border: `1px solid ${currentStep.color}35` }}>
              Next <FiChevronRight size={12} />
            </button>
          </div>
        </div>

        {/* CANVAS */}
        <div className={`${mobileTab === 'preview' ? 'flex' : 'hidden'} lg:flex flex-1 flex-col overflow-hidden`}>
          <div className="flex-1 overflow-auto thin-scroll relative"
            style={{ background: '#0a0a10' }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }} />
            <div className="relative z-10 flex justify-center py-8 px-6">
              <motion.div
                animate={{ scale: zoom }}
                transition={{ duration: 0.2, ease: [0.16,1,0.3,1] }}
                style={{ transformOrigin: 'top center', width: '794px' }}>
                <div ref={printRef} id="resume-preview-container" style={{ borderRadius: '3px', overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)' }}>
                  <ResumePreview resume={resume} selectedTemplate={selectedTemplate} />
                </div>
              </motion.div>
            </div>
          </div>

          {/* ATS bar */}
          <div className="shrink-0 px-4 py-2.5 flex items-center"
            style={{ background: '#111118', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <AtsScoreDark resumeData={resume} />
          </div>
        </div>
      </div>

      {/* Import Resume */}
      <AnimatePresence>
        {showImport && (
          <ImportResume onImport={handleImportData} onClose={() => setShowImport(false)} />
        )}
      </AnimatePresence>

      {/* Template Gallery */}
      <AnimatePresence>
        {showGallery && (
          <TemplateGallery
            resume={resume}
            current={selectedTemplate || resume.template || 'modernPro'}
            onSelect={handleTemplateSelect}
            onClose={() => setShowGallery(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ATS Score bar */
function AtsScoreDark({ resumeData }) {
  const [score, setScore] = useState(resumeData?.atsScore || 0);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState([]);
  const [open, setOpen] = useState(false);

  const analyze = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/ats-score', { resumeData });
      setScore(res.data.score);
      setFeedback(res.data.feedback);
      setOpen(true);
    } catch { /* silent */ }
    setLoading(false);
  };

  const color = score >= 70 ? '#10b981' : score >= 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex items-center gap-3 w-full relative">
      <span className="text-[10px] font-semibold uppercase tracking-[2px] shrink-0 hidden sm:block" style={{ color: '#3d3d52' }}>ATS</span>
      <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div className="h-full rounded-full"
          animate={{ width: `${score}%` }} transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
          style={{ background: color }} />
      </div>
      <span className="text-[11px] font-bold tabular-nums shrink-0" style={{ color }}>{score}%</span>
      <button onClick={analyze} disabled={loading}
        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-all shrink-0 disabled:opacity-40 hover:bg-white/5"
        style={{ color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)' }}>
        {loading ? '…' : 'Analyze'}
      </button>

      <AnimatePresence>
        {open && feedback.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: [0.16,1,0.3,1] }}
            className="absolute bottom-full mb-3 right-0 w-72 rounded-2xl p-4 z-50"
            style={{ background: '#16151e', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}>
            <div className="flex justify-between items-center mb-3">
              <span className="text-[13px] font-bold" style={{ color: '#e4e2f0' }}>ATS Feedback</span>
              <button onClick={() => setOpen(false)}
                className="w-6 h-6 flex items-center justify-center rounded-lg transition-colors hover:bg-white/10"
                style={{ color: '#3d3d52' }}>
                <FiX size={13} />
              </button>
            </div>
            <ul className="space-y-2">
              {feedback.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-[11px] leading-relaxed" style={{ color: '#6b6b80' }}>
                  <span className="mt-0.5 shrink-0" style={{ color: '#f59e0b' }}>▲</span> {f}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
