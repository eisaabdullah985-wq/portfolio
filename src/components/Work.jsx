import React, { useState } from 'react';

// 1. IMPORT YOUR ASSETS
import skillupImg from '../assets/skillup.png'; 
import kanbanImg from '../assets/kanban.png';
import invoiceImg from '../assets/invoice.png';
import spenderImg from '../assets/spender.png';
import cloudboxImg from '../assets/cloudbox.png';

export default function Work() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    { 
      title: "SkillUp (LMS)", 
      type: "Full Stack", 
      size: "md:col-span-2", 
      color: "bg-zinc-800",
      description: "A robust Learning Management System designed for seamless knowledge transfer. Features include course progress tracking, interactive quizzes, and a comprehensive instructor dashboard built with the MERN stack.",
      thumbnail: skillupImg, // Use the imported variable
      liveLink: "https://lms-skillup.netlify.app",
      githubLink: "https://github.com/eisaabdullah985-wq/skill-up-fe",
      stack: ["Node.js", "Express", "React", "MongoDB", "Redux"]
    },
    { 
      title: "Kanban Board", 
      type: "React Frontend", 
      size: "md:col-span-1", 
      color: "bg-zinc-900",
      description: "A high-performance productivity tool featuring drag-and-drop task management. Focused on fluid animations using Framer Motion and a clean, minimalist UI.",
      thumbnail: kanbanImg,
      liveLink: "https://simple-kanban-board-jsx.netlify.app",
      githubLink: "https://github.com/eisaabdullah985-wq/Kanban-Board",
      stack: ["React", "Framer Motion", "Tailwind CSS", "dnd-kit"]
    },
    { 
      title: "Invoice Builder", 
      type: "React Frontend", 
      size: "md:col-span-1", 
      color: "bg-[#252525]",
      description: "A professional utility for freelancers to generate, manage, and export PDF invoices. Includes real-time preview and local storage persistence.",
      thumbnail: invoiceImg,
      liveLink: "https://simple-invoice-builder.netlify.app",
      githubLink: "https://github.com/eisaabdullah985-wq/Invoice-Builder",
      stack: ["React", "jspdf", "Tailwind", "Context API"]
    },
    { 
      title: "Spender (Money Manager)", 
      type: "Full Stack", 
      size: "md:col-span-2", 
      color: "bg-zinc-800",
      description: "Personal finance tracker that visualizes spending habits. Features JWT authentication and dynamic data charts for monthly analysis.",
      thumbnail: spenderImg,
      liveLink: "https://spender-manager.netlify.app",
      githubLink: "https://github.com/eisaabdullah985-wq/money-manager-frontend",
      stack: ["Node.js", "Express", "Chart.js", "MongoDB", "JWT"]
    },
    { 
      title: "CloudBox (Drive Clone)", 
      type: "In Progress", 
      size: "md:col-span-3", 
      color: "border-2 border-dashed border-zinc-700",
      description: "A cloud storage replica focused on secure file uploads and folder nesting. Currently integrating AWS S3 for storage.",
      thumbnail: cloudboxImg,
      liveLink: "#",
      githubLink: "https://github.com/eisa/cloudbox",
      stack: ["Next.js", "AWS S3", "Clerk", "Prisma", "PostgreSQL"]
    },
  ];

  return (
    <section id="work" className="min-h-screen bg-[#141414] text-white py-20 md:py-32 px-4 md:px-16 rounded-t-[2rem] md:rounded-t-[3rem] -mt-10 md:-mt-12 shadow-2xl relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-4">
          <div>
            <span className="text-orange-500 font-mono text-[10px] md:text-xs uppercase tracking-[0.3em]">/ Archive</span>
            <h2 className="text-4xl md:text-6xl font-serif mt-2 tracking-tight">Selected Works</h2>
          </div>
          <p className="text-zinc-500 max-w-xs text-left md:text-right text-xs md:text-sm italic leading-relaxed">
            A curated collection of full-stack architecture and frontend polish.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <div 
              key={index} 
              onClick={() => project.type !== "In Progress" && setSelectedProject(project)}
              className={`
                ${project.size} 
                ${project.color} 
                ${project.type !== "In Progress" ? "cursor-pointer" : "cursor-default"}
                group relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem] 
                min-h-[300px] md:min-h-[450px] 
                transition-all duration-500 hover:scale-[0.98] 
                flex flex-col justify-end p-6 md:p-10
                border border-white/10 hover:border-orange-500/50
                shadow-[0_4px_20px_rgba(0,0,0,0.3)]
              `}
            >
              {/* CARD BACKGROUND IMAGE */}
              {project.thumbnail && (
                <div className="absolute inset-0 z-0">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent"></div>
                </div>
              )}

              {project.type === "In Progress" ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-10 relative z-10">
                  <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-[10px] font-bold uppercase tracking-widest mb-4 animate-pulse">
                    Building...
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif text-zinc-500 italic">{project.title}</h3>
                </div>
              ) : (
                <>
                  <div className="absolute top-6 right-6 md:top-8 md:right-8 w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-2 group-hover:translate-y-0 bg-white/5 backdrop-blur-sm z-20">
                    <span className="text-[10px] uppercase font-bold tracking-tighter">View</span>
                  </div>
                  
                  <div className="z-10">
                    <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
                      {project.type}
                    </span>
                    <h3 className="text-2xl md:text-4xl font-serif mt-2 italic group-hover:text-orange-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MODAL COMPONENT */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          {/* Backdrop with heavier blur */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-2xl transition-opacity duration-500"
            onClick={() => setSelectedProject(null)}
          ></div>
          
          {/* Modal Container */}
          <div className="relative w-full max-w-4xl bg-[#121212] border border-white/5 rounded-[2.5rem] md:rounded-[4rem] shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in duration-500 max-h-[85vh] overflow-y-auto scrollbar-hide">
            
            {/* 1. Sticky/Floating Close Button - Better UX */}
            <button 
              onClick={() => setSelectedProject(null)} 
              className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-white/10 backdrop-blur-2xl rounded-full text-zinc-400 hover:text-white transition-all z-[110] border border-white/10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>

            {/* 2. Project Hero Image Section */}
            <div className="relative h-[300px] md:h-[450px] w-full overflow-hidden">
              <img 
                src={selectedProject.thumbnail} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover scale-105"
              />
              {/* Deep mask to blend image into the dark card body */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/20 to-transparent"></div>
            </div>

            {/* 3. Content Area */}
            <div className="px-8 md:px-20 pb-16 -mt-20 relative z-10">
              <div className="flex flex-col gap-2 mb-8">
                <span className="text-orange-500 font-mono text-[10px] uppercase tracking-[0.5em]">{selectedProject.type}</span>
                <h3 className="text-4xl md:text-7xl font-serif italic text-white tracking-tight leading-none">
                  {selectedProject.title}
                </h3>
              </div>
              
              <div className="grid lg:grid-cols-3 gap-12 items-start">
                {/* Detailed Info */}
                <div className="lg:col-span-2 space-y-8">
                  <div>
                    <h4 className="text-zinc-500 text-[10px] uppercase tracking-widest mb-4 font-bold">Concept & Execution</h4>
                    <p className="text-zinc-300 text-base md:text-xl leading-relaxed font-light font-sans">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-4">
                    <h4 className="text-zinc-500 text-[10px] uppercase tracking-widest mb-4 font-bold">Architecture</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.stack.map(tech => (
                        <span key={tech} className="px-4 py-2 bg-white/[0.03] border border-white/5 rounded-full text-[10px] uppercase tracking-widest text-zinc-400 hover:text-white hover:border-white/20 transition-all cursor-default">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Links Section - Sidebar Style */}
                <div className="lg:border-l lg:border-white/5 lg:pl-12 space-y-6 pt-10 lg:pt-0">
                  <h4 className="text-zinc-500 text-[10px] uppercase tracking-widest mb-6 font-bold">Access</h4>
                  <div className="flex flex-col gap-4">
                    <a 
                      href={selectedProject.liveLink} 
                      target="_blank" 
                      rel="noreferrer"
                      className="group flex items-center justify-between w-full px-6 py-5 bg-white text-black rounded-2xl text-[11px] font-bold uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all"
                    >
                      Live Demo <span>↗</span>
                    </a>
                    <a 
                      href={selectedProject.githubLink} 
                      target="_blank" 
                      rel="noreferrer"
                      className="group flex items-center justify-between w-full px-6 py-5 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all text-white"
                    >
                      <span>github</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}