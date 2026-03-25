import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus, FiEdit2, FiTrash2, FiShare2, FiDownload,
  FiFileText, FiClock, FiGlobe, FiLock, FiMoreVertical,
} from 'react-icons/fi';
import { fetchResumes, createResume, deleteResume } from '../store/slices/resumeSlice';
import { templateMeta, templateMap } from '../templates';
import { normalizeResume } from '../utils/normalizeResume';
import { defaultStyleConfig } from '../utils/styleConfig';
import toast from 'react-hot-toast';
import api from '../services/api';

/* ── Sample data for thumbnails ── */
const SAMPLE = {
  personalInfo: { firstName:'Alex',lastName:'Morgan',fullName:'Alex Morgan',title:'Senior Product Designer',email:'alex.morgan@email.com',phone:'+1 (555) 234-5678',location:'San Francisco, CA',linkedin:'linkedin.com/in/alexmorgan',website:'alexmorgan.design',summary:'Award-winning product designer with 7+ years of experience creating intuitive, user-centered digital products for Fortune 500 companies and high-growth startups. Expert in design systems, user research, and cross-functional collaboration driving measurable business outcomes.' },
  experience:[
    {company:'Stripe',title:'Senior Product Designer',position:'Senior Product Designer',location:'San Francisco, CA',startDate:'Jan 2021',endDate:'Present',current:true,description:'Led end-to-end design for core payment products',bullets:['Led redesign of core payment flow, increasing conversion rate by 24% and reducing drop-off by 18%','Built and maintained a design system used by 40+ engineers across 6 product teams','Conducted 50+ user research sessions to inform product strategy and roadmap decisions','Mentored 3 junior designers and established design review processes across the org']},
    {company:'Figma',title:'Product Designer',position:'Product Designer',location:'Remote',startDate:'Mar 2019',endDate:'Dec 2020',current:false,description:'Designed collaborative features for the core product',bullets:['Designed real-time collaboration features now used by 4M+ designers worldwide','Shipped 12 major feature releases including Auto Layout, Components, and Variants','Reduced onboarding time by 35% through redesigned first-run experience']},
    {company:'Airbnb',title:'UX Designer',position:'UX Designer',location:'San Francisco, CA',startDate:'Jun 2017',endDate:'Feb 2019',current:false,description:'Designed host and guest experiences',bullets:['Redesigned the host onboarding flow, increasing host sign-ups by 22%','Created accessibility guidelines adopted across all Airbnb product surfaces']},
  ],
  education:[
    {school:'Carnegie Mellon University',degree:'M.Des.',field:'Interaction Design',startDate:'2015',endDate:'2017',gpa:'3.9'},
    {school:'UC San Diego',degree:'B.S.',field:'Cognitive Science',startDate:'2011',endDate:'2015',gpa:'3.7'},
  ],
  skills:[{category:'Design',items:['Figma','Sketch','Adobe XD','Prototyping','Design Systems','User Research','Wireframing','Usability Testing']},{category:'Technical',items:['HTML/CSS','React','TypeScript','Storybook','Framer']},{category:'Soft Skills',items:['Leadership','Stakeholder Management','Mentoring']}],
  projects:[
    {name:'DesignOS',description:'Open-source design system toolkit used by 2,000+ teams globally. Built with React and TypeScript, featuring 200+ components.',technologies:['React','TypeScript','Storybook'],link:'designos.io',github:'github.com/alexmorgan/designos'},
    {name:'FlowKit',description:'UI component library for rapid prototyping. Featured on Product Hunt with 3,000+ upvotes.',technologies:['Figma','CSS','JavaScript'],link:'flowkit.design',github:''},
    {name:'AccessAI',description:'AI-powered accessibility checker that detects WCAG violations in design files automatically.',technologies:['Python','React','OpenAI API'],link:'',github:'github.com/alexmorgan/accessai'},
  ],
  certifications:[
    {name:'Google UX Design Professional Certificate',issuer:'Google / Coursera',date:'2022',issueDate:'Mar 2022',credentialId:'GGL-UX-2022-AM'},
    {name:'Nielsen Norman Group UX Certification',issuer:'Nielsen Norman Group',date:'2021',issueDate:'Sep 2021',credentialId:'NNG-2021-4521'},
  ],
  achievements:[
    {title:'Design Excellence Award',description:'Recognized for outstanding contribution to Stripe design system and payment flow redesign',date:'2023',issuer:'Stripe'},
    {title:'Fast Company Innovation by Design',description:'Selected as one of 50 most innovative designers in tech',date:'2022',issuer:'Fast Company'},
  ],
  languages:[{language:'English',proficiency:'Native'},{language:'Spanish',proficiency:'Fluent'},{language:'French',proficiency:'Intermediate'},{language:'Japanese',proficiency:'Basic'}],
};

const TMPL_STYLE = { ...defaultStyleConfig, primaryColor:'#6366f1' };
const NORMALIZED_SAMPLE = normalizeResume(SAMPLE);
const A4_W = 794, A4_H = 1123;

/* ── Error boundary for thumbnails ── */
class ThumbBoundary extends React.Component {
  constructor(props) { super(props); this.state = { err: false }; }
  static getDerivedStateFromError() { return { err: true }; }
  render() {
    if (this.state.err) return (
      <div style={{ width:'100%',height:'100%',background:`linear-gradient(135deg,${this.props.color}14,${this.props.color}06)`,display:'flex',alignItems:'center',justifyContent:'center' }}>
        <div style={{ width:48,height:64,background:'#fff',borderRadius:4,overflow:'hidden',boxShadow:'0 2px 8px rgba(0,0,0,0.15)' }}>
          <div style={{ height:16,background:this.props.color }} />
          <div style={{ padding:4 }}>
            <div style={{ height:3,background:`${this.props.color}50`,borderRadius:2,marginBottom:2,width:'70%' }} />
            <div style={{ height:2,background:'#eee',borderRadius:2,marginBottom:2 }} />
            <div style={{ height:2,background:'#eee',borderRadius:2,width:'80%' }} />
          </div>
        </div>
      </div>
    );
    return this.props.children;
  }
}

/* ── Card thumbnail: measures its container, scales template to fit ── */
function CardThumbnail({ resume, templateId, color }) {
  const wrapRef = useRef(null);
  const [w, setW] = useState(0);

  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  const Component = templateMap[templateId];
  const scale = w ? w / A4_W : 0;
  const scaledH = Math.round(A4_H * scale);

  return (
    <div ref={wrapRef} style={{ width:'100%', height: w ? `${scaledH}px` : 0, overflow:'hidden', background:'#f5f5f5' }}>
      <ThumbBoundary color={color}>
        {w > 0 && Component && (() => {
          const hasData = resume?.personalInfo?.firstName || resume?.experience?.length || resume?.education?.length;
          const normalized = hasData ? normalizeResume(resume) : NORMALIZED_SAMPLE;
          return (
            <div style={{ width:`${A4_W}px`, height:`${A4_H}px`, transform:`scale(${scale})`, transformOrigin:'top left', pointerEvents:'none' }}>
              <Component data={normalized} style={{ ...TMPL_STYLE, primaryColor: color }} />
            </div>
          );
        })()}
      </ThumbBoundary>
    </div>
  );
}

const SORT_OPTIONS = ['Last Updated', 'Oldest', 'A–Z'];

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { resumes, loading } = useSelector(s => s.resume);
  const { user } = useSelector(s => s.auth);
  const [sort, setSort] = useState('Last Updated');
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => { dispatch(fetchResumes()); }, [dispatch]);

  const sorted = [...resumes].sort((a, b) => {
    if (sort === 'A–Z') return a.title.localeCompare(b.title);
    if (sort === 'Oldest') return new Date(a.createdAt) - new Date(b.createdAt);
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  });

  const handleCreate = async () => {
    const result = await dispatch(createResume({ title: 'Untitled Resume' }));
    if (result.payload?._id) navigate(`/builder/${result.payload._id}`);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this resume?')) return;
    await dispatch(deleteResume(id));
    toast.success('Resume deleted');
    setActiveMenu(null);
  };

  const handleDownload = (id) => {
    toast('Opening Builder to export PDF...', { icon: '🖨️' });
    navigate(`/builder/${id}`);
    setActiveMenu(null);
  };

  const handleShare = async (id) => {
    try {
      const res = await api.patch(`/resumes/${id}/toggle-public`);
      if (res.data.isPublic) {
        await navigator.clipboard.writeText(`${window.location.origin}/r/${res.data.publicId}`);
        toast.success('Public link copied!');
      } else { toast.success('Resume set to private'); }
    } catch { toast.error('Failed to toggle sharing'); }
    setActiveMenu(null);
  };

  const getTmpl = (id) => templateMeta.find(t => t.id === id) || templateMeta[0];

  return (
    <div className="min-h-screen" style={{ background: 'var(--token-bg-base)' }}>

      {/* Header - Ultra Premium Deep Navy Glass */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)', color: '#fff' }}>
        <div className="absolute inset-0 z-0 bg-center bg-cover bg-no-repeat opacity-[0.08]" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop")' }} />
        <div className="page-container py-12 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[3px] mb-2 text-indigo-200">Dashboard</p>
              <h1 className="text-[34px] font-bold tracking-tight text-white mb-1.5" style={{ lineHeight: 1.15 }}>My Resumes</h1>
              <p className="text-[14px] text-indigo-100/90 font-medium">
                {resumes.length > 0
                  ? `${resumes.length} resume${resumes.length > 1 ? 's' : ''} · Welcome back, ${user?.name?.split(' ')[0]}`
                  : `Welcome, ${user?.name?.split(' ')[0]}`}
              </p>
            </div>
            <button onClick={handleCreate} className="flex items-center gap-2 justify-center px-4 py-2.5 bg-white text-indigo-900 rounded-lg font-bold text-[13px] hover:bg-gray-50 transition-all duration-200 shadow-[0_4px_14px_0_rgba(255,255,255,0.25)] hover:scale-105">
              <FiPlus size={16} /> New Resume
            </button>
          </div>

          {resumes.length > 0 && (
            <div className="flex items-center gap-8 mt-10 pt-6 border-t border-indigo-400/20">
              {[
                { label: 'Total', value: resumes.length },
                { label: 'Public', value: resumes.filter(r => r.isPublic).length },
                { label: 'Avg ATS', value: resumes.filter(r => r.atsScore > 0).length > 0
                  ? Math.round(resumes.filter(r => r.atsScore > 0).reduce((a, r) => a + r.atsScore, 0) / resumes.filter(r => r.atsScore > 0).length) + '%' : '—' },
              ].map((s, i) => (
                <div key={i} className="flex items-baseline gap-2.5">
                  <span className="text-[26px] font-black tabular-nums text-white tracking-tight">{s.value}</span>
                  <span className="text-[12px] font-medium text-indigo-200">{s.label}</span>
                  {i < 2 && <div className="w-px h-6 ml-4 bg-indigo-400/20 hidden sm:block" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="page-container py-6">

        {resumes.length > 0 && (
          <div className="flex items-center justify-between mb-5">
            <p className="text-[11px]" style={{ color: 'var(--token-text-tertiary)' }}>{sorted.length} resume{sorted.length !== 1 ? 's' : ''}</p>
            <div className="flex items-center gap-0.5 p-1 rounded-lg" style={{ background: 'var(--token-bg-subtle)', border: '1px solid var(--token-border)' }}>
              {SORT_OPTIONS.map(o => (
                <button key={o} onClick={() => setSort(o)}
                  className="px-3 py-1.5 rounded-md text-[11px] font-medium transition-all"
                  style={{ background: sort === o ? 'var(--token-surface-raised)' : 'transparent', color: sort === o ? 'var(--token-text-primary)' : 'var(--token-text-tertiary)', boxShadow: sort === o ? 'var(--shadow-sm)' : 'none' }}>
                  {o}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="card overflow-hidden" style={{ borderRadius: 'var(--radius-xl)' }}>
                <div className="skeleton w-full" style={{ aspectRatio: '794/1123' }} />
                <div className="p-3.5 space-y-2">
                  <div className="skeleton h-3.5 w-3/4" />
                  <div className="skeleton h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && resumes.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
              style={{ background: 'var(--token-accent-subtle)', border: '1px solid var(--token-accent-border)' }}>
              <FiFileText size={24} style={{ color: 'var(--color-accent-400)' }} />
            </div>
            <h3 className="text-[17px] font-semibold mb-2" style={{ color: 'var(--token-text-primary)' }}>No resumes yet</h3>
            <p className="text-[13px] mb-7 max-w-xs" style={{ color: 'var(--token-text-secondary)' }}>
              Create your first resume and start building your professional story.
            </p>
            <button onClick={handleCreate} className="btn-primary flex items-center gap-2">
              <FiPlus size={14} /> Create Your First Resume
            </button>
          </motion.div>
        )}

        {!loading && sorted.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

            {/* New card - Refined Professional */}
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={handleCreate}
              className="group flex flex-col items-center justify-center gap-4 rounded-2xl p-8 min-h-[220px] transition-all duration-300"
              style={{ background: '#f8fafc', border: '2px dashed #cbd5e1' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#4338ca'; e.currentTarget.style.background = '#eef2ff'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.background = '#f8fafc'; }}>
              <div className="w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg"
                style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)', boxShadow: '0 8px 16px rgba(67,56,202,0.25)' }}>
                <FiPlus size={18} className="text-white" />
              </div>
              <div className="text-center">
                <p className="font-bold text-[14px] text-gray-800 tracking-tight">Create Blank Resume</p>
                <p className="text-[12px] mt-1 text-gray-500">Start from a professional template</p>
              </div>
            </motion.button>

            {sorted.map((resume, i) => {
              const tmpl = getTmpl(resume.template);
              return (
                <motion.div key={resume._id}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                  className="card group relative flex flex-col cursor-pointer overflow-hidden"
                  style={{ borderRadius: 'var(--radius-xl)', transition: 'box-shadow 200ms, transform 200ms, border-color 200ms' }}
                  onClick={() => navigate(`/builder/${resume._id}`)}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--token-border-strong)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = ''; e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>

                  {/* Real template thumbnail — fills full card width, A4 ratio */}
                  <div className="relative overflow-hidden" style={{ borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0' }}>
                    <CardThumbnail resume={resume} templateId={resume.template || 'modernPro'} color={tmpl.color} />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
                      style={{ background: 'rgba(0,0,0,0.28)' }}>
                      <span className="text-[11px] font-semibold text-white px-3 py-1.5 rounded-lg"
                        style={{ background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.15)' }}>
                        Open Editor
                      </span>
                    </div>

                    {/* Status badge */}
                    <div className="absolute top-2.5 left-2.5">
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium"
                        style={resume.isPublic
                          ? { background: 'rgba(16,185,129,0.85)', color: '#fff', backdropFilter: 'blur(4px)' }
                          : { background: 'rgba(0,0,0,0.45)', color: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(4px)' }}>
                        {resume.isPublic ? <><FiGlobe size={9} /> Public</> : <><FiLock size={9} /> Private</>}
                      </span>
                    </div>

                    {/* 3-dot menu */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => { e.stopPropagation(); setActiveMenu(activeMenu === resume._id ? null : resume._id); }}
                        className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                        style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.15)' }}>
                        <FiMoreVertical size={12} style={{ color: '#fff' }} />
                      </button>
                      <AnimatePresence>
                        {activeMenu === resume._id && (
                          <>
                            <div className="fixed inset-0 z-30" onClick={(e) => { e.stopPropagation(); setActiveMenu(null); }} />
                            <motion.div initial={{ opacity: 0, scale: 0.95, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.12 }}
                              className="absolute right-0 top-full mt-1 w-44 z-40 rounded-xl overflow-hidden"
                              style={{ background: 'var(--token-surface-overlay)', border: '1px solid var(--token-border-strong)', boxShadow: 'var(--shadow-xl)' }}
                              onClick={e => e.stopPropagation()}>
                              <div className="p-1">
                                {[
                                  { icon: FiEdit2, label: 'Edit', action: () => navigate(`/builder/${resume._id}`) },
                                  { icon: FiDownload, label: 'Download PDF', action: () => handleDownload(resume._id, resume.title) },
                                  { icon: FiShare2, label: resume.isPublic ? 'Copy Link' : 'Share', action: () => handleShare(resume._id) },
                                ].map(({ icon: Icon, label, action }) => (
                                  <button key={label} onClick={action}
                                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] transition-colors"
                                    style={{ color: 'var(--token-text-secondary)' }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--token-bg-subtle)'; e.currentTarget.style.color = 'var(--token-text-primary)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--token-text-secondary)'; }}>
                                    <Icon size={12} /> {label}
                                  </button>
                                ))}
                              </div>
                              <div className="p-1" style={{ borderTop: '1px solid var(--token-border)' }}>
                                <button onClick={() => handleDelete(resume._id)}
                                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] transition-colors"
                                  style={{ color: '#f87171' }}
                                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                  <FiTrash2 size={12} /> Delete
                                </button>
                              </div>
                            </motion.div>
                          </>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="p-3.5 flex-1 flex flex-col" style={{ borderTop: '1px solid var(--token-border)' }}>
                    <h3 className="font-semibold text-[13px] truncate" style={{ color: 'var(--token-text-primary)', letterSpacing: '-0.01em' }}>{resume.title}</h3>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="badge-accent">{tmpl.name}</span>
                      <div className="flex items-center gap-1 text-[11px]" style={{ color: 'var(--token-text-tertiary)' }}>
                        <FiClock size={10} />
                        <span>{new Date(resume.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                      </div>
                    </div>

                    {resume.atsScore > 0 && (
                      <div className="mt-3 pt-3" style={{ borderTop: '1px solid var(--token-border)' }}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.06em]" style={{ color: 'var(--token-text-tertiary)' }}>ATS Score</span>
                          <span className="text-[11px] font-bold tabular-nums"
                            style={{ color: resume.atsScore >= 70 ? '#10b981' : resume.atsScore >= 40 ? '#f59e0b' : '#ef4444' }}>
                            {resume.atsScore}%
                          </span>
                        </div>
                        <div className="h-1 rounded-full overflow-hidden" style={{ background: 'var(--token-border)' }}>
                          <div className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${resume.atsScore}%`, background: resume.atsScore >= 70 ? '#10b981' : resume.atsScore >= 40 ? '#f59e0b' : '#ef4444' }} />
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
