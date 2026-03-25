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
  { num: '02', title: 'Build Resume',   desc: 'Fill in your details' },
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
    <div className="min-h-screen flex" style={{ background: 'var(--token-bg-base)' }}>

      {/* Left panel */}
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

        {/* Steps */}
        <div className="relative z-10 mt-8">
          <p className="text-[10px] font-semibold uppercase tracking-[4px] mb-4 text-indigo-200">
            Get started in 3 steps
          </p>
          <h1 className="text-[40px] font-bold leading-[1.1] tracking-tight mb-8 text-white">
            Your elite career<br /><span className="font-serif italic font-medium" style={{ color: '#a5b4fc' }}>starts here</span>
          </h1>
          <div className="space-y-3">
            {STEPS_INFO.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="flex items-center gap-5 px-5 py-4 rounded-xl shadow-lg backdrop-blur-md"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <span className="text-[22px] font-bold shrink-0 tabular-nums text-indigo-300"
                  style={{ letterSpacing: '-0.02em', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>{s.num}</span>
                <div>
                  <div className="text-[14px] font-semibold text-white tracking-wide">{s.title}</div>
                  <div className="text-[12px] mt-0.5 text-indigo-100/70">{s.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-[12px] italic text-indigo-300">
          Free forever. No credit card required.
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
              style={{ color: 'var(--token-text-primary)' }}>Create account</h2>
            <p className="text-[13px]" style={{ color: 'var(--token-text-secondary)' }}>
              Join thousands of professionals building better resumes.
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
                    {[1,2,3].map(n => (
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

            <button type="submit" disabled={loading} className="btn-primary w-full btn-lg mt-1">
              {loading
                ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account…</span>
                : <span className="flex items-center gap-2">Create Free Account <FiArrowRight size={15} /></span>}
            </button>
          </form>

          <div className="divider" />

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
