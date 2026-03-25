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
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  return (
    <nav className="sticky top-0 z-40"
      style={{
        height: 'var(--nav-height)',
        background: 'rgba(12,12,18,0.92)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        borderBottom: '1px solid var(--token-border)',
      }}>
      <div className="page-container h-full flex items-center justify-between gap-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(67,56,202,0.4)]"
            style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)', position: 'relative', overflow: 'hidden' }}>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300">
              <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-bold text-[16px] tracking-tight" style={{ color: 'var(--token-text-primary)' }}>
            Resume<span style={{ color: '#4338ca', fontWeight: 800 }}>Pilot</span>
          </span>
        </Link>

        {/* Right */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <button onClick={() => setMenuOpen(s => !s)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all"
              style={{
                border: '1px solid var(--token-border)',
                background: menuOpen ? 'var(--token-bg-subtle)' : 'transparent',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--token-bg-subtle)'}
              onMouseLeave={e => { if (!menuOpen) e.currentTarget.style.background = 'transparent'; }}>
              <div className="w-6 h-6 rounded-md flex items-center justify-center text-white text-[10px] font-bold"
                style={{ background: 'linear-gradient(135deg, var(--color-accent-600), var(--color-accent-400))' }}>
                {initials}
              </div>
              <span className="text-[13px] font-medium max-w-[110px] truncate hidden sm:block"
                style={{ color: 'var(--token-text-primary)' }}>{user?.name}</span>
              <FiChevronDown size={12}
                className={`transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`}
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

                    <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--token-border)', background: 'var(--token-bg-subtle)' }}>
                      <div className="font-semibold text-[13px] truncate" style={{ color: 'var(--token-text-primary)' }}>{user?.name}</div>
                      <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--token-text-tertiary)' }}>{user?.email}</div>
                    </div>

                    <div className="p-1.5">
                      <Link to="/" onClick={() => setMenuOpen(false)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] transition-colors"
                        style={{ color: 'var(--token-text-secondary)' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--token-bg-subtle)'; e.currentTarget.style.color = 'var(--token-text-primary)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--token-text-secondary)'; }}>
                        <FiFileText size={13} /> My Resumes
                      </Link>
                    </div>

                    <div className="p-1.5" style={{ borderTop: '1px solid var(--token-border)' }}>
                      <button onClick={() => dispatch(logout())}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] transition-colors"
                        style={{ color: '#f87171' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <FiLogOut size={13} /> Sign out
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
