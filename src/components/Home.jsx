import React from 'react';
import dev from '../assets/dev.jpg';

export default function Home() {
  const coreTech = [
    'React 19',
    'Node.js',
    'Express.js',
    'MongoDB',
    'JavaScript (ESNext)',
    'Tailwind CSS',
    'RESTful APIs',
  ];

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-center pt-36 sm:pt-44 md:pt-48 pb-20 sm:pb-28 px-6 sm:px-10 md:px-16 lg:px-24 bg-[#0B0F19] bg-grid-pattern overflow-hidden"
    >
      {/* Dual-Tone Ambient Glows: Warm Electric Orange + Electric Cyan/Indigo */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-orange-500/[0.08] rounded-full blur-[160px] pointer-events-none -z-0"></div>
      <div className="absolute top-1/3 right-1/4 w-[550px] h-[450px] bg-cyan-500/[0.07] rounded-full blur-[150px] pointer-events-none -z-0"></div>
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-indigo-500/[0.05] rounded-full blur-[180px] pointer-events-none -z-0"></div>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Personal Narrative & Value */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Subtle Status Pill with Cyan Accent */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131B2E] border border-cyan-500/30 w-fit mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-mono tracking-wider text-slate-300">
              Available for Full-Time Roles & Engineering
            </span>
          </div>

          {/* Main Headline with Orange-to-Cyan Harmony */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400/90 font-semibold block">
              Eisa Abdullah — Full-Stack Engineer
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-[#F8FAFC] tracking-tight leading-[1.08]">
              Crafting resilient systems <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent font-extrabold">& refined interfaces.</span>
            </h1>
          </div>

          {/* Personal Bio Paragraph */}
          <p className="mt-6 text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl font-normal">
            Specializing in the <strong className="text-[#F8FAFC] font-semibold">MERN stack</strong>, clean MVC architecture, and secure API design. I build full-stack web applications that balance robust backend performance with thoughtful, accessible user interfaces.
          </p>

          {/* Core Tech Stack List with Cyan Hover Highlights */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-500 mr-2 uppercase tracking-wider">Stack:</span>
            {coreTech.map((tech) => (
              <span 
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#131B2E] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links (Touch-friendly minimum 44px height) */}
          <div className="flex flex-wrap items-center gap-4 mt-10">
            <a 
              href="#work" 
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-mono font-semibold uppercase tracking-wider shadow-sm shadow-orange-600/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Explore Projects</span>
              <span>↓</span>
            </a>

            <a 
              href="/Eisa-Abdullah-Fullstack-Developer.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#131B2E] hover:bg-[#1a253d] text-slate-200 hover:text-white border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono tracking-wider hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Download CV</span>
              <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </a>

            <a 
              href="#connect"
              className="inline-flex items-center h-11 px-4 text-slate-400 hover:text-cyan-400 text-xs font-mono tracking-wider transition-colors"
            >
              Get in Touch →
            </a>
          </div>

        </div>

        {/* Right Column: Authentic Workspace Portrait with Floating Tech Badges */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center py-6">
          <div className="relative w-full max-w-sm">
            
            {/* Outer Card with Portrait */}
            <div className="relative rounded-3xl p-3 bg-gradient-to-b from-[#151D30] to-[#0F1626] border border-white/[0.08] hover:border-cyan-500/40 shadow-2xl transition-all duration-300 group">
              
              {/* Image Container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-950">
                <img 
                  src={dev} 
                  alt="Eisa Abdullah Developer Workstation"
                  className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-700 ease-out"
                />
                
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-transparent pointer-events-none"></div>
              </div>

              {/* Quiet Caption */}
              <div className="p-4 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  <span className="text-slate-300">Engineering Environment</span>
                </span>
                <span className="text-cyan-400 font-semibold">MERN Architecture</span>
              </div>
            </div>

            {/* FLOATING BADGE 1: React Atom (Top-Left) */}
            <div className="absolute -left-4 sm:-left-6 top-[18%] z-20 animate-float-slow group/badge">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#131B2E]/95 backdrop-blur-md border border-cyan-500/30 hover:border-cyan-400 shadow-xl shadow-black/50 flex items-center justify-center hover:scale-110 transition-transform duration-200 cursor-pointer">
                <svg className="w-7 h-7 text-[#00D8FF]" viewBox="-11.5 -10.23174 23 20.46348" fill="none">
                  <circle cx="0" cy="0" r="2.05" fill="#00D8FF"/>
                  <g stroke="#00D8FF" strokeWidth="1" fill="none">
                    <ellipse rx="11" ry="4.2"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                    <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                  </g>
                </svg>
              </div>
            </div>

            {/* FLOATING BADGE 2: MongoDB Leaf (Top-Right) */}
            <div className="absolute -top-3 sm:-top-4 -right-3 sm:-right-5 z-20 animate-float-reverse group/badge">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#131B2E]/95 backdrop-blur-md border border-emerald-500/30 hover:border-emerald-400 shadow-xl shadow-black/50 flex items-center justify-center hover:scale-110 transition-transform duration-200 cursor-pointer">
                <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C12 2 6 7.5 6 13.5C6 17.5 9 21 12 22C15 21 18 17.5 18 13.5C18 7.5 12 2 12 2Z" fill="#10AA50"/>
                  <path d="M12 2C12 2 12 7.5 12 22C15 21 18 17.5 18 13.5C18 7.5 12 2 12 2Z" fill="#13C15D"/>
                  <path d="M12 7V19" stroke="#E2E8F0" strokeWidth="0.8" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            {/* FLOATING BADGE 3: Node.js 3D Hexagon (Bottom-Left) */}
            <div className="absolute -left-4 sm:-left-6 bottom-[22%] z-20 animate-float-delayed group/badge">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#131B2E]/95 backdrop-blur-md border border-emerald-500/30 hover:border-emerald-400 shadow-xl shadow-black/50 flex items-center justify-center hover:scale-110 transition-transform duration-200 cursor-pointer">
                <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="none">
                  <polygon points="12,3 21,8 12,13 3,8" fill="#68A063" />
                  <polygon points="3,8 12,13 12,21 3,16" fill="#417E38" />
                  <polygon points="12,13 21,8 21,16 12,21" fill="#4F9145" />
                </svg>
              </div>
            </div>

            {/* FLOATING BADGE 4: JavaScript Tile (Bottom-Right) */}
            <div className="absolute -right-3 sm:-right-5 bottom-[22%] z-20 animate-float-slow group/badge">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#131B2E]/95 backdrop-blur-md border border-amber-500/30 hover:border-amber-400 shadow-xl shadow-black/50 flex items-center justify-center hover:scale-110 transition-transform duration-200 cursor-pointer">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#F7DF1E] flex items-center justify-center font-black text-black text-xs font-sans tracking-tight shadow-inner">
                  JS
                </div>
              </div>
            </div>

            {/* FLOATING BADGE 5: Status Pill (Bottom Left/Center) */}
            <div className="absolute bottom-16 sm:bottom-18 left-4 sm:left-6 z-20 animate-float-reverse">
              <div className="px-4 py-2.5 rounded-2xl bg-[#E2E8F0]/95 backdrop-blur-md border border-white/60 shadow-2xl shadow-black/60 hover:scale-105 transition-transform duration-200 cursor-default">
                <span className="text-[10px] font-mono uppercase tracking-widest font-extrabold text-slate-800 block leading-tight">
                  STATUS
                </span>
                <span className="text-xs sm:text-sm font-semibold text-orange-600 italic font-serif leading-tight block mt-0.5">
                  Building Systems
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Subtle Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider"></div>
    </section>
  );
}
