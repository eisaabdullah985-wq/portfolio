import React, { useState, useEffect } from 'react';
import guviCertImg from '../assets/GuviCert.jpg';

export default function Certifications() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  // Close modal on escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
        setIsZoomed(false);
      }
    };
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isLightboxOpen]);

  const accreditedPartners = [
    { name: "IIT-M Pravartak", tag: "Catalysing Innovation" },
    { name: "CIIE", tag: "IIM Ahmedabad" },
    { name: "Google for Education", tag: "Official Partner" },
    { name: "HCL Group", tag: "Corporate Partner" }
  ];

  const certifiedCompetencies = [
    "End-to-End MERN Stack Architecture (MongoDB, Express, React, Node.js)",
    "Modern AI-Assisted Tooling & Accelerated Engineering Workflows",
    "RESTful API Engineering, Middleware Design & JWT Authentication",
    "Database Schema Modeling, Indexing & Aggregation Pipelines",
    "Production Cloud Deployment, Responsive UI/UX & Git Version Control"
  ];

  return (
    <section
      id="certifications"
      className="relative py-28 sm:py-36 px-6 sm:px-10 md:px-16 lg:px-24 bg-[#0B0F19] overflow-hidden"
    >
      {/* Dual-Tone Ambient background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-orange-500/[0.06] rounded-full blur-[170px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-500/[0.06] rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-cyan-400/90 font-semibold block mb-2">
              / 03. Credentials & Certifications
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-[#F8FAFC]">
              Verified <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent font-extrabold">Qualifications</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-[#94A3B8] max-w-md leading-relaxed">
            Industry-recognized credential validating comprehensive training in production full-stack architecture and AI-assisted engineering.
          </p>
        </div>

        {/* Certificate Hero Card */}
        <div className="rounded-2xl p-6 sm:p-8 lg:p-10 bg-gradient-to-b from-[#141C2E] to-[#0F1626] border border-white/[0.08] hover:border-cyan-500/40 shadow-xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* LEFT: Framed Certificate Preview */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                onClick={() => setIsLightboxOpen(true)}
                className="group relative w-full p-2.5 bg-[#0B0F19] rounded-xl border border-white/[0.08] hover:border-cyan-400/50 cursor-pointer shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* Certificate Inner Frame */}
                <div className="relative w-full rounded-lg overflow-hidden bg-white">
                  <img
                    src={guviCertImg}
                    alt="IIT-M Pravartak & GUVI Certified Full Stack Development Course With AI Tools - Eisa Abdullah"
                    className="w-full h-auto object-contain transition-all duration-300 group-hover:brightness-90"
                  />

                  {/* Hover Prompt */}
                  <div className="absolute inset-0 bg-[#0B0F19]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-2 p-4 text-center backdrop-blur-xs">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-600 to-amber-600 text-white flex items-center justify-center shadow-md">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                      Click to Inspect Full-Size
                    </span>
                    <span className="text-[11px] text-cyan-300 font-mono">
                      Includes Signatures & Verification QR
                    </span>
                  </div>
                </div>

                {/* Authenticity Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B0F19]/90 backdrop-blur-md border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-semibold flex items-center gap-1.5 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Verified Credential</span>
                </div>
              </div>

              {/* Sub-label */}
              <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                <svg className="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Issued with cryptographic verification QR code</span>
              </div>
            </div>

            {/* RIGHT: Detailed Credential Metadata */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">

              {/* Institution Header */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-md bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-mono font-semibold uppercase tracking-wider">
                    GUVI | HCL Group
                  </span>
                  <span className="text-xs font-mono text-cyan-400/90">
                    An IITM Incubated Company
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#F8FAFC] tracking-tight leading-snug">
                  IIT-M Pravartak Certified Full Stack Development Course With AI Tools
                </h3>
              </div>

              {/* Credential Data Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] font-mono">
                <div>
                  <p className="text-[10px] uppercase text-cyan-400/80 tracking-wider font-semibold">Recipient</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#F8FAFC] mt-1">Eisa Abdullah</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-cyan-400/80 tracking-wider font-semibold">Program Window</p>
                  <p className="text-xs sm:text-sm font-semibold text-orange-400 mt-1">Sep 2025 – Dec 2025</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-[10px] uppercase text-cyan-400/80 tracking-wider font-semibold">Signatory</p>
                  <p className="text-xs font-medium text-slate-300 mt-1">Arun Prakash M, CEO</p>
                </div>
              </div>

              {/* Accredited Institutions */}
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-widest text-[#64748B] font-semibold">
                  Accredited In Partnership With
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {accreditedPartners.map((partner) => (
                    <div
                      key={partner.name}
                      className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-cyan-500/30 transition-colors flex flex-col justify-center"
                    >
                      <span className="text-xs font-bold text-[#F8FAFC] font-mono">{partner.name}</span>
                      <span className="text-[10px] text-cyan-300/80 font-mono mt-0.5">{partner.tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Validated Skills & Modules */}
              <div className="space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-widest text-[#64748B] font-semibold">
                  Key Competencies & Modules Completed
                </p>
                <ul className="space-y-1.5">
                  {certifiedCompetencies.map((comp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8]">
                      <span className="text-cyan-400 font-bold mt-0.5">✓</span>
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons (Touch targets >= 40px) */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
                <button
                  onClick={() => setIsLightboxOpen(true)}
                  className="min-h-[40px] px-5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-xs shadow-orange-600/30 inline-flex items-center gap-2 transition-all duration-200 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span>View High-Res Certificate</span>
                </button>

                <a
                  href="#work"
                  className="min-h-[40px] px-5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5 transition-all duration-200"
                >
                  <span>Explore Projects</span>
                  <span>↓</span>
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* LIGHTBOX MODAL: High-Resolution View */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#0B0F19]/90 backdrop-blur-xl transition-opacity animate-in fade-in"
            onClick={() => {
              setIsLightboxOpen(false);
              setIsZoomed(false);
            }}
          ></div>

          {/* Modal Container */}
          <div className="relative max-w-5xl w-full bg-[#131B2E] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl z-10 my-6 animate-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]">

            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="text-xs font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold">
                  GUVI & IIT-M Pravartak Certificate of Completion
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsZoomed(!isZoomed)}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Toggle Zoom"
                >
                  {isZoomed ? "Zoom 100%" : "Zoom 150%"}
                </button>
                <button
                  onClick={() => {
                    setIsLightboxOpen(false);
                    setIsZoomed(false);
                  }}
                  className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close high-res certificate"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* High-Res Certificate Display with Zoom support */}
            <div className="p-4 sm:p-8 bg-[#0B0F19] flex items-center justify-center overflow-auto flex-1">
              <div className={`transition-all duration-300 ${isZoomed ? 'scale-150 origin-top p-12' : 'max-w-full'}`}>
                <img
                  src={guviCertImg}
                  alt="High Resolution GUVI Certificate - Eisa Abdullah"
                  className="max-w-full h-auto object-contain rounded-xl shadow-2xl border border-white/[0.08]"
                />
              </div>
            </div>

            {/* Modal Bottom Bar */}
            <div className="flex flex-wrap items-center justify-between px-6 py-4 border-t border-white/[0.08] bg-white/[0.02] text-xs font-mono text-[#94A3B8] gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-orange-400 font-semibold">Recipient:</span>
                <span className="text-[#F8FAFC]">Eisa Abdullah</span>
                <span className="text-slate-600">|</span>
                <span className="text-cyan-400 font-semibold">Accreditation:</span>
                <span className="text-[#F8FAFC]">IIT Madras Pravartak & GUVI Geek Network</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={guviCertImg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-medium flex items-center transition-colors shadow-xs shadow-orange-600/30"
                >
                  Open Original File ↗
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
