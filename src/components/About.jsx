import React from 'react';

export default function About() {
  const technicalCategories = [
    {
      category: "Frontend",
      badge: "UI / Client-Side",
      badgeStyle: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
      cardBorder: "border-cyan-500/20 hover:border-cyan-400/50",
      chipHover: "hover:border-cyan-400/50 hover:text-cyan-200",
      description: "Responsive interfaces, component architecture, and performant state orchestration.",
      icon: (
        <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      skills: ['React 19', 'JavaScript (ESNext)', 'Tailwind CSS', 'Redux Toolkit', 'Context API', 'Responsive Layouts', 'HTML5 / CSS3', 'UI/UX Craft']
    },
    {
      category: "Backend",
      badge: "APIs / Core Logic",
      badgeStyle: "bg-orange-500/10 text-orange-300 border-orange-500/30",
      cardBorder: "border-orange-500/20 hover:border-orange-400/50",
      chipHover: "hover:border-orange-400/50 hover:text-orange-200",
      description: "Robust MVC services, middleware pipelines, and secure authentication boundaries.",
      icon: (
        <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
      skills: ['Node.js', 'Express.js', 'RESTful APIs', 'MVC Architecture', 'JWT Authentication', 'RBAC Security', 'Middleware Design']
    },
    {
      category: "Database",
      badge: "Persistence / Storage",
      badgeStyle: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
      cardBorder: "border-emerald-500/20 hover:border-emerald-400/50",
      chipHover: "hover:border-emerald-400/50 hover:text-emerald-200",
      description: "Schema design, relational/document modeling, query indexing, and cloud media handling.",
      icon: (
        <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      skills: ['MongoDB', 'Mongoose ODM', 'MySQL', 'Schema Modeling', 'Query Indexing', 'Aggregation Pipelines', 'AWS S3 Storage']
    },
    {
      category: "Real-Time / Architecture",
      badge: "DevOps & Tooling",
      badgeStyle: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
      cardBorder: "border-indigo-500/20 hover:border-indigo-400/50",
      chipHover: "hover:border-indigo-400/50 hover:text-indigo-200",
      description: "Version control, automated API testing suites, and production cloud infrastructure.",
      icon: (
        <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      skills: ['Git & GitHub', 'Postman API Suite', 'Render', 'Netlify', 'Vite', 'VS Code', 'API Validation']
    }
  ];

  const engineeringPrinciples = [
    {
      step: "01",
      stepColor: "text-orange-400",
      title: "Security-First Protocol",
      desc: "Robust JWT tokens, role-based authorization (RBAC), and sanitization at input boundaries."
    },
    {
      step: "02",
      stepColor: "text-cyan-400",
      title: "Clean MVC Boundary",
      desc: "Strict separation between controllers, models, and routes for modular maintainability."
    },
    {
      step: "03",
      stepColor: "text-sky-400",
      title: "Predictable State",
      desc: "Unidirectional data flow, clean React hooks, and predictable store abstractions."
    },
    {
      step: "04",
      stepColor: "text-indigo-400",
      title: "Performance & Polish",
      desc: "Optimized bundle sizes, swift client rendering, and refined micro-interactions."
    }
  ];

  return (
    <section
      id="about"
      className="relative py-28 sm:py-36 px-6 sm:px-10 md:px-16 lg:px-24 bg-[#0B0F19] overflow-hidden"
    >
      {/* Dual-Tone Ambient Background Glows: Warm Amber + Electric Cyan */}
      <div className="absolute top-1/2 left-0 w-[550px] h-[550px] bg-orange-500/[0.06] rounded-full blur-[170px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-cyan-500/[0.06] rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400/90 font-semibold block mb-2">
              / 01. Engineering Rigor
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#F8FAFC]">
              Architectural discipline, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-amber-400 bg-clip-text text-transparent">where systems meet craft.</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-[#94A3B8] max-w-sm leading-relaxed">
            Bridging technical precision across backend systems with elevated frontend polish.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Primary Narrative Bento Card */}
          <div className="lg:col-span-7 rounded-2xl p-7 sm:p-9 bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-white/[0.08] hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                <span>Full-Stack MERN Architecture</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#F8FAFC] leading-snug">
                Building reliable, scalable software with secure backends and refined user experiences.
              </h3>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed font-normal">
                I approach software development with engineering discipline. My focus centers on constructing resilient <strong className="text-[#F8FAFC] font-medium">MVC architectures</strong>, protected REST APIs with <strong className="text-cyan-300 font-medium">JWT authorization</strong>, and database schemas optimized for performance under load.
              </p>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed font-normal">
                Every application is engineered end-to-end: from schema design and indexing in MongoDB and MySQL, up through modular React components with accessible, fluid micro-interactions.
              </p>
            </div>

            {/* Core Pillars Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 mt-8 border-t border-white/[0.08]">
              {engineeringPrinciples.map((pillar) => (
                <div key={pillar.step} className="space-y-1">
                  <span className={`text-[11px] font-mono ${pillar.stepColor} font-semibold`}>{pillar.step}.</span>
                  <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#F8FAFC]">{pillar.title}</h4>
                  <p className="text-[11px] text-[#94A3B8] leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Column: Certification & Production Workflow */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Certification Highlight Card */}
            <div className="rounded-2xl p-7 bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-orange-500/30 hover:border-orange-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-orange-500/15 via-amber-500/5 to-transparent rounded-bl-full pointer-events-none"></div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-orange-400 font-semibold">
                    Accredited Credential
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <h4 className="text-xl font-display font-bold text-[#F8FAFC] mb-2">
                  IIT-M Pravartak & GUVI Certified
                </h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Rigorous full-stack training in production MERN engineering, cloud deployment, and AI-accelerated workflows verified by IIT Madras Pravartak & GUVI.
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-white/[0.08] flex items-center justify-between">
                <span className="text-[11px] font-mono text-cyan-400/80">Verification ID: 26081V70</span>
                <a
                  href="#certifications"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-orange-400 hover:text-orange-300 font-semibold transition-colors"
                >
                  <span>View Certificate</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            {/* Production Methodology Bento Card */}
            <div className="rounded-2xl p-7 bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-white/[0.08] hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 flex-1 flex flex-col justify-between shadow-lg">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-400/90 font-semibold block mb-4">
                  Production Workflow
                </span>
                <ul className="space-y-3 text-xs font-mono text-slate-300">
                  <li className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                    <span className="text-[#94A3B8]">01. Schema & ER Modeling</span>
                    <span className="text-[10px] text-cyan-400 font-semibold">MongoDB / MySQL</span>
                  </li>
                  <li className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                    <span className="text-[#94A3B8]">02. MVC & JWT Route Protection</span>
                    <span className="text-[10px] text-orange-400 font-semibold">Express / Node</span>
                  </li>
                  <li className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                    <span className="text-[#94A3B8]">03. Component Tree & State</span>
                    <span className="text-[10px] text-sky-400 font-semibold">React 19 / Redux</span>
                  </li>
                  <li className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                    <span className="text-[#94A3B8]">04. Postman API Suite & Deploy</span>
                    <span className="text-[10px] text-indigo-400 font-semibold">Render / Netlify</span>
                  </li>
                </ul>
              </div>

              <p className="text-[11px] font-mono text-[#64748B] pt-4 border-t border-white/[0.08]">
                Continuous integration & verified deployment pipeline.
              </p>
            </div>

          </div>

        </div>

        {/* Technical Stack Bento Section */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400/90 font-semibold">
                Technical Stack & Tooling
              </span>
            </div>
            <span className="text-xs font-mono text-[#64748B]">20+ Production Technologies</span>
          </div>

          {/* 4 Categorized Bento Cards with Individual Color Accents */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {technicalCategories.map((cat) => (
              <div
                key={cat.category}
                className={`rounded-2xl p-6 bg-gradient-to-b from-[#141C2E] to-[#0F1626] border ${cat.cardBorder} hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg group h-full`}
              >
                <div>
                  {/* Category Header with Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                      {cat.icon}
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border font-medium ${cat.badgeStyle}`}>
                      {cat.badge}
                    </span>
                  </div>

                  <h4 className="text-base font-display font-bold text-[#F8FAFC] mb-1">
                    {cat.category}
                  </h4>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-5">
                    {cat.description}
                  </p>
                </div>

                {/* Clean Micro-Chips with Themed Hover Highlights */}
                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5 mt-auto">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-xs font-mono text-slate-300 ${cat.chipHover} transition-colors cursor-default`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Subtle Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider"></div>
    </section>
  );
}