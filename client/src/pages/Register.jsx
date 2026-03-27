import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff, FiCheck } from 'react-icons/fi';
import { register as registerUser, clearError } from '../store/slices/authSlice';
import toast from 'react-hot-toast';

const STEPS_INFO = [
  { num: '01', title: 'Create Account', desc: 'Set up your free profile' },
  { num: '02', title: 'Build Resume', desc: 'Fill in your details' },
  { num: '03', title: 'Export & Share', desc: 'Download PDF or share link' },
];

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector(s => s.auth);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [showPass, setShowPass] = useState(false);

  useEffect(() => { if (token) navigate('/'); }, [token, navigate]);
  useEffect(() => { if (error) { toast.error(error); dispatch(clearError()); } }, [error, dispatch]);

  const onSubmit = (data) => dispatch(registerUser({ name: data.name, email: data.email, password: data.password }));

  const pwd = watch('password', '');
  const strength = pwd.length === 0 ? 0 : pwd.length < 6 ? 1 : pwd.length < 10 ? 2 : 3;
  const strengthLabel = ['', 'Weak', 'Good', 'Strong'];
  const strengthColor = ['', '#ef4444', '#f59e0b', '#10b981'];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-x-hidden" style={{ background: 'var(--token-bg-base)' }}>

      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[48%] relative flex-col justify-between p-14 lg:p-16 overflow-hidden"
        style={{ background: 'linear-gradient(145deg, var(--token-accent), var(--color-accent-950))', color: '#fff' }}>
        <div className="absolute inset-0 z-0 bg-center bg-cover bg-no-repeat opacity-[0.08] mix-blend-overlay"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2070&auto=format&fit=crop")' }} />
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/30 via-transparent to-black/10 backdrop-blur-[2px]" />
        
        {/* Subtle decorative elements */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl opacity-20" />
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

        {/* Steps */}
        <div className="relative z-10 mt-8">
          <p className="text-[12px] font-bold uppercase tracking-[4px] mb-5 text-white/50">
            Professional Onboarding
          </p>
          <h1 className="text-[48px] font-extrabold leading-[1.05] tracking-tight mb-8 text-white" style={{ fontFamily: 'var(--font-display)' }}>
             Your elite career<br /><span className="italic font-medium opacity-80">starts here</span>
          </h1>
          <div className="space-y-3">
            {STEPS_INFO.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="flex items-center gap-5 px-5 py-4 rounded-xl shadow-sm backdrop-blur-md"
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}>
                <span className="text-[22px] font-bold shrink-0 tabular-nums text-white/90"
                  style={{ letterSpacing: '-0.02em', textShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>{s.num}</span>
                <div>
                  <div className="text-[14px] font-semibold text-white tracking-wide">{s.title}</div>
                  <div className="text-[12px] mt-0.5 text-white/80">{s.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-[13px] italic text-white/70 font-medium">
          Free forever. No credit card required.
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 min-h-screen lg:min-h-0 flex items-center justify-center p-6 sm:p-12 lg:p-16">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="w-full max-w-[420px] flex flex-col">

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
              style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)' }}>Create account</h2>
            <p className="text-[14px] font-medium" style={{ color: 'var(--token-text-secondary)' }}>
              Join professionals building better resumes.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="field-label">Full Name</label>
              <div className="relative">
                <FiUser size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--token-text-tertiary)' }} />
                <input {...register('name', { required: 'Name is required' })}
                  className="input pl-10" placeholder="John Doe" />
              </div>
              {errors.name && <p className="text-[11px] mt-1.5" style={{ color: '#f87171' }}>⚠ {errors.name.message}</p>}
            </div>

            <div>
              <label className="field-label">Email address</label>
              <div className="relative">
                <FiMail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--token-text-tertiary)' }} />
                <input {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })}
                  className="input pl-10" placeholder="you@example.com" type="email" />
              </div>
              {errors.email && <p className="text-[11px] mt-1.5" style={{ color: '#f87171' }}>⚠ {errors.email.message}</p>}
            </div>

            <div>
              <label className="field-label">Password</label>
              <div className="relative">
                <FiLock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--token-text-tertiary)' }} />
                <input {...register('password', { required: 'Password required', minLength: { value: 6, message: 'Min 6 characters' } })}
                  className="input pl-10 pr-10" placeholder="Min. 6 characters"
                  type={showPass ? 'text' : 'password'} />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--token-text-tertiary)' }}>
                  {showPass ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                </button>
              </div>
              {pwd.length > 0 && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex gap-1 flex-1">
                    {[1, 2, 3].map(n => (
                      <div key={n} className="h-1 flex-1 rounded-full transition-all duration-300"
                        style={{ background: strength >= n ? strengthColor[strength] : 'var(--token-border)' }} />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium" style={{ color: strengthColor[strength] }}>{strengthLabel[strength]}</span>
                </div>
              )}
              {errors.password && <p className="text-[11px] mt-1.5" style={{ color: '#f87171' }}>⚠ {errors.password.message}</p>}
            </div>

            <div>
              <label className="field-label">Confirm Password</label>
              <div className="relative">
                <FiLock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--token-text-tertiary)' }} />
                <input {...register('confirm', { required: 'Please confirm', validate: v => v === pwd || 'Passwords do not match' })}
                  className="input pl-10 pr-10" placeholder="Repeat password" type="password" />
                {watch('confirm') === pwd && watch('confirm')?.length > 0 && (
                  <FiCheck size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2" style={{ color: '#10b981' }} />
                )}
              </div>
              {errors.confirm && <p className="text-[11px] mt-1.5" style={{ color: '#f87171' }}>⚠ {errors.confirm.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full btn-lg mt-6 group">
              {loading
                ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account…</span>
                : <span className="flex items-center gap-2">Create Free Account <FiArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>}
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[var(--token-border)]"></div></div>
            <div className="relative flex justify-center text-[11px] uppercase tracking-widest"><span className="px-3 bg-[var(--token-bg-base)] text-[var(--token-text-tertiary)] font-bold">Already have an account?</span></div>
          </div>

          <p className="text-center text-[13px]" style={{ color: 'var(--token-text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold" style={{ color: 'var(--token-text-accent)' }}>
              Sign in →
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
