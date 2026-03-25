import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { useReactToPrint } from 'react-to-print';
import {
  FiArrowLeft, FiDownload, FiShare2, FiCheck, FiLoader,
  FiLayout, FiSliders, FiUser, FiBook,
  FiBriefcase, FiCode, FiFolder, FiAward, FiStar, FiGlobe,
  FiZoomIn, FiZoomOut, FiMaximize2, FiChevronRight, FiChevronLeft,
  FiUpload, FiX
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
  { key: 'education',      label: 'Education',      icon: FiBook,      color: '#6366f1' },
  { key: 'experience',     label: 'Experience',     icon: FiBriefcase, color: '#6366f1' },
  { key: 'skills',         label: 'Skills',         icon: FiCode,      color: '#6366f1' },
  { key: 'projects',       label: 'Projects',       icon: FiFolder,    color: '#6366f1' },
  { key: 'certifications', label: 'Certifications', icon: FiAward,     color: '#6366f1' },
  { key: 'achievements',   label: 'Achievements',   icon: FiStar,      color: '#6366f1' },
  { key: 'languages',      label: 'Languages',      icon: FiGlobe,     color: '#6366f1' },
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
  const [zoom, setZoom] = useState(0.8);
  const [mobileTab, setMobileTab] = useState('form');
  
  const autoSaveTimer = useRef(null);
  const printRef = useRef(null);

  useEffect(() => { dispatch(fetchResume(id)); }, [id, dispatch]);

  const triggerAutoSave = useCallback(() => {
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    autoSaveTimer.current = setTimeout(() => {
      if (resume?._id) {
        const dataToSave = selectedTemplate ? { ...resume, template: selectedTemplate } : resume;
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
    if (autoSaveTimer.current) clearTimeout(autoSaveTimer.current);
    dispatch(setSelectedTemplate(templateId));
    dispatch(updateResume({ id: resume._id, data: { ...resume, template: templateId } }));
    toast.success('Template updated!');
  };

  const handleImportData = (imported) => {
    const fields = ['personalInfo', 'education', 'experience', 'skills', 'projects', 'certifications', 'achievements', 'languages'];
    const update = {};
    fields.forEach(f => { if (imported[f] !== undefined) update[f] = imported[f]; });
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
    <div className="h-screen flex flex-col items-center justify-center gap-5 bg-[#05050A]">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)' }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-pulse">
          <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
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
    <div className="flex h-screen w-screen overflow-hidden bg-[#05050A] text-white" style={{ fontFamily: 'var(--font-ui)' }}>
      
      {/* 📱 MOBILE NAVIGATION BAR */}
      <div className="lg:hidden absolute top-0 left-0 right-0 h-14 bg-[#0a0a0f] border-b border-white/5 flex items-center justify-between px-4 z-50">
        <button onClick={() => navigate('/')} className="w-8 h-8 rounded-lg flex items-center justify-center bg-indigo-500/20 text-indigo-400">
          <FiArrowLeft size={16} />
        </button>
        <div className="flex bg-[#16151e] rounded-lg p-1 border border-white/5">
          {['form', 'preview'].map(tab => (
            <button key={tab} onClick={() => setMobileTab(tab)} className="px-3 py-1 text-[11px] font-bold tracking-wider uppercase rounded-md transition-colors"
              style={{ background: mobileTab === tab ? '#6366f1' : 'transparent', color: mobileTab === tab ? '#fff' : '#56566e' }}>{tab}</button>
          ))}
        </div>
      </div>

      {/* 🖥️ COLUMN 1: NAV RAIL (Desktop Only) */}
      <div className="hidden lg:flex w-[68px] shrink-0 bg-[#0a0a0f] border-r border-white/5 flex-col items-center py-6 z-20">
        <button onClick={() => navigate('/')} title="Dashboard"
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-6 shadow-xl active:scale-95 transition-transform"
          style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="flex flex-col gap-2 w-full px-2">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const active = step === i && !showStylePanel;
            return (
              <button key={s.key} onClick={() => { setStep(i); setShowStylePanel(false); }} title={s.label}
                className="w-full aspect-square rounded-xl flex items-center justify-center transition-colors group relative"
                style={{ background: active ? 'rgba(255,255,255,0.06)' : 'transparent', color: active ? s.color : '#56566e' }}>
                <Icon size={active ? 20 : 18} className="transition-all duration-200" />
                <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg text-[11px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl bg-[#1c1b28] border border-white/10">
                  {s.label}
                </span>
                {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-md" style={{ background: s.color }} />}
              </button>
            )
          })}
        </div>

        <div className="mt-auto w-full px-2">
          <div className="w-full h-px bg-white/5 mb-2" />
          <button onClick={() => setShowStylePanel(true)} title="Global Styles"
            className="w-full aspect-square rounded-xl flex items-center justify-center transition-colors group relative"
            style={{ background: showStylePanel ? 'rgba(99,102,241,0.15)' : 'transparent', color: showStylePanel ? '#818cf8' : '#56566e' }}>
            <FiSliders size={showStylePanel ? 20 : 18} className="transition-all" />
            <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg text-[11px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl bg-[#1c1b28] border border-white/10">Global Style</span>
          </button>
        </div>
      </div>

      {/* 🖥️ COLUMN 2: INSPECTOR DESK (Form Area) */}
      <div className={`${mobileTab === 'form' ? 'flex pt-14 lg:pt-0' : 'hidden'} lg:flex w-full lg:w-[400px] shrink-0 bg-[#0c0c12] border-r border-white/5 flex-col z-10 relative`}>
        
        {/* Mobile-only Step Navigator inside Form view */}
        <div className="lg:hidden shrink-0 w-full overflow-x-auto thin-scroll flex items-center gap-2 p-3 border-b border-white/5 bg-[#0a0a0f]">
          {STEPS.map((s, i) => (
            <button key={s.key} onClick={() => { setStep(i); setShowStylePanel(false); }} className="px-3 py-1.5 rounded-lg text-[12px] font-bold whitespace-nowrap border" style={{ background: step === i ? `${s.color}15` : 'transparent', color: step === i ? s.color : '#56566e', border: step === i ? `1px solid ${s.color}30` : '1px solid transparent' }}>
              {s.label}
            </button>
          ))}
          <button onClick={() => setShowStylePanel(true)} className="px-3 py-1.5 rounded-lg text-[12px] font-bold whitespace-nowrap border" style={{ background: showStylePanel ? 'rgba(99,102,241,0.15)' : 'transparent', color: showStylePanel ? '#818cf8' : '#56566e', borderColor: showStylePanel ? 'rgba(99,102,241,0.3)' : 'transparent' }}>Styles</button>
        </div>

        {/* Inspector Header */}
        <div className="shrink-0 p-6 pb-4 border-b border-white/5">
          <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 border border-white/10">
                 {showStylePanel ? <FiSliders size={18} className="text-indigo-400" /> : <currentStep.icon size={18} style={{ color: currentStep.color }} />}
               </div>
               <div>
                  <h2 className="text-[12px] text-luxury">{showStylePanel ? 'Global Style' : currentStep.label}</h2>
                  <p className="text-[10px] text-luxury opacity-40 mt-1">{showStylePanel ? 'Design System' : `Section ${step + 1} of ${STEPS.length}`}</p>
               </div>
             </div>
          </div>
          {!showStylePanel && (
            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
               <motion.div className="h-full rounded-full" style={{ background: currentStep.color }} animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.3 }} />
            </div>
          )}
        </div>

        {/* Dynamic Editor Panel */}
        <div className="flex-1 overflow-y-auto thin-scroll p-6 pt-2 relative bg-[#0c0c12]">
          <AnimatePresence mode="wait">
             {showStylePanel ? (
               <motion.div key="styles" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="style-panel-dark">
                  <div className="p-5 rounded-xl bg-indigo-500/5 border border-indigo-500/20 mb-6">
                     <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 mb-2">Typography & Spacing</p>
                     <p className="text-[12px] text-indigo-300/70 leading-relaxed mb-4">These properties uniformly dictate the entire visual architecture of your layout.</p>
                     <StylePanel />
                  </div>
               </motion.div>
             ) : (
               <motion.div key={`step-${step}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.15 }} className="form-dark">
                 {stepComponents[step]}
               </motion.div>
             )}
          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        <div className="shrink-0 p-5 border-t border-white/5 flex items-center justify-between bg-[#0a0a0f]">
          <button onClick={() => { setStep(s => Math.max(0, s - 1)); setShowStylePanel(false); }} disabled={step === 0 || showStylePanel}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[12px] font-bold text-gray-400 hover:bg-white/5 transition-colors disabled:opacity-30">
            <FiChevronLeft size={16} /> Back
          </button>
          
          <button onClick={() => { setStep(s => Math.min(STEPS.length - 1, s + 1)); setShowStylePanel(false); }} disabled={step === STEPS.length - 1 || showStylePanel}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-[12px] font-bold text-white transition-all disabled:opacity-30 shadow-lg active:scale-95"
            style={{ background: showStylePanel ? '#6366f1' : currentStep.color }}>
            Continue <FiChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* 🖥️ COLUMN 3: EXPERT CANVAS (Workspace) */}
      <div className={`${mobileTab === 'preview' ? 'flex pt-14 lg:pt-0' : 'hidden'} lg:flex flex-1 flex-col bg-[#05050A] relative`}>
        
        {/* Workspace Toolbar */}
        <div className="shrink-0 h-[68px] border-b border-white/5 flex items-center justify-between px-6 bg-[#0a0a0f]/80 backdrop-blur-sm z-10">
           
           {/* Document Name */}
           <div className="flex flex-col">
             <input value={resume.title} onChange={e => handleUpdate('title', e.target.value)}
               className="text-[15px] font-bold bg-transparent border-none outline-none text-white w-[250px] mb-0.5 hover:bg-white/5 rounded px-1 -ml-1 transition-colors" />
             {saving ? <span className="text-[11px] font-medium text-amber-500 flex items-center gap-1"><FiLoader size={10} className="animate-spin" /> Saving...</span> :
              lastSaved ? <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1"><FiCheck size={10} /> Saved successfully</span> : null}
           </div>

           {/* Central Tools (Templates, Import) */}
           <div className="hidden xl:flex items-center gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
             <button onClick={() => setShowImport(true)} className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-[12px] font-bold text-gray-300 hover:bg-white/10 transition-colors">
               <FiUpload size={14} /> Import
             </button>
             <button onClick={() => setShowGallery(true)} className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-[12px] font-bold text-indigo-300 bg-indigo-500/15 hover:bg-indigo-500/25 transition-colors">
               <FiLayout size={14} /> Templates
             </button>
           </div>

           {/* Right Actions (Zoom & Export) */}
           <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-1">
                <button onClick={() => setZoom(z => Math.max(0.4, z - 0.1))} className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10"><FiZoomOut size={16}/></button>
                <span className="text-[12px] font-mono text-gray-400 w-10 text-center">{Math.round(zoom * 100)}%</span>
                <button onClick={() => setZoom(z => Math.min(1.5, z + 0.1))} className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10"><FiZoomIn size={16}/></button>
             </div>
             
             <div className="w-px h-6 bg-white/10 hidden sm:block" />
             
             <div className="flex items-center gap-2">
               <button onClick={handleShare} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10 transition-colors"><FiShare2 size={16}/></button>
               <button onClick={handleDownload} className="flex items-center gap-2 px-5 h-10 rounded-xl text-[13px] font-bold text-white transition-all active:scale-95 shadow-xl hover:-translate-y-0.5"
                 style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
                 <FiDownload size={16} /> <span className="hidden sm:inline">Export PDF</span>
               </button>
             </div>
           </div>
        </div>

        {/* Absolute infinite grid space */}
        <div className="flex-1 overflow-auto thin-scroll relative py-12 flex justify-center w-full bg-[#05050A]">
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            
            <div className="relative z-10 w-full flex justify-center">
              <motion.div animate={{ scale: zoom }} transition={{ duration: 0.2 }} style={{ transformOrigin: 'top center', width: '794px', flexShrink: 0 }}>
                <div ref={printRef} style={{ borderRadius: '4px', overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)' }}>
                  <ResumePreview resume={resume} selectedTemplate={selectedTemplate} />
                </div>
              </motion.div>
            </div>
        </div>

        {/* ATS Floating Mini Console */}
        <div className="absolute bottom-6 right-6 z-20 w-80">
           <AtsScoreDark resumeData={resume} />
        </div>

      </div>

      {/* Modals */}
      <AnimatePresence>
        {showImport && <ImportResume onImport={handleImportData} onClose={() => setShowImport(false)} />}
        {showGallery && <TemplateGallery resume={resume} current={selectedTemplate || resume.template || 'modernPro'} onSelect={handleTemplateSelect} onClose={() => setShowGallery(false)} />}
      </AnimatePresence>
    </div>
  );
}

/* ATS Score bar optimized for dark linear layout */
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
    <div className="bg-[#0a0a0f]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl relative">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-[14px]" style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
           {score}
        </div>
        <div className="flex-1">
           <h3 className="text-[11px] text-luxury mb-1">ATS Optimization</h3>
           <div className="w-full h-1.5 rounded-full overflow-hidden bg-white/10">
              <motion.div className="h-full rounded-full" animate={{ width: `${score}%` }} style={{ background: color }} transition={{ duration: 0.8 }} />
           </div>
        </div>
        <button onClick={analyze} disabled={loading} className="px-3 py-1.5 rounded-lg text-luxury text-[10px] text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors disabled:opacity-50 border border-indigo-500/20">
           {loading ? 'WAIT' : 'ANALYZE'}
        </button>
      </div>

      <AnimatePresence>
        {open && feedback.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-full mb-4 right-0 w-[340px] rounded-2xl p-5 bg-[#16151e] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[14px] font-bold text-white">Analysis Report</span>
              <button onClick={() => setOpen(false)} className="w-7 h-7 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-gray-400"><FiX size={14} /></button>
            </div>
            <ul className="space-y-3">
              {feedback.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-[12px] leading-relaxed text-gray-300">
                  <span className="mt-0.5 shrink-0" style={{ color }}>●</span> {f}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
