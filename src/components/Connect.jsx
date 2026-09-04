import React, { useState } from 'react';

export default function Connect() {
  const [copied, setCopied] = useState(false);
  const email = "eisaabdullah985@gmail.com";

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      handle: "in/eisa-abdullah-dev",
      url: "https://www.linkedin.com/in/eisa-abdullah-dev",
      accent: "hover:border-cyan-400/50",
      arrowColor: "group-hover:text-cyan-400",
      iconColor: "text-cyan-400",
      iconBg: "bg-cyan-500/10 border-cyan-500/30",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25c-.96 0-1.74.78-1.74 1.75a1.75 1.75 0 0 0 3.49 0c0-.97-.78-1.75-1.75-1.75Z" />
        </svg>
      )
    },
    {
      name: "GitHub",
      handle: "eisaabdullah985-wq",
      url: "https://github.com/eisaabdullah985-wq",
      accent: "hover:border-indigo-400/50",
      arrowColor: "group-hover:text-indigo-400",
      iconColor: "text-indigo-400",
      iconBg: "bg-indigo-500/10 border-indigo-500/30",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      )
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="connect"
      className="relative min-h-screen bg-[#0B0F19] text-white pt-28 sm:pt-36 pb-12 px-6 sm:px-10 md:px-16 lg:px-24 flex flex-col justify-between overflow-hidden"
    >
      {/* Dual-Tone Ambient Background Glows */}
      <div className="absolute bottom-1/3 left-1/4 -translate-x-1/2 w-[650px] h-[500px] bg-orange-500/[0.06] rounded-full blur-[170px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[450px] bg-cyan-500/[0.06] rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-between">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400/90 font-semibold block mb-2">
              / 04. Connectivity & Contact
            </span>
            <h2 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-[#F8FAFC] leading-tight">
              Let's build something <br />
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent font-extrabold">resilient together.</span>
            </h2>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-cyan-500/30 max-w-sm shadow-md">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-mono font-semibold text-cyan-300 uppercase tracking-wider">Immediate Availability</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed font-mono">
              Open to full-time engineering roles, technical architecture contracts, and high-impact development.
            </p>
          </div>
        </div>

        {/* Central Interactive Email Showcase */}
        <div className="my-10 p-8 sm:p-12 rounded-2xl bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-white/[0.08] hover:border-cyan-500/40 transition-all duration-300 relative overflow-hidden shadow-xl group">
          <div className="absolute -top-6 -right-6 p-8 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
            <svg className="w-48 h-48 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400 font-semibold">
              Direct Communication Channel
            </p>

            <div>
              <button
                onClick={handleCopy}
                className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[#F8FAFC] hover:text-cyan-300 tracking-tight transition-colors text-left break-all cursor-pointer font-sans"
              >
                eisaabdullah985<span className="text-orange-500">@</span>gmail.com
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={handleCopy}
                className="min-h-[44px] px-6 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-xs shadow-orange-600/30 flex items-center gap-2 transition-all duration-200 cursor-pointer"
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Email Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${email}`}
                className="min-h-[44px] px-6 rounded-xl bg-[#0B0F19] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-all duration-200"
              >
                <span>Launch Mail Client</span>
                <span>↗</span>
              </a>

              <span className="text-xs font-mono text-[#94A3B8] flex items-center gap-2 pl-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Typically responds within 24 hours</span>
              </span>
            </div>
          </div>
        </div>

        {/* Social & Professional Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-10">

          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className={`p-5 rounded-xl bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-white/[0.08] ${social.accent} hover:-translate-y-1 transition-all duration-300 flex items-center justify-between group shadow-lg min-h-[44px]`}
            >
              <div className="flex items-center gap-3.5">
                <div className={`p-2.5 rounded-lg ${social.iconBg} border ${social.iconColor}`}>
                  {social.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#F8FAFC] font-mono">{social.name}</p>
                  <p className="text-xs text-[#94A3B8] font-mono mt-0.5">{social.handle}</p>
                </div>
              </div>
              <span className={`text-[#64748B] ${social.arrowColor} group-hover:translate-x-1 group-hover:-translate-y-1 transition-all`}>
                ↗
              </span>
            </a>
          ))}

          {/* Resume Card */}
          <a
            href="/Eisa-Abdullah-Fullstack-Developer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-xl bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-orange-500/30 hover:border-orange-500/60 hover:-translate-y-1 transition-all duration-300 flex items-center justify-between group shadow-lg min-h-[44px]"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-[#F8FAFC] font-mono">Curriculum Vitae</p>
                <p className="text-xs text-orange-300 font-mono mt-0.5">Download Official PDF</p>
              </div>
            </div>
            <span className="text-orange-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">
              ↓
            </span>
          </a>

        </div>

        {/* Polished Bottom Footer */}
        <div className="pt-10 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-[#64748B]">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-[10px] font-bold text-white">
              EA
            </div>
            <span>© 2026 Eisa Abdullah — Full-Stack Engineer</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden sm:inline text-slate-400">React 19 • Tailwind CSS • Vite</span>
            <button
              onClick={scrollToTop}
              className="min-h-[40px] px-3 py-1 rounded-lg hover:bg-white/[0.04] inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <span>↑</span>
            </button>
          </div>
        </div>

      </div>

      {/* Floating Copy Toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        <div className="px-5 py-2.5 rounded-full bg-[#131B2E] border border-cyan-500/30 shadow-2xl flex items-center gap-3 text-white text-xs font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Copied <strong className="text-cyan-300 font-semibold">{email}</strong> to clipboard</span>
        </div>
      </div>
    </section>
  );
}