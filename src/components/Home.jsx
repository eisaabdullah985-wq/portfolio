import React from 'react'
import dev from '../assets/dev.jpg';


export default function Home() {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-24 bg-[#EBECE6] overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      {/* LEFT SIDE: Strategic Positioning */}
      <div className="flex-1 mt-32 md:mt-0 z-10 w-full max-w-3xl">
        
        {/* Subtle Status Indicator */}
        <div className="flex items-center gap-3 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-semibold">
            Open to Work
          </span>
        </div>

        {/* Name */}
        <h1 className="text-[14vw] md:text-7xl lg:text-8xl font-serif italic leading-[0.85] tracking-tight text-zinc-900">
          EISA <br />
          <span className="text-zinc-400">ABDULLAH</span>
        </h1>

        {/* Professional Value Statement */}
        <div className="mt-6 flex items-center gap-4">
          <p className="text-sm md:text-lg font-bold text-orange-600 tracking-[0.2em] uppercase">
            Fullstack Developer <span className="text-zinc-400 font-light ml-2"><br /> Digital Architect</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-12">
          <a 
            href="#work" 
            className="text-center px-8 py-4 bg-zinc-900 text-white rounded-full text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-orange-600 transition-all duration-300 shadow-lg"
          >
            View Work
          </a>

          <a 
            href="/Eisa-Abdullah-Fullstack-Developer.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-center px-8 py-4 border border-zinc-300 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold hover:border-zinc-900 hover:bg-white transition-all duration-300"
          >
            Resume
          </a>
        </div>
      </div>

      {/* RIGHT SIDE: The Digital Stage */}
      <div className="flex-1 relative w-full h-[500px] md:h-screen flex items-center justify-center mt-16 md:mt-0">
        
        {/* The Central Rectangle Stage */}
        <div className="relative w-full max-w-[380px] aspect-[4/5] bg-zinc-200 rounded-[3rem] overflow-hidden shadow-2xl border border-white/20 group">
          
          {/* Subtle Gradient Overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 z-10"></div>
          
          {/* REPLACE THE DIV BELOW WITH AN <img /> 
              Suggested: A high-quality, desaturated/grayscale photo of you or a 3D laptop render
          */}
          <div className="w-full h-full relative bg-zinc-800">
            {/* The Image */}
            <img 
              src={dev}
              className="w-full h-full object-cover grayscale opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-1000 ease-in-out" 
              alt="Architectural Visual" 
            />
            
            {/* The "Polishing" Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-60"></div>
            
            {/* Optional: A very subtle grid pattern to make it look like a blueprint */}
            <div className="absolute inset-0 opacity-[0.15] bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] pointer-events-none"></div>
          </div>

          {/* Floating Badge on the rectangle */}
          <div className="absolute bottom-8 left-8 z-20 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-2xl shadow-xl border border-white/20">
            <p className="text-[10px] font-bold text-zinc-800 uppercase tracking-widest leading-none">Status</p>
            <p className="text-[12px] font-serif italic text-orange-600 mt-1">Building Systems</p>
          </div>
        </div>

        {/* FLOATING LOGOS - Strategically placed in 'orbit' */}
        
        {/* MongoDB - Top Right */}
        <div className="absolute top-[15%] right-[10%] p-4 bg-zinc-900 rounded-2xl shadow-xl border border-zinc-800 animate-bounce transition-all duration-1000 hover:scale-110 z-20" style={{ animationDuration: '3s' }}>
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" className="w-8 h-8" alt="MongoDB" />
        </div>

        {/* JavaScript- Bottom Right */}
        <div className="absolute bottom-[20%] right-[5%] p-4 bg-zinc-900 rounded-2xl shadow-xl border border-zinc-100 animate-pulse z-20" style={{ animationDuration: '4s' }}>
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" className="w-8 h-8" alt="JS" />
        </div>

        {/* MySQL - Bottom Left */}
        <div className="absolute bottom-[15%] left-[5%] p-4 bg-zinc-900 rounded-2xl shadow-xl border border-zinc-100 animate-bounce z-20" style={{ animationDuration: '5s' }}>
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" className="w-8 h-8" alt="MySQL" />
        </div>

        {/* React - Top Left */}
        <div className="absolute top-[20%] left-[10%] p-4 bg-zinc-900 rounded-2xl shadow-xl border border-zinc-800 animate-pulse z-20" style={{ animationDuration: '3.5s' }}>
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="w-8 h-8" alt="React" />
        </div>

        {/* Ambient Soft Light Background */}
        <div className="absolute -z-10 w-[500px] h-[500px] bg-orange-400/5 rounded-full blur-[120px]"></div>
      </div>
    </section>
  )
}
