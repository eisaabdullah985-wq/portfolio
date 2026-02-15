import React from 'react'

export default function About() {
  const skillGroups = [
    {
      title: "Frontend & Fundamentals",
      skills: ['Javascript', 'React.js', 'React Hooks', 'Tailwind CSS', 'Responsive Design', 'HTML/CSS'],
      variant: "light"
    },
    {
      title: "Backend & Systems",
      skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT/RBAC', 'MVC Architecture', 'MongoDB', 'MySQL', 'Schema Design'],
      variant: "dark"
    }
  ];

  return (
    <section id="about" className="min-h-screen bg-[#e2e8e4] flex items-center py-20 md:py-32 px-6 md:px-16 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-stretch">
        
        {/* LEFT SIDE: Narrative - Perfectly centered vertically with the right side */}
        <div className="order-1 flex flex-col justify-center space-y-12">
          <div className="space-y-6">
            <span className="text-orange-600 font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] block">
              / Identity
            </span>
            <h2 className="text-5xl md:text-6xl font-serif leading-[1.05] text-zinc-900 tracking-tight">
              Classy professional <br className="hidden md:block" /> 
              <span className="italic text-zinc-400">with a digital edge.</span>
            </h2>
            <p className="font-serif tracking-[1px] mt-8 text-base md:text-lg text-zinc-500 leading-relaxed font-light max-w-xl">
              I am a <span className='text-zinc-700 font-bold'>MERN Stack </span> 
              Developer dedicated to the art of refined engineering—where robust, secure backend 
              architecture meets the seamless elegance of modern user interfaces. With a meticulous 
              focus on <span className='text-zinc-700 font-bold'> MVC architecture</span> and 
              <span className='text-zinc-700 font-bold'> JWT-based security</span>, 
              I transform complex requirements into scalable, high-performance applications. 
              My approach blends technical rigour with a signature professional poise, 
              ensuring every line of code contributes to a sophisticated and resilient 
              digital experience.
            </p>
          </div>

          {/* Subtle Branding - Aligned with the bottom of the right section */}
          <div className="flex items-center gap-4 group cursor-default pt-6 border-t border-black/5 w-fit">
            <div className="w-8 h-[1px] bg-zinc-400 group-hover:w-12 transition-all duration-500"></div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">EA / 2026</p>
          </div>
        </div>

        {/* RIGHT SIDE: Skills - Using a border-left for a clean vertical spine */}
        <div className="order-2 space-y-12 lg:border-l border-black/10 lg:pl-16 flex flex-col justify-center">
          <div className="space-y-10">
            <h1 className="font-bold text-[10px] uppercase tracking-[0.3em] text-zinc-500">Technical Stack</h1>
            
            {skillGroups.map((group) => (
              <div key={group.title} className="space-y-5">
                <h4 className="font-bold text-[9px] uppercase tracking-[0.2em] text-zinc-600/70">{group.title}</h4>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className={`px-4 py-2 rounded-full text-[11px] font-medium transition-all duration-300 cursor-default border ${
                        group.variant === "dark" 
                        ? "bg-zinc-900 text-zinc-100 border-transparent hover:bg-orange-600 hover:-translate-y-0.5" 
                        : "bg-white text-zinc-600 border-zinc-200 hover:border-orange-300 hover:text-orange-600 hover:-translate-y-0.5 shadow-sm"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tools & Research - Balanced grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-black/5">
            <div className="space-y-2">
              <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-zinc-500">Tools & Platforms</h4>
              <p className="text-[12px] leading-relaxed text-zinc-600 font-medium opacity-90">
                Git, GitHub, Postman, Render, Netlify, VS Code, API Testing, .env
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] text-zinc-500">Methodology</h4>
              <p className="text-[12px] leading-relaxed text-zinc-600 font-medium opacity-90">
                Technical Writing, Data Analysis, Research, Validation, Problem Solving
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}