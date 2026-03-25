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
    <div className="min-h-screen flex" style={{ background: 'var(--token-bg-base)' }}>

      {/* Left panel - Ultra Premium Classic Dark Navy */}
      <div className="hidden lg:flex lg:w-[48%] relative flex-col justify-between p-14 overflow-hidden"
        style={{ background: '#0a0a0f', borderRight: '1px solid var(--token-border)' }}>
        <div className="absolute inset-0 z-0 bg-center bg-cover bg-no-repeat opacity-[0.15]" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop")' }} />
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0a0a0f]/90 via-[#1e1b4b]/80 to-[#4338ca]/40 backdrop-blur-sm" />


        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-bold text-[16px] tracking-tight text-white">
            Resume<span style={{ color: '#818cf8', fontWeight: 800 }}>Pilot</span>
          </span>
        </div>

        {/* Hero */}
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
            <p className="text-[10px] font-semibold uppercase tracking-[4px] mb-4 text-indigo-200">
              Professional Resume Builder
            </p>
            <h1 className="text-[44px] font-bold leading-[1.1] tracking-tight mb-4 text-white">
              Elevate your<br />
              <span className="font-serif italic font-medium" style={{ color: '#a5b4fc' }}>career narrative</span>
            </h1>
            <p className="text-[14px] leading-relaxed max-w-sm text-indigo-100/80">
              Build stunning, ATS-optimized resumes that command attention and drive your career forward.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
            className="mt-10 space-y-3">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full shrink-0 bg-indigo-400" />
                <span className="text-[13px] text-indigo-100/90 tracking-wide">{f}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <p className="relative z-10 text-[12px] italic text-indigo-300">
          "Your resume is your first impression — make it unforgettable."
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-5 py-12 sm:px-8">
        <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}
          className="w-full max-w-[380px]">

          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-10 lg:hidden group">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-bold text-[15px] tracking-tight" style={{ color: 'var(--token-text-primary)' }}>
              Resume<span style={{ color: '#4338ca', fontWeight: 800 }}>Pilot</span>
            </span>
          </div>

          <div className="mb-8">
            <h2 className="text-[28px] font-bold tracking-tight mb-1.5"
              style={{ color: 'var(--token-text-primary)' }}>Welcome back</h2>
            <p className="text-[13px]" style={{ color: 'var(--token-text-secondary)' }}>
              Sign in to continue building your career story.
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

            <button type="submit" disabled={loading} className="btn-primary w-full btn-lg mt-1">
              {loading
                ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in…</span>
                : <span className="flex items-center gap-2">Sign In <FiArrowRight size={15} /></span>}
            </button>
          </form>

          <div className="divider" />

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
