import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Leadership', path: '/leadership' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Certifications', path: '/certifications' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="print:hidden fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3.5 sm:pt-5 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div
          className={`flex items-center justify-between gap-2 px-3 sm:px-4 py-2 rounded-full border transition-all duration-300 ${
            scrolled
              ? 'bg-[#050608]/92 backdrop-blur-xl border-[#EAF6FC]/18 shadow-[0_14px_40px_rgba(0,0,0,0.5)]'
              : 'bg-[#0B1117]/70 backdrop-blur-xl border-[#EAF6FC]/12'
          }`}
        >
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0 pl-0.5">
            <div className="w-7 h-7 rounded-full bg-[#EAF6FC] text-[#050608] flex items-center justify-center font-display font-bold text-xs group-hover:bg-[#7BC8EB] group-hover:text-[#050608] transition-colors">
              IS
            </div>
            <span className="font-display font-bold text-sm text-[#EAF6FC] tracking-tight">
              Ishika Sinha
            </span>
            <span className="font-mono text-[10px] text-[#7C92A1] uppercase tracking-[0.2em] pl-2.5 border-l border-[#EAF6FC]/14 hidden xl:inline">
              Tech Observatory
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative px-3 py-1.5 rounded-full text-xs transition-all active:scale-[0.96] ${
                    isActive
                      ? 'text-[#050608] font-semibold'
                      : 'text-[#EAF6FC]/80 font-medium hover:text-[#FFFFFF] hover:bg-[#EAF6FC]/8'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-[#7BC8EB] -z-10"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              to="/resume"
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                location.pathname === '/resume'
                  ? 'bg-[#EAF6FC] text-[#050608] border-[#EAF6FC]'
                  : 'bg-[#0B1117] text-[#EAF6FC] border-[#EAF6FC]/22 hover:border-[#7BC8EB] hover:text-[#7BC8EB]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3 opacity-85" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-full text-[#EAF6FC] hover:bg-[#EAF6FC]/10 border border-transparent hover:border-[#EAF6FC]/18 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden mt-2.5 p-4 rounded-2xl bg-[#050608]/96 backdrop-blur-2xl border border-[#EAF6FC]/16 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            >
              <div className="px-3 pb-2 mb-2 text-[10px] font-mono text-[#7C92A1] uppercase tracking-[0.2em] border-b border-[#EAF6FC]/12">
                The Idea Observatory
              </div>
              <div className="grid grid-cols-1 gap-1">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive ? 'bg-[#7BC8EB] text-[#050608]' : 'text-[#EAF6FC] hover:bg-[#0B1117]'
                    }`
                  }
                >
                  Home
                </NavLink>
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        isActive ? 'bg-[#7BC8EB] text-[#050608]' : 'text-[#EAF6FC] hover:bg-[#0B1117]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/resume"
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive ? 'bg-[#EAF6FC] text-[#050608]' : 'text-[#7BC8EB] hover:bg-[#0B1117]'
                    }`
                  }
                >
                  Resume
                </NavLink>
              </div>
              <div className="pt-3 mt-3 border-t border-[#EAF6FC]/12 flex items-center justify-between px-3 text-[11px] text-[#7C92A1] font-mono">
                <span>Pune, India</span>
                <span className="text-[#EAF6FC] font-semibold">NIAT Ã— ADYPU</span>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
