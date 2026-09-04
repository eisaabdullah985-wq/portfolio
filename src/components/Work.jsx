import React, { useState, useEffect } from 'react';

import skillupImg from '../assets/skillup.png';
import kanbanImg from '../assets/kanban.png';
import invoiceImg from '../assets/invoice.png';
import spenderImg from '../assets/spender.png';
import cloudboxImg from '../assets/cloudbox.png';

export default function Work() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: "skillup",
      title: "SkillUp — Learning Management System",
      shortTitle: "SkillUp (LMS)",
      type: "Full Stack",
      typeColor: "bg-orange-500/10 text-orange-300 border-orange-500/30",
      borderHover: "hover:border-orange-500/50 hover:shadow-orange-500/10",
      isSpotlight: true,
      description: "Enterprise-grade Learning Management System engineered for seamless course delivery, student engagement, and knowledge retention. Features dynamic progress tracking, interactive quizzes with instant evaluation, and an intuitive instructor dashboard.",
      features: [
        "Role-based dashboards for Instructors and Students",
        "Dynamic course progress tracking and completion metrics",
        "Interactive quiz evaluation engine with instant feedback",
        "State management powered by Redux Toolkit for seamless navigation"
      ],
      thumbnail: skillupImg,
      liveLink: "https://lms-skillup.netlify.app",
      githubLink: "https://github.com/eisaabdullah985-wq/skill-up-fe",
      stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "Tailwind CSS"]
    },
    {
      id: "kanban",
      title: "Kanban Productivity Board",
      shortTitle: "Kanban Board",
      type: "Frontend",
      typeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
      borderHover: "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
      isSpotlight: false,
      description: "High-performance agile workflow board engineered for smooth drag-and-drop task coordination. Built with dnd-kit and Framer Motion for tactile micro-interactions, customizable column workflows, and persistent local state.",
      features: [
        "Fluid drag-and-drop task movement across customizable stages",
        "Tactile animations and responsive visual feedback",
        "Local state persistence for uninterrupted productivity",
        "Accessible keyboard navigation and touch support"
      ],
      thumbnail: kanbanImg,
      liveLink: "https://simple-kanban-board-jsx.netlify.app",
      githubLink: "https://github.com/eisaabdullah985-wq/Kanban-Board",
      stack: ["React", "Framer Motion", "Tailwind CSS", "dnd-kit"]
    },
    {
      id: "invoice",
      title: "Professional Invoice Builder",
      shortTitle: "Invoice Builder",
      type: "Frontend",
      typeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
      borderHover: "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
      isSpotlight: false,
      description: "Client-side utility engineered for freelancers and agencies to generate, customize, and export professional PDF invoices. Features real-time tax calculation, line-item discounts, currency formatting, and instant jsPDF vector export.",
      features: [
        "Real-time reactive preview with automatic tax and subtotal computation",
        "Client-side vector PDF compilation and instant download via jsPDF",
        "Local storage persistence for recurring client profiles",
        "Clean, print-ready document typography"
      ],
      thumbnail: invoiceImg,
      liveLink: "https://simple-invoice-builder.netlify.app",
      githubLink: "https://github.com/eisaabdullah985-wq/Invoice-Builder",
      stack: ["React", "jsPDF", "Tailwind CSS", "Context API"]
    },
    {
      id: "spender",
      title: "Spender — Personal Finance Tracker",
      shortTitle: "Spender (Money Manager)",
      type: "Full Stack",
      typeColor: "bg-orange-500/10 text-orange-300 border-orange-500/30",
      borderHover: "hover:border-orange-500/50 hover:shadow-orange-500/10",
      isSpotlight: false,
      description: "High-security personal finance tracker that empowers users to visualize and control spending habits. Implements robust JWT authentication, monthly budget quotas, dynamic transaction filtering, and interactive chart analytics.",
      features: [
        "Secure JWT authentication with protected API endpoints",
        "Interactive Chart.js visual analytics for category spending",
        "Granular monthly budget tracking and expense filtering",
        "MongoDB schema architecture optimized for time-series transactions"
      ],
      thumbnail: spenderImg,
      liveLink: "https://spender-manager.netlify.app",
      githubLink: "https://github.com/eisaabdullah985-wq/money-manager-frontend",
      stack: ["React", "Node.js", "Express", "MongoDB", "Chart.js", "JWT"]
    },
    {
      id: "cloudbox",
      title: "CloudBox — Secure Cloud Drive Clone",
      shortTitle: "CloudBox (Drive Clone)",
      type: "In Progress",
      typeColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
      borderHover: "hover:border-indigo-500/50 hover:shadow-indigo-500/10",
      isSpotlight: false,
      description: "Modern cloud storage replica engineered around secure multi-part file uploads and recursive folder hierarchies. Integrating AWS S3 presigned URLs, Clerk authentication, and Prisma ORM for seamless file management.",
      features: [
        "Direct-to-S3 multi-part file upload with presigned URLs",
        "Hierarchical folder nesting and breadcrumb navigation",
        "Clerk multi-factor user authentication and access control",
        "PostgreSQL database managed with Prisma schema migrations"
      ],
      thumbnail: cloudboxImg,
      liveLink: "#",
      githubLink: "https://github.com/eisaabdullah985-wq",
      stack: ["Next.js", "AWS S3", "Clerk", "Prisma", "PostgreSQL", "Tailwind"]
    },
  ];

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.type === filter);

  return (
    <section
      id="work"
      className="relative py-28 sm:py-36 px-6 sm:px-10 md:px-16 lg:px-24 bg-[#0B0F19] overflow-hidden"
    >
      {/* Dual-Tone Ambient Glows */}
      <div className="absolute top-1/3 left-10 w-[600px] h-[600px] bg-orange-500/[0.06] rounded-full blur-[170px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-[550px] h-[550px] bg-cyan-500/[0.06] rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400/90 font-semibold block mb-2">
              / 02. Selected Works
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#F8FAFC]">
              Featured <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent">Engineering Projects</span>
            </h2>
          </div>

          {/* Category Filter Pills (Touch friendly min 40px) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-[#131B2E] border border-white/[0.08] w-fit">
            {['All', 'Full Stack', 'Frontend', 'In Progress'].map((cat) => {
              const isSelected = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`min-h-[36px] px-3.5 py-1 rounded-full text-xs font-mono tracking-wider transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white font-medium shadow-xs shadow-orange-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Responsive Grid: Flagship Spotlight + Symmetrical 2x2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project) => {
            const isInProgress = project.type === 'In Progress';
            const isWide = filter === 'All' && project.id === 'skillup';

            if (isWide) {
              /* Spotlight Flagship Project Card (Spans full width, 2 columns on desktop) */
              return (
                <div
                  key={project.id}
                  className="lg:col-span-2 group relative rounded-2xl bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-orange-500/30 hover:border-orange-500/60 hover:-translate-y-1 transition-all duration-300 shadow-xl overflow-hidden p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    
                    {/* Left: Preview Image Frame */}
                    <div
                      className="lg:col-span-6 relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0B0F19] border border-white/[0.08] cursor-pointer group/img shadow-md"
                      onClick={() => setSelectedProject(project)}
                    >
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover object-top opacity-90 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-transparent pointer-events-none"></div>

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest font-semibold backdrop-blur-md border bg-orange-500/10 text-orange-300 border-orange-500/30">
                          ★ Capstone Full-Stack
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="px-2.5 py-0.5 rounded-full bg-[#0B0F19]/80 hover:bg-orange-600 text-slate-300 hover:text-white border border-white/[0.08] text-[10px] font-mono uppercase tracking-wider backdrop-blur-md transition-colors cursor-pointer"
                        >
                          Inspect ↗
                        </button>
                      </div>
                    </div>

                    {/* Right: Rich Narrative & Capabilities */}
                    <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-5">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono uppercase tracking-wider text-orange-400 font-semibold">
                            Full-Stack Capstone
                          </span>
                          <span className="text-slate-600">•</span>
                          <span className="text-xs font-mono text-cyan-400">MERN + Redux</span>
                        </div>

                        <h3
                          onClick={() => setSelectedProject(project)}
                          className="text-2xl sm:text-3xl font-display font-bold text-[#F8FAFC] group-hover:text-orange-400 transition-colors cursor-pointer"
                        >
                          {project.title}
                        </h3>

                        <p className="mt-3 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Highlights */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/[0.08]">
                        {project.features.slice(0, 2).map((feat, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-xs text-slate-300">
                            <span className="text-orange-400 font-bold">✓</span>
                            <span className="line-clamp-2">{feat}</span>
                          </div>
                        ))}
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="min-h-[40px] px-5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-xs shadow-orange-600/30 flex items-center justify-center gap-1.5 transition-all duration-200 w-full sm:w-auto"
                          >
                            <span>Live Demo</span>
                            <span>↗</span>
                          </a>
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            className="min-h-[40px] px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200"
                          >
                            <span>Source</span>
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              );
            }

            /* Regular Project Card (Clean symmetrical 2-column format) */
            return (
              <div
                key={project.id}
                className={`group relative rounded-2xl bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-white/[0.08] ${project.borderHover} hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full shadow-lg p-5 sm:p-6`}
              >
                {/* Fixed Aspect Ratio 16:10 Image Container */}
                <div>
                  <div
                    className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0B0F19] border border-white/[0.06] mb-5 cursor-pointer group/img shadow-md"
                    onClick={() => setSelectedProject(project)}
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover object-top opacity-85 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-transparent pointer-events-none"></div>

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest font-semibold backdrop-blur-md border ${project.typeColor}`}>
                        {project.type}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                        className="px-2.5 py-0.5 rounded-full bg-[#0B0F19]/80 hover:bg-orange-600 text-slate-300 hover:text-white border border-white/[0.08] text-[10px] font-mono uppercase tracking-wider backdrop-blur-md transition-colors cursor-pointer"
                      >
                        Inspect ↗
                      </button>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="text-lg sm:text-xl font-display font-bold text-[#F8FAFC] group-hover:text-orange-400 transition-colors cursor-pointer line-clamp-1 mb-2"
                  >
                    {project.shortTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed line-clamp-3 mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Card Footer Consistently Pinned to the Bottom */}
                <div className="mt-auto pt-4 border-t border-white/[0.08] flex flex-col gap-4">
                  {/* Micro-Chips for Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 min-h-[30px] items-center">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions (Touch targets min 40px) */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {!isInProgress ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-[40px] px-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-xs shadow-orange-600/30 flex items-center justify-center gap-1.5 transition-all duration-200"
                      >
                        <span>Live Demo</span>
                        <span>↗</span>
                      </a>
                    ) : (
                      <span className="min-h-[40px] px-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-slate-500 text-xs font-mono uppercase tracking-wider flex items-center justify-center cursor-not-allowed">
                        In Build
                      </span>
                    )}
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="min-h-[40px] px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200"
                    >
                      <span>Source</span>
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#0B0F19]/85 backdrop-blur-xl transition-opacity animate-in fade-in"
            onClick={() => setSelectedProject(null)}
          ></div>

          {/* Modal Container */}
          <div className="relative w-full max-w-4xl bg-[#131B2E] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black overflow-hidden z-10 my-8 animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">

            {/* Modal Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-[#0B0F19]/60">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold">
                  {selectedProject.type} Architecture
                </span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-7">

              {/* Fixed 16:9 Banner */}
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0B0F19]">
                <img
                  src={selectedProject.thumbnail}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#F8FAFC] tracking-tight">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Architecture & Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/[0.08]">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-orange-400 font-semibold">
                    Key Capabilities & Engineering
                  </h4>
                  <ul className="space-y-2 text-xs text-[#94A3B8]">
                    {selectedProject.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-orange-500 font-bold">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                    Technology Architecture
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.stack.map(tech => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-xs font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/[0.08]">
                {selectedProject.type !== 'In Progress' && (
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] px-6 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-xs shadow-orange-600/30 inline-flex items-center gap-2 transition-all duration-200"
                  >
                    <span>Launch Live Demo</span>
                    <span>↗</span>
                  </a>
                )}
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] px-6 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono uppercase tracking-wider font-medium inline-flex items-center gap-2 transition-all duration-200"
                >
                  <span>Explore Source Code</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Subtle Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider"></div>
    </section>
  );
}