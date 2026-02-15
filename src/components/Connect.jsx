import React, { useState } from 'react'

export default function Connect() {
  const [copied, setCopied] = useState(false);
  const email = "eisaabdullah985@gmail.com";

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    // Reset the "Copied" state after 3 seconds
    setTimeout(() => setCopied(false), 3000);
    // Optional: Also open the mail client
    window.location.href = `mailto:${email}`;
  };

  const socialLinks = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/eisa-abdullah-dev" },
    { name: "GitHub", url: "https://github.com/eisaabdullah985-wq" },
  ];

  return (
    <section id="connect" className="relative min-h-[90vh] bg-[#fafaf9] flex flex-col justify-between py-20 px-6 md:px-24 overflow-hidden">
      
      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none">
        <h2 className="text-zinc-200/40 text-[25vw] font-serif italic leading-none tracking-tighter uppercase opacity-30">
          Contact
        </h2>
      </div>

      {/* Top Label */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <span className="text-orange-600 font-mono text-[10px] uppercase tracking-[0.5em] block mb-4">/ Connectivity</span>
          <h3 className="text-zinc-400 font-serif italic text-xl">Let's build the next <br/> digital system together.</h3>
        </div>
      </div>

      {/* Main Email Hero with Copy Function */}
      <div className="relative z-10 flex flex-col items-center justify-center py-20">
        <p className="text-zinc-400 text-[10px] uppercase tracking-[0.4em] mb-6 font-bold">
          Strategic Partnership
        </p>
        
        <div className="group relative">
          <button 
            onClick={handleCopy}
            className="text-4xl md:text-7xl lg:text-8xl font-serif text-zinc-900 transition-all duration-700 ease-in-out group-hover:opacity-10 group-hover:blur-sm inline-block cursor-pointer"
          >
            eisaabdullah985<span className="text-orange-600">@</span>gmail.com
          </button>
          
          {/* Central Hover Interaction */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center w-full">
            <span className="text-orange-600 font-mono text-xs uppercase tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
              {copied ? "Email Copied to Clipboard" : "Click to Copy & Connect"}
            </span>
          </div>
        </div>

        {/* Success Toast (Appears at bottom) */}
        <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ${copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-zinc-900 text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl border border-white/10">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Copied: {email}</span>
          </div>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-zinc-200 pt-16 items-center md:items-end">
        
        {/* Socials - Centered on mobile, Left-aligned on desktop */}
        <div className="space-y-4 text-center md:text-left">
          <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-400 font-bold">Social Platforms</p>
          <div className="flex justify-center md:justify-start gap-6">
            {socialLinks.map((link) => (
              <a 
                key={link.name}
                href={link.url} 
                target="_blank" 
                rel="noreferrer"
                className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-900 hover:text-orange-600 transition-all underline underline-offset-4 decoration-zinc-200 hover:decoration-orange-600"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Availability - Hidden on very small screens or Centered */}
        <div className="text-center">
          <p className="text-xs text-zinc-900 font-serif italic">
            Open for full-time roles & <br className="hidden md:block"/>
          </p>
        </div>

        {/* Copyright - Centered on mobile, Right-aligned on desktop */}
        <div className="text-center md:text-right">
          <p className="text-[9px] text-zinc-400 font-mono uppercase tracking-widest leading-loose">
            © 2026 ~ E.A <br/> 
            Fullstack Architecture
          </p>
        </div>
      </div>
    </section>
  )
}