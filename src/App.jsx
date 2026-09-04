import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Work from './components/Work';
import Certifications from './components/Certifications';
import Connect from './components/Connect';

const App = () => {
  return (
    <div className="bg-[#0B0F19] text-slate-100 min-h-screen relative selection:bg-orange-500 selection:text-white">
      {/* Floating Modern Header with Scrollspy */}
      <Navbar />

      <main>
        {/* Hero Section */}
        <Home />

        {/* Identity & Technical Philosophy */}
        <About />

        {/* Selected Works & Architecture */}
        <Work />

        {/* Official GUVI & IIT-M Pravartak Certifications */}
        <Certifications />

        {/* Connectivity & Footer */}
        <Connect />
      </main>
    </div>
  );
};

export default App;