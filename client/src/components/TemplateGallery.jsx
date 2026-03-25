import React from 'react';
import { motion } from 'framer-motion';
import { templateMeta, templateMap } from '../templates';
import { normalizeResume } from '../utils/normalizeResume';
import { defaultStyleConfig } from '../utils/styleConfig';
import { FiCheck, FiX } from 'react-icons/fi';

/* ─── Rich sample data — fills the full A4 page ─────────── */
const SAMPLE = {
  personalInfo: {
    firstName:'Alex', lastName:'Morgan', fullName:'Alex Morgan',
    title:'Senior Product Designer',
    email:'alex.morgan@email.com', phone:'+1 (555) 234-5678',
    location:'San Francisco, CA', linkedin:'linkedin.com/in/alexmorgan',
    website:'alexmorgan.design',
    summary:'Award-winning product designer with 7+ years of experience creating intuitive, user-centered digital products for Fortune 500 companies and high-growth startups. Expert in design systems, user research, and cross-functional collaboration. Passionate about solving complex problems through elegant, accessible design solutions that drive measurable business outcomes.',
  },
  experience:[
    { company:'Stripe', title:'Senior Product Designer', position:'Senior Product Designer',
      location:'San Francisco, CA', startDate:'Jan 2021', endDate:'Present', current:true,
      description:'Led end-to-end design for core payment products',
      bullets:[
        'Led redesign of core payment flow, increasing conversion rate by 24% and reducing drop-off by 18%',
        'Built and maintained a design system used by 40+ engineers across 6 product teams',
        'Conducted 50+ user research sessions to inform product strategy and roadmap decisions',
        'Mentored 3 junior designers and established design review processes across the org',
      ]},
    { company:'Figma', title:'Product Designer', position:'Product Designer',
      location:'Remote', startDate:'Mar 2019', endDate:'Dec 2020', current:false,
      description:'Designed collaborative features for the core product',
      bullets:[
        'Designed real-time collaboration features now used by 4M+ designers worldwide',
        'Shipped 12 major feature releases including Auto Layout, Components, and Variants',
        'Reduced onboarding time by 35% through redesigned first-run experience',
        'Partnered with engineering to establish a component-driven development workflow',
      ]},
    { company:'Airbnb', title:'UX Designer', position:'UX Designer',
      location:'San Francisco, CA', startDate:'Jun 2017', endDate:'Feb 2019', current:false,
      description:'Designed host and guest experiences',
      bullets:[
        'Redesigned the host onboarding flow, increasing host sign-ups by 22%',
        'Created accessibility guidelines adopted across all Airbnb product surfaces',
        'Collaborated with data science team to build experimentation framework for design decisions',
      ]},
  ],
  education:[
    { school:'Carnegie Mellon University', degree:'M.Des.', field:'Interaction Design', startDate:'2015', endDate:'2017', gpa:'3.9' },
    { school:'UC San Diego', degree:'B.S.', field:'Cognitive Science', startDate:'2011', endDate:'2015', gpa:'3.7' },
  ],
  skills:[
    { category:'Design', items:['Figma','Sketch','Adobe XD','Prototyping','Design Systems','User Research','Wireframing','Usability Testing'] },
    { category:'Technical', items:['HTML/CSS','React','TypeScript','Storybook','Framer','Zeplin'] },
    { category:'Soft Skills', items:['Leadership','Stakeholder Management','Cross-functional Collaboration','Mentoring'] },
  ],
  projects:[
    { name:'DesignOS', description:'Open-source design system toolkit used by 2,000+ teams globally. Built with React and TypeScript, featuring 200+ components and comprehensive documentation.', technologies:['React','TypeScript','Storybook','Figma'], link:'designos.io', github:'github.com/alexmorgan/designos' },
    { name:'FlowKit', description:'UI component library for rapid prototyping that reduces design-to-dev handoff time by 60%. Featured on Product Hunt with 3,000+ upvotes.', technologies:['Figma','CSS','JavaScript','Framer'], link:'flowkit.design', github:'' },
    { name:'AccessAI', description:'AI-powered accessibility checker that automatically detects and suggests fixes for WCAG violations in design files.', technologies:['Python','React','OpenAI API'], link:'', github:'github.com/alexmorgan/accessai' },
  ],
  certifications:[
    { name:'Google UX Design Professional Certificate', issuer:'Google / Coursera', date:'2022', issueDate:'Mar 2022', credentialId:'GGL-UX-2022-AM' },
    { name:'Nielsen Norman Group UX Certification', issuer:'Nielsen Norman Group', date:'2021', issueDate:'Sep 2021', credentialId:'NNG-2021-4521' },
    { name:'AWS Certified Cloud Practitioner', issuer:'Amazon Web Services', date:'2020', issueDate:'Jan 2020', credentialId:'AWS-CCP-2020' },
  ],
  achievements:[
    { title:'Design Excellence Award', description:'Recognized for outstanding contribution to Stripe\'s design system and payment flow redesign', date:'2023', issuer:'Stripe' },
    { title:'Fast Company Innovation by Design', description:'Selected as one of 50 most innovative designers in tech', date:'2022', issuer:'Fast Company' },
    { title:'ADC Young Guns Award', description:'International award recognizing the most talented creatives under 30', date:'2021', issuer:'Art Directors Club' },
  ],
  languages:[
    { language:'English', proficiency:'Native' },
    { language:'Spanish', proficiency:'Fluent' },
    { language:'French', proficiency:'Intermediate' },
    { language:'Japanese', proficiency:'Basic' },
  ],
};

const BASE_STYLE = {
  ...defaultStyleConfig,
  primaryColor: '#6366f1',
};

// Normalize sample data once — same pipeline as ResumePreview
const NORMALIZED = normalizeResume(SAMPLE);

// A4 at 96dpi
const A4_W = 794;
const A4_H = 1123;

// Card: 200px wide → height = 200 × (1123/794) ≈ 283px  (portrait A4)
const CARD_W = 200;
const CARD_H  = Math.round(CARD_W * A4_H / A4_W);  // 283px
const SCALE   = CARD_W / A4_W;                       // 0.2518

class ThumbBoundary extends React.Component {
  constructor(props) { super(props); this.state = { err:false }; }
  static getDerivedStateFromError() { return { err:true }; }
  render() {
    if (this.state.err) return (
      <div style={{ width:CARD_W, height:CARD_H, background:`linear-gradient(160deg,${this.props.color}20,${this.props.color}06)`,
        display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ width:44, height:60, background:'#fff', borderRadius:4, overflow:'hidden', boxShadow:'0 4px 12px rgba(0,0,0,0.2)' }}>
          <div style={{ height:14, background:this.props.color }} />
          <div style={{ padding:4 }}>
            <div style={{ height:3, background:`${this.props.color}60`, borderRadius:2, marginBottom:2, width:'70%' }} />
            <div style={{ height:2, background:'#ddd', borderRadius:2, marginBottom:2 }} />
            <div style={{ height:2, background:'#ddd', borderRadius:2, width:'80%' }} />
          </div>
        </div>
      </div>
    );
    return this.props.children;
  }
}

function ResumeThumb({ resume, templateId, color }) {
  const Component = templateMap[templateId];
  if (!Component) return null;
  const style = { ...BASE_STYLE, primaryColor: color };
  const hasData = resume && (resume.personalInfo?.firstName || resume.experience?.length || resume.education?.length);
  const normalized = hasData ? normalizeResume(resume) : NORMALIZED;
  return (
    <ThumbBoundary color={color}>
      <div style={{ width:CARD_W, height:CARD_H, overflow:'hidden', background:'#fff', flexShrink:0, display:'block' }}>
        <div style={{ width:A4_W, height:A4_H, transform:`scale(${SCALE})`, transformOrigin:'top left', pointerEvents:'none', display:'block' }}>
          <Component data={normalized} style={style} />
        </div>
      </div>
    </ThumbBoundary>
  );
}

const TAG = {
  Sidebar:    { bg:'rgba(99,102,241,0.15)',  fg:'#a5b4fc', bd:'rgba(99,102,241,0.3)' },
  ATS:        { bg:'rgba(16,185,129,0.12)',  fg:'#6ee7b7', bd:'rgba(16,185,129,0.25)' },
  'ATS Safe': { bg:'rgba(16,185,129,0.12)',  fg:'#6ee7b7', bd:'rgba(16,185,129,0.25)' },
  Grid:       { bg:'rgba(16,185,129,0.12)',  fg:'#6ee7b7', bd:'rgba(16,185,129,0.25)' },
  Timeline:   { bg:'rgba(245,158,11,0.12)',  fg:'#fcd34d', bd:'rgba(245,158,11,0.25)' },
  Cards:      { bg:'rgba(139,92,246,0.12)',  fg:'#c4b5fd', bd:'rgba(139,92,246,0.25)' },
  Dark:       { bg:'rgba(239,68,68,0.12)',   fg:'#fca5a5', bd:'rgba(239,68,68,0.25)' },
  Classic:    { bg:'rgba(30,64,175,0.15)',   fg:'#93c5fd', bd:'rgba(59,130,246,0.3)' },
  Developer:  { bg:'rgba(6,182,212,0.12)',   fg:'#67e8f9', bd:'rgba(6,182,212,0.25)' },
  Creative:   { bg:'rgba(249,115,22,0.12)',  fg:'#fdba74', bd:'rgba(249,115,22,0.25)' },
  Visual:     { bg:'rgba(124,58,237,0.12)',  fg:'#c4b5fd', bd:'rgba(124,58,237,0.25)' },
};

function TemplateCard({ t, isActive, resume, onSelect, onClose }) {
  const [hov, setHov] = React.useState(false);
  const tag = TAG[t.tag] || TAG.Sidebar;
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={() => { onSelect(t.id); onClose(); }}
      style={{
        width: CARD_W,
        display:'flex', flexDirection:'column',
        borderRadius:10, overflow:'hidden', cursor:'pointer',
        border: isActive ? `2px solid ${t.color}` : `1.5px solid ${hov ? t.color+'80' : 'rgba(255,255,255,0.1)'}`,
        boxShadow: isActive
          ? `0 0 0 3px ${t.color}35, 0 12px 32px rgba(0,0,0,0.55)`
          : hov ? `0 0 0 2px ${t.color}18, 0 8px 24px rgba(0,0,0,0.45)` : '0 2px 8px rgba(0,0,0,0.3)',
        transform: hov ? 'translateY(-5px)' : 'translateY(0)',
        transition:'transform 180ms ease, border 150ms, box-shadow 150ms',
        userSelect:'none',
      }}>

      {/* Full A4 resume preview */}
      <div style={{ position:'relative', lineHeight:0, flexShrink:0 }}>
        <ResumeThumb resume={resume} templateId={t.id} color={t.color} />

        {/* Hover overlay */}
        <div style={{
          position:'absolute', inset:0, pointerEvents:'none',
          background: hov ? 'rgba(0,0,0,0.28)' : 'transparent',
          display:'flex', alignItems:'center', justifyContent:'center',
          transition:'background 150ms',
        }}>
          <span style={{
            fontSize:10, fontWeight:600, color:'#fff',
            padding:'5px 11px', borderRadius:7,
            background:'rgba(0,0,0,0.65)', border:'1px solid rgba(255,255,255,0.2)',
            opacity: hov ? 1 : 0, transition:'opacity 150ms',
          }}>Use Template</span>
        </div>

        {isActive && (
          <div style={{
            position:'absolute', top:6, right:6, width:20, height:20, borderRadius:'50%',
            background:t.color, display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:`0 0 10px ${t.color}`,
          }}>
            <FiCheck size={11} color="#fff" />
          </div>
        )}
      </div>

      {/* Label */}
      <div style={{
        padding:'8px 10px', background:'var(--token-surface)',
        borderTop:'1px solid rgba(255,255,255,0.07)',
        display:'flex', alignItems:'center', justifyContent:'space-between', gap:4, flexShrink:0,
      }}>
        <span style={{ fontSize:11, fontWeight:600, color:'var(--token-text-primary)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
          {t.name}
        </span>
        <span style={{
          fontSize:9, fontWeight:500, padding:'2px 6px', borderRadius:999, whiteSpace:'nowrap', flexShrink:0,
          background:tag.bg, color:tag.fg, border:`1px solid ${tag.bd}`,
        }}>{t.tag}</span>
      </div>
    </div>
  );
}

export default function TemplateGallery({ resume, current, onSelect, onClose }) {
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 640;
  return (
    <div style={{
      position:'fixed', inset:0, zIndex:50,
      display:'flex', alignItems: isDesktop ? 'center' : 'flex-end', justifyContent:'center',
      padding: isDesktop ? 16 : 0,
      background:'rgba(0,0,0,0.85)', backdropFilter:'blur(12px)',
    }}>
      <motion.div
        initial={{ opacity:0, y:32, scale:0.97 }}
        animate={{ opacity:1, y:0, scale:1 }}
        exit={{ opacity:0, y:32, scale:0.97 }}
        transition={{ duration:0.22, ease:[0.16,1,0.3,1] }}
        style={{
          width:'100%', maxWidth:1040,
          display:'flex', flexDirection:'column', overflow:'hidden',
          background: '#0a0a0f',
          border:'1px solid rgba(255,255,255,0.08)',
          borderRadius: isDesktop ? 20 : '20px 20px 0 0',
          maxHeight: isDesktop ? '90vh' : '94vh',
          boxShadow:'0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(99,102,241,0.1)',
        }}>

        {/* Header - Midnight Navy */}
        <div style={{
          flexShrink:0, display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'18px 24px', background: 'linear-gradient(135deg, #1e1b4b, #312e81)',
          borderBottom:'1px solid rgba(99,102,241,0.2)',
        }}>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:'#ffffff', letterSpacing: '-0.01em' }}>Template Gallery</div>
            <div style={{ fontSize:12, color:'#a5b4fc', marginTop:2 }}>
              {templateMeta.length} professional templates — rendering your live data
            </div>
          </div>
          <button onClick={onClose} style={{
            width:32, height:32, borderRadius:8, border:'none', cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center',
            background:'rgba(255,255,255,0.1)', color:'#fff', backdropFilter:'blur(4px)',
          }}
            onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.2)'}
            onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}>
            <FiX size={14} />
          </button>
        </div>

        {/* Cards — flex-wrap, each card is exactly CARD_W wide */}
        <div className="thin-scroll" style={{
          overflowY:'auto', padding:'24px',
          display:'flex', flexWrap:'wrap', gap:18, justifyContent:'flex-start',
        }}>
          {templateMeta.map(t => (
            <TemplateCard key={t.id} t={t} resume={resume} isActive={current === t.id} onSelect={onSelect} onClose={onClose} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
