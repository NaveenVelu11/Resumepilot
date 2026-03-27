import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff } from 'react-icons/fi';
import { login, clearError } from '../store/slices/authSlice';
import toast from 'react-hot-toast';

const FEATURES = [
  'AI-powered content suggestions',
  '12 professional templates',
  'Real-time ATS score analysis',
  'One-click PDF export',
];

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector(s => s.auth);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [showPass, setShowPass] = useState(false);

  useEffect(() => { if (token) navigate('/'); }, [token, navigate]);
  useEffect(() => { if (error) { toast.error(error); dispatch(clearError()); } }, [error, dispatch]);

  const onSubmit = (data) => dispatch(login(data));

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-x-hidden" style={{ background: 'var(--token-bg-base)' }}>

      {/* Left panel - Professional Brand Panel */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[48%] relative flex-col justify-between p-14 lg:p-16 overflow-hidden"
        style={{ background: 'linear-gradient(145deg, var(--token-accent), var(--color-accent-950))', color: '#fff' }}>
        <div className="absolute inset-0 z-0 bg-center bg-cover bg-no-repeat opacity-[0.08] mix-blend-overlay"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2070&auto=format&fit=crop")' }} />
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/30 via-transparent to-black/10 backdrop-blur-[2px]" />
        
        {/* Subtle decorative elements */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-900/40 rounded-full blur-3xl opacity-30" />


        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-2xl bg-white text-[var(--token-accent)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="font-bold text-[22px] tracking-tight text-white" style={{ fontFamily: 'var(--font-display)' }}>
             Resume<span className="opacity-70 font-black">Pilot</span>
          </span>
        </div>

        {/* Hero */}
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
            <p className="text-[12px] font-bold uppercase tracking-[4px] mb-5 text-white/60">
              Future of Recruitment
            </p>
            <h1 className="text-[52px] font-extrabold leading-[1.05] tracking-tight mb-6 text-white" style={{ fontFamily: 'var(--font-display)' }}>
              Craft your<br />
              <span className="text-white/80 italic font-medium">professional destiny</span>
            </h1>
            <p className="text-[16px] leading-relaxed max-w-sm text-white/80 font-medium">
              Join 50,000+ professionals using AI to build resumes that land interviews at world-class companies.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
            className="mt-10 space-y-3">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full shrink-0 bg-white/50" />
                <span className="text-[14px] text-white/90 tracking-wide font-medium">{f}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <p className="relative z-10 text-[13px] italic text-white/70 font-medium">
          "Your resume is your first impression — make it unforgettable."
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 min-h-screen lg:min-h-0 flex items-center justify-center p-6 sm:p-12 lg:p-16">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="w-full max-w-[400px] flex flex-col">

          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-12 lg:hidden group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[var(--token-accent)] text-white shadow-lg shadow-blue-500/20">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="font-bold text-[22px] tracking-tight" style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)' }}>
              Resume<span style={{ color: 'var(--token-accent)', fontWeight: 800 }}>Pilot</span>
            </span>
          </div>

          <div className="mb-10">
            <h2 className="text-[32px] font-extrabold tracking-tight mb-2"
              style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)' }}>Welcome back</h2>
            <p className="text-[14px] font-medium" style={{ color: 'var(--token-text-secondary)' }}>
              Empower your career with professional precision.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="field-label">Email address</label>
              <div className="relative">
                <FiMail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--token-text-tertiary)' }} />
                <input {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })}
                  className="input pl-10" placeholder="you@example.com" type="email" autoComplete="email" />
              </div>
              {errors.email && <p className="text-[11px] mt-1.5" style={{ color: '#f87171' }}>⚠ {errors.email.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="field-label mb-0">Password</label>
                <button type="button" className="text-[11px] font-medium"
                  style={{ color: 'var(--token-text-accent)' }}>Forgot password?</button>
              </div>
              <div className="relative">
                <FiLock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--token-text-tertiary)' }} />
                <input {...register('password', { required: 'Password is required' })}
                  className="input pl-10 pr-10" placeholder="••••••••"
                  type={showPass ? 'text' : 'password'} autoComplete="current-password" />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--token-text-tertiary)' }}>
                  {showPass ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                </button>
              </div>
              {errors.password && <p className="text-[11px] mt-1.5" style={{ color: '#f87171' }}>⚠ {errors.password.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full btn-lg mt-4 group">
              {loading
                ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in…</span>
                : <span className="flex items-center gap-2">Sign In <FiArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>}
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[var(--token-border)]"></div></div>
            <div className="relative flex justify-center text-[11px] uppercase tracking-widest"><span className="px-3 bg-[var(--token-bg-base)] text-[var(--token-text-tertiary)] font-bold">New to ResumePilot?</span></div>
          </div>

          <p className="text-center text-[13px]" style={{ color: 'var(--token-text-secondary)' }}>
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold" style={{ color: 'var(--token-text-accent)' }}>
              Create one free →
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
