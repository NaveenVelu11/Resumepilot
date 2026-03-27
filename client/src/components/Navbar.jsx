import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { logout } from '../store/slices/authSlice';
import { FiLogOut, FiUser, FiChevronDown, FiFileText } from 'react-icons/fi';

export default function Navbar() {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const initials = user?.name?.split(' ').filter(Boolean).map(n => n[0].toUpperCase()).join('').slice(0, 2) || 'U';

  return (
    <nav className="sticky top-0 z-40"
      style={{
        height: 'var(--nav-height)',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        borderBottom: '1px solid var(--token-border)',
      }}>
      <div className="page-container h-full flex items-center justify-between gap-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_4px_15px_rgba(30,64,175,0.25)]"
             style={{ background: 'linear-gradient(145deg, var(--token-accent), var(--color-accent-900))', position: 'relative', overflow: 'hidden' }}>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300">
              <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-bold text-[18px] tracking-tight" style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)' }}>
             Resume<span style={{ color: 'var(--token-accent)', fontWeight: 800 }}>Pilot</span>
          </span>
        </Link>

        {/* Right */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button onClick={() => setMenuOpen(s => !s)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all border border-transparent"
              style={{
                background: menuOpen ? 'var(--token-bg-subtle)' : 'transparent',
              }}
              onMouseEnter={e => {
                 if(!menuOpen) {
                   e.currentTarget.style.background = 'var(--token-bg-subtle)';
                   e.currentTarget.style.borderColor = 'var(--token-border)';
                 }
              }}
              onMouseLeave={e => { 
                if (!menuOpen) {
                  e.currentTarget.style.background = 'transparent'; 
                  e.currentTarget.style.borderColor = 'transparent';
                }
              }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[12px] font-black shadow-lg"
                style={{ background: 'linear-gradient(135deg, var(--token-accent), var(--color-accent-600))' }}>
                {initials}
              </div>
              <span className="text-[14px] font-bold tracking-tight max-w-[120px] truncate hidden sm:block capitalize"
                style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)' }}>{user?.name}</span>
              <FiChevronDown size={14}
                className={`transition-transform duration-500 ${menuOpen ? 'rotate-180' : ''}`}
                style={{ color: 'var(--token-text-tertiary)' }} />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.15, ease: [0.16,1,0.3,1] }}
                    className="absolute right-0 top-full mt-2 w-52 z-50 rounded-xl overflow-hidden"
                    style={{
                      background: 'var(--token-surface-overlay)',
                      border: '1px solid var(--token-border-strong)',
                      boxShadow: 'var(--shadow-xl)',
                    }}>

                    <div className="px-5 py-5" style={{ borderBottom: '1px solid var(--token-border)', background: 'var(--token-bg-subtle)' }}>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-opacity-70 mb-2" style={{ color: 'var(--token-text-tertiary)' }}>Account Workspace</p>
                      <div className="font-bold text-[15px] truncate capitalize" style={{ color: 'var(--token-text-primary)', fontFamily: 'var(--font-display)' }}>{user?.name}</div>
                      <div className="text-[12px] truncate mt-0.5 opacity-60" style={{ color: 'var(--token-text-secondary)' }}>{user?.email}</div>
                    </div>

                    <div className="p-2 space-y-1">
                      <Link to="/" onClick={() => setMenuOpen(false)}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all group relative overflow-hidden"
                        style={{ color: 'var(--token-text-secondary)' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--token-bg-subtle)'; e.currentTarget.style.color = 'var(--token-text-primary)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--token-text-secondary)'; }}>
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--token-accent)] scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                        <FiFileText size={15} className="group-hover:text-[var(--token-accent)]" /> 
                        <span>My Resumes</span>
                      </Link>
                    </div>

                    <div className="p-2 pt-0" style={{ borderTop: '1px solid var(--token-border)' }}>
                      <button onClick={() => dispatch(logout())}
                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all group relative overflow-hidden mt-1"
                        style={{ color: '#ef4444' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.06)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                        <FiLogOut size={15} /> 
                        <span>Sign out</span>
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
}
