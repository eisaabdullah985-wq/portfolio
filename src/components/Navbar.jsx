import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Work', id: 'work' },
  { name: 'Certifications', id: 'certifications' },
  { name: 'Connect', id: 'connect' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 pointer-events-none px-4 sm:px-8 pt-4 sm:pt-5 transition-all duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">

        {/* Brand Monogram */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#131B2E]/85 backdrop-blur-md border border-white/[0.08] hover:border-cyan-500/40 shadow-lg shadow-black/40 transition-all duration-300"
        >
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-[10px] font-bold font-mono tracking-tighter text-white shadow-xs">
            EA
          </div>
          <div className="hidden sm:flex items-center gap-2 pr-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-mono text-slate-300 tracking-wide">Eisa Abdullah</span>
          </div>
        </a>

        {/* Desktop Navigation Pill */}
        <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#131B2E]/85 backdrop-blur-md border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wide transition-all duration-200 relative ${
                  isActive
                    ? 'text-white bg-white/10 font-semibold shadow-xs'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-xs shadow-orange-500/50"></span>
                )}
                {item.name}
              </a>
            );
          })}
        </nav>

        {/* Right Action: Resume */}
        <div className="flex items-center gap-2">
          <a
            href="/Eisa-Abdullah-Fullstack-Developer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 py-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-mono font-medium tracking-wide shadow-sm shadow-orange-600/30 transition-all duration-200"
          >
            <span>Resume</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>

          {/* Mobile Menu Toggle Button (Min 40px touch target) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-[#131B2E]/90 backdrop-blur-md border border-white/[0.08] hover:border-cyan-500/30 text-slate-300 hover:text-white transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden pointer-events-auto mt-3 mx-auto max-w-sm rounded-2xl bg-[#131B2E]/95 backdrop-blur-xl border border-white/[0.08] p-3 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 min-h-[42px] rounded-xl text-xs font-mono tracking-wide transition-all ${
                    isActive
                      ? 'bg-orange-500/10 text-orange-400 font-semibold'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>}
                </a>
              );
            })}
            <div className="pt-2 mt-1 border-t border-white/[0.08]">
              <a
                href="/Eisa-Abdullah-Fullstack-Developer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full h-11 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-mono font-semibold tracking-wide shadow-md shadow-orange-600/30"
              >
                <span>View Resume</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
