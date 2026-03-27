import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
// import { useReactToPrint } from 'react-to-print';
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
  { key: 'personal', label: 'Personal', icon: FiUser, color: 'var(--token-accent)' },
  { key: 'education', label: 'Education', icon: FiBook, color: 'var(--token-accent)' },
  { key: 'experience', label: 'Experience', icon: FiBriefcase, color: 'var(--token-accent)' },
  { key: 'skills', label: 'Skills', icon: FiCode, color: 'var(--token-accent)' },
  { key: 'projects', label: 'Projects', icon: FiFolder, color: 'var(--token-accent)' },
  { key: 'certifications', label: 'Certifications', icon: FiAward, color: 'var(--token-accent)' },
  { key: 'achievements', label: 'Achievements', icon: FiStar, color: 'var(--token-accent)' },
  { key: 'languages', label: 'Languages', icon: FiGlobe, color: 'var(--token-accent)' },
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
  const [zoom, setZoom] = useState(0.75);
  const [mobileTab, setMobileTab] = useState('form');
  const [isGenerating, setIsGenerating] = useState(false);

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

  const handleDownload = async () => {
    try {
      setIsGenerating(true);
      const res = await api.get(`/pdf/${id}`, { responseType: 'blob' });
      
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${resume.title || 'resume'}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      toast.success('Generated successfully!');
    } catch (err) {
      console.error('Download error:', err);
      toast.error('Failed to generate PDF');
    } finally {
      setIsGenerating(false);
    }
  };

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
    <div className="h-screen flex flex-col items-center justify-center gap-5" style={{ background: 'var(--token-bg-base)' }}>
      <div className="flex flex-col w-20 py-6 z-10 hidden md:flex items-center" style={{ background: 'var(--token-surface)', borderRight: '1px solid var(--token-border)' }}>
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-8 shadow-sm" style={{ background: 'var(--token-bg-muted)', border: '1px solid var(--token-border)' }}>
          <img src="/logo.svg" alt="Resume Pilot" className="w-8 h-8" />
        </div>
      </div>
      <div className="w-5 h-5 border-2 rounded-full animate-spin" style={{ borderColor: 'var(--token-accent-subtle)', borderTopColor: 'var(--token-accent)' }} />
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
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: 'var(--token-bg-base)', color: 'var(--token-text-primary)', fontFamily: 'var(--font-ui)' }}>

      {/* 📱 MOBILE NAVIGATION BAR */}
      <div className="lg:hidden absolute top-0 left-0 right-0 h-14 flex items-center justify-between px-4 z-50" style={{ background: 'var(--token-surface)', borderBottom: '1px solid var(--token-border)' }}>
        <button onClick={() => navigate('/')} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--token-accent-subtle)', color: 'var(--token-accent)' }}>
          <FiArrowLeft size={16} />
        </button>
        <div className="flex rounded-lg p-1" style={{ background: 'var(--token-bg-subtle)', border: '1px solid var(--token-border)' }}>
          {['form', 'preview'].map(tab => (
            <button key={tab} onClick={() => setMobileTab(tab)} className="px-3 py-1 text-[11px] font-bold tracking-wider uppercase rounded-md transition-colors"
              style={{ background: mobileTab === tab ? 'var(--token-surface-raised)' : 'transparent', color: mobileTab === tab ? 'var(--token-accent)' : 'var(--token-text-tertiary)', boxShadow: mobileTab === tab ? 'var(--shadow-sm)' : 'none' }}>{tab}</button>
          ))}
        </div>
      </div>

      {/* 🖥️ COLUMN 1: NAV RAIL (Desktop Only) */}
      <div className="hidden lg:flex w-[64px] shrink-0 flex-col items-center pt-6 pb-0 z-20" style={{ background: 'var(--token-surface)', borderRight: '1px solid var(--token-border)' }}>
        <button onClick={() => navigate('/')} title="Dashboard"
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/10 active:scale-95 transition-all group"
          style={{ background: 'linear-gradient(135deg, var(--token-accent), var(--color-accent-900))' }}>
          <FiArrowLeft size={18} color="#fff" className="transition-transform group-hover:-translate-x-0.5" />
        </button>

        <div className="flex flex-col gap-1 w-full px-1">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const active = step === i && !showStylePanel;
            return (
              <button key={s.key} onClick={() => { setStep(i); setShowStylePanel(false); }} title={s.label}
                className="w-full h-12 flex items-center justify-center transition-all group relative"
                style={{ color: active ? 'var(--token-accent)' : 'var(--token-text-tertiary)' }}
                onMouseEnter={e => { if(!active) e.currentTarget.style.color = 'var(--token-text-secondary)' }}
                onMouseLeave={e => { if(!active) e.currentTarget.style.color = 'var(--token-text-tertiary)' }}>
                <Icon size={active ? 22 : 20} className="transition-all" />
                {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r-md" style={{ background: 'var(--token-accent)' }} />}
              </button>
            )
          })}
        </div>

        <div className="mt-auto w-full flex flex-col items-center pb-0">
          <div className="w-6 h-px mb-2" style={{ background: 'var(--token-border)' }} />
          <button onClick={() => setShowStylePanel(true)} title="Global Styles"
            className="w-full h-12 flex items-center justify-center transition-all group relative"
            style={{ color: showStylePanel ? 'var(--token-accent)' : 'var(--token-text-tertiary)' }}
            onMouseEnter={e => { if(!showStylePanel) e.currentTarget.style.color = 'var(--token-text-secondary)' }}
            onMouseLeave={e => { if(!showStylePanel) e.currentTarget.style.color = 'var(--token-text-tertiary)' }}>
            <FiSliders size={showStylePanel ? 22 : 20} />
            {showStylePanel && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r-md" style={{ background: 'var(--token-accent)' }} />}
          </button>
        </div>
      </div>

      {/* 🖥️ COLUMN 2: INSPECTOR DESK (Form Area) */}
      <div className={`${mobileTab === 'form' ? 'flex pt-14 lg:pt-0' : 'hidden'} lg:flex w-full lg:w-[340px] shrink-0 flex-col z-10 relative`} style={{ background: 'var(--token-surface)', borderRight: '1px solid var(--token-border)' }}>

        {/* Mobile-only Step Navigator inside Form view */}
        <div className="lg:hidden shrink-0 w-full overflow-x-auto thin-scroll flex items-center gap-2 p-3 border-b border-[#d2d2d7] bg-[#ffffff]">
          {STEPS.map((s, i) => (
            <button key={s.key} onClick={() => { setStep(i); setShowStylePanel(false); }} className="px-3 py-1.5 rounded-lg text-[12px] font-bold whitespace-nowrap border" style={{ background: step === i ? `${s.color}15` : 'transparent', color: step === i ? s.color : '#56566e', border: step === i ? `1px solid ${s.color}30` : '1px solid transparent' }}>
              {s.label}
            </button>
          ))}
          <button onClick={() => setShowStylePanel(true)} className="px-3 py-1.5 rounded-lg text-[12px] font-bold whitespace-nowrap border" style={{ background: showStylePanel ? 'rgba(0,113,227,0.15)' : 'transparent', color: showStylePanel ? '#0071e3' : '#56566e', borderColor: showStylePanel ? 'rgba(0,113,227,0.3)' : 'transparent' }}>Styles</button>
        </div>

        {/* Inspector Header */}
        <div className="shrink-0 px-4 py-3 bg-white" style={{ borderBottom: '1px solid var(--token-border)' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-0">
              <div className="flex flex-col">
                <p className="text-[8px] font-black uppercase tracking-[2px] opacity-40" style={{ color: 'var(--token-text-tertiary)', marginBottom: '0px' }}>{showStylePanel ? 'System' : `Step ${step + 1} of ${STEPS.length}`}</p>
                <h2 className="text-[17px] font-black tracking-tight" style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)', lineHeight: 1 }}>{showStylePanel ? 'Global Design' : currentStep.label}</h2>
              </div>
            </div>
          </div>
          {!showStylePanel && (
            <div className="w-full h-[1.5px] rounded-full overflow-hidden" style={{ background: 'var(--token-bg-muted)' }}>
              <motion.div className="h-full rounded-full" style={{ background: 'var(--token-accent)' }} animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.4, ease: "circOut" }} />
            </div>
          )}
        </div>

        {/* Dynamic Editor Panel */}
        <div className="flex-1 overflow-y-auto thin-scroll px-4 py-5 relative" style={{ background: 'var(--token-surface)' }}>
          <AnimatePresence mode="wait">
            {showStylePanel ? (
              <motion.div key="styles" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="form-apple">
                <StylePanel />
              </motion.div>
            ) : (
              <motion.div key={`step-${step}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.15 }}>
                {stepComponents[step]}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        <div className="shrink-0 px-4 py-2.5 flex items-center justify-between" style={{ borderTop: '1px solid var(--token-border)', background: 'var(--token-surface)' }}>
          <button onClick={() => { setStep(s => Math.max(0, s - 1)); setShowStylePanel(false); }} disabled={step === 0 && !showStylePanel}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-bold transition-all disabled:opacity-30 border-2 border-transparent hover:bg-slate-50 text-slate-500 hover:text-black">
            <FiChevronLeft size={16} /> {showStylePanel ? 'Discard' : 'Back'}
          </button>

          <button onClick={() => { if(showStylePanel) { setShowStylePanel(false); } else { setStep(s => Math.min(STEPS.length - 1, s + 1)); } }}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-[12px] font-black text-white transition-all disabled:opacity-30 shadow-sm active:scale-95"
            style={{ background: 'var(--token-accent)' }}>
            {showStylePanel ? 'Done Styling' : step === STEPS.length - 1 ? 'Finish' : 'Continue'} <FiChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* 🖥️ COLUMN 3: EXPERT CANVAS (Workspace) */}
      <div className={`${mobileTab === 'preview' ? 'flex pt-14 lg:pt-0' : 'hidden'} lg:flex flex-1 flex-col relative`} style={{ background: 'var(--token-bg-subtle)' }}>

        {/* Workspace Toolbar */}
        <div className="shrink-0 h-[64px] flex items-center justify-between px-8 z-10 bg-white" style={{ borderBottom: '1px solid var(--token-border)' }}>

          {/* Document Name */}
          <div className="flex flex-col">
            <input value={resume.title} onChange={e => handleUpdate('title', e.target.value)}
              className="text-[18px] font-black bg-transparent border-none outline-none w-[240px] mb-0.5 rounded px-1 -ml-1 transition-all focus:bg-gray-50 capitalize"
              style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)' }} />
            {saving ? <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 flex items-center gap-1.5"><FiLoader size={11} className="animate-spin" /> Syncing...</span> :
             lastSaved ? <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 flex items-center gap-1.5"><FiCheck size={11} /> Cloud Saved</span> : null}
          </div>

          {/* Central Tools */}
          <div className="hidden xl:flex items-center gap-2 p-1.5 rounded-xl transition-all" style={{ background: 'var(--token-bg-subtle)', border: '1px solid var(--token-border)' }}>
            <button onClick={() => setShowImport(true)} className="flex items-center gap-2 px-5 py-2 rounded-lg text-[13px] font-bold transition-all border border-transparent"
              style={{ color: 'var(--token-text-secondary)' }}
              onMouseEnter={e => { e.currentTarget.style.color='var(--token-text-primary)'; e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.borderColor = 'var(--token-border)'; }}
              onMouseLeave={e => { e.currentTarget.style.color='var(--token-text-secondary)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; }}>
              <FiUpload size={14} /> Import Data
            </button>
            <button onClick={() => setShowGallery(true)} className="flex items-center gap-2 px-5 py-2 rounded-lg text-[13px] font-black transition-all shadow-sm border border-transparent"
              style={{ color: 'var(--token-accent)', background: '#fff' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--token-accent-border)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; }}>
              <FiLayout size={14} /> Change Template
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button onClick={handleShare} className="w-10 h-10 flex items-center justify-center rounded-xl transition-all border shadow-sm group"
             style={{ background: 'var(--token-surface)', border: '1px solid var(--token-border)', color: 'var(--token-text-secondary)' }}
             onMouseEnter={e => { e.currentTarget.style.background = 'var(--token-bg-subtle)'; e.currentTarget.style.color = 'var(--token-text-primary)'; e.currentTarget.style.borderColor = 'var(--token-border-strong)' }}
             onMouseLeave={e => { e.currentTarget.style.background = 'var(--token-surface)'; e.currentTarget.style.color = 'var(--token-text-secondary)'; e.currentTarget.style.borderColor = 'var(--token-border)' }}><FiShare2 size={16} className="transition-transform group-hover:scale-110" /></button>
            <button onClick={handleDownload} className="flex items-center justify-center gap-2 px-8 h-10 rounded-xl text-[14px] font-black text-white transition-all active:scale-95 shadow-xl shadow-blue-500/20"
              style={{ background: 'linear-gradient(135deg, var(--token-accent), var(--color-accent-900))' }}>
              <FiDownload size={16} /> <span className="hidden sm:inline">Export PDF</span>
            </button>
          </div>
        </div>

        {/* Absolute infinite grid space */}
        <div className="flex-1 overflow-auto thin-scroll relative py-12 flex flex-col items-center w-full" style={{ background: 'var(--token-bg-muted)' }}>
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(15,23,42,0.08) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

          <div className="relative z-10 w-full flex justify-center mt-4 mb-24">
            <motion.div animate={{ scale: zoom }} transition={{ duration: 0.2 }} style={{ transformOrigin: 'top center', width: '210mm', flexShrink: 0 }}>
              <div ref={printRef} id="resume-print-root" style={{ borderRadius: '0px', overflow: 'visible', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px var(--token-border)', background: '#fff' }}>
                <ResumePreview resume={resume} selectedTemplate={selectedTemplate} />
              </div>
            </motion.div>
          </div>

          {/* Floating Zoom Controls (Canva style) */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 rounded-2xl z-30 shadow-2xl border" 
            style={{ background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', borderColor: 'var(--token-border)' }}>
            <button onClick={() => setZoom(z => Math.max(0.4, z - 0.1))} className="p-2 rounded-lg hover:bg-slate-100 transition-colors" style={{ color: 'var(--token-text-primary)' }}><FiZoomOut size={16} /></button>
            <div className="w-px h-4 bg-slate-200" />
            <span className="text-[13px] font-black w-14 text-center tabular-nums" style={{ color: 'var(--token-text-primary)' }}>{Math.round(zoom * 100)}%</span>
            <div className="w-px h-4 bg-slate-200" />
            <button onClick={() => setZoom(z => Math.min(1.5, z + 0.1))} className="p-2 rounded-lg hover:bg-slate-100 transition-colors" style={{ color: 'var(--token-text-primary)' }}><FiZoomIn size={16} /></button>
            <div className="w-px h-4 bg-slate-200" />
            <button onClick={() => setZoom(0.75)} title="Reset Zoom" className="p-2 rounded-lg hover:bg-slate-100 transition-colors" style={{ color: 'var(--token-text-secondary)' }}><FiMaximize2 size={16} /></button>
          </div>
        </div>

      </div>

      {/* Modals & Overlays */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/80 backdrop-blur-md">
            <div className="w-64 flex flex-col items-center text-center">
              <div className="relative w-16 h-16 mb-6">
                <div className="absolute inset-0 rounded-2xl border-4 border-slate-100" />
                <motion.div className="absolute inset-0 rounded-2xl border-4 border-t-blue-600" 
                  animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
              </div>
              <h3 className="text-[18px] font-black tracking-tight text-slate-900 mb-2">Preparing Your Design</h3>
              <p className="text-[13px] font-medium text-slate-500 leading-relaxed px-4">We're rendering your resume with pixel perfection. This will take just a moment.</p>
              
              <div className="mt-8 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                <motion.div className="h-full bg-blue-600" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 3, ease: "easeInOut" }} />
              </div>
            </div>
          </motion.div>
        )}
        {showImport && <ImportResume onImport={handleImportData} onClose={() => setShowImport(false)} />}
        {showGallery && <TemplateGallery resume={resume} current={selectedTemplate || resume.template || 'modernPro'} onSelect={handleTemplateSelect} onClose={() => setShowGallery(false)} />}
      </AnimatePresence>
    </div>
  );
}
