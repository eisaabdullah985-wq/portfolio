import React from 'react';
import Home from './components/Home';
import Work from './components/Work';
import About from './components/About';
import Connect from './components/Connect';

const App = () => {

  const navItems = ['Home', 'About', 'Work', 'Connect'];

  return (

    <div className="bg-[#f5f5f4] text-zinc-900 selection:bg-orange-500 selection:text-white">
      
      {/* 1. THE LANDED PILL NAV */}
      <nav className="fixed top-8 left-0 w-full flex justify-center z-50 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-8 px-10 py-4 bg-white/40 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full">
          {navItems.map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-800 hover:text-orange-600 transition-all duration-300"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      <Home />
      <About />
      <Work />
      <Connect />

    </div>

  );

};

export default App;