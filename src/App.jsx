import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './App.css';
import logo from './assets/logo1.png';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const videos = [
    { title: "Neon Cyberpunk City", src: "https://images.unsplash.com/photo-1515630278258-407f66498911?auto=format&fit=crop&w=800&q=80" },
    { title: "Deep Space Exploration", src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80" },
    { title: "Cinematic Landscape", src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80" },
    { title: "Abstract Motion", src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80" },
    { title: "VFX Breakdown", src: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80" },
    { title: "Character Animation", src: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=800&q=80" }
  ];

  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-white font-sans antialiased overflow-x-hidden selection:bg-cyan-500 selection:text-white">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed w-full z-50 px-6 py-4 lg:px-12 bg-[#0d1117]/80 backdrop-blur-lg border-b border-white/10 transition-all"
      >
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <div className="flex items-center cursor-pointer group">
            <img src={logo} alt="FrameXStudio Logo" className="h-8 md:h-10 w-auto" />
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-semibold tracking-wide">
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Platform</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Showcase</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Pricing</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Docs</a>
          </div>
          <div className="hidden lg:flex items-center space-x-6">
            <a href="#" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">Sign In</a>
            <button className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-sm font-bold rounded-full transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transform hover:-translate-y-0.5">
              Start Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden absolute top-full left-0 w-full bg-[#0d1117] border-b border-white/10 p-6 flex flex-col space-y-4 shadow-2xl"
          >
            <a href="#" className="text-lg font-semibold text-gray-300 hover:text-cyan-400">Platform</a>
            <a href="#" className="text-lg font-semibold text-gray-300 hover:text-cyan-400">Showcase</a>
            <a href="#" className="text-lg font-semibold text-gray-300 hover:text-cyan-400">Pricing</a>
            <a href="#" className="text-lg font-semibold text-gray-300 hover:text-cyan-400">Docs</a>
            <div className="h-px bg-white/10 w-full my-2"></div>
            <a href="#" className="text-lg font-semibold text-gray-300 hover:text-cyan-400">Sign In</a>
            <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold rounded-lg text-center mt-2">
              Start Free Trial
            </button>
          </motion.div>
        )}
      </motion.nav>

      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:pt-40 md:pb-28 lg:pt-56 lg:pb-40 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background Gradients & Image */}
        <div className="absolute inset-0 bg-[#0d1117] z-0"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2500&q=80')] bg-cover bg-center mix-blend-screen z-0"
        ></motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d1117]/80 to-[#0d1117] z-0"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-purple-600/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-[1400px] mx-auto"
        >
          <motion.div variants={fadeUp} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm mt-8 md:mt-0">
            <p className="text-purple-400 font-bold tracking-[0.2em] uppercase text-xs md:text-sm">Introducing FrameXStudio 2.0</p>
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 md:mb-8 leading-[1.1] md:leading-[1.1] tracking-tight">
            The Next Evolution of <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500 animate-gradient-x block sm:inline mt-2 sm:mt-0">Visual Storytelling</span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-base sm:text-lg md:text-xl text-gray-400 mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Harness the power of AI-driven rendering, procedural VFX, and real-time collaboration. Build cinematic masterpieces in a fraction of the time.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-5 w-full sm:w-auto px-4 sm:px-0">
            <button className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-full transition-all w-full sm:w-auto text-base md:text-lg shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transform hover:-translate-y-1">
              Start Creating Now
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-gray-600 hover:border-cyan-400 hover:text-cyan-400 text-white font-bold rounded-full transition-all w-full sm:w-auto text-base md:text-lg transform hover:-translate-y-1 flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
              <span>Watch Reel</span>
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Logos Section */}
      <section className="py-8 md:py-12 bg-white/5 backdrop-blur-md relative z-20 border-y border-white/10 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-[1400px] mx-auto px-6 text-center"
        >
          <p className="text-xs md:text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6 md:mb-8">Trusted by industry leaders</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 md:opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="font-black text-white text-xl md:text-2xl tracking-tighter">STUDIO<span className="text-cyan-500">A</span></div>
             <div className="font-black text-white text-2xl md:text-3xl tracking-tighter">PIXEL<span className="font-light">FORGE</span></div>
             <div className="font-black text-white text-xl md:text-2xl tracking-tighter italic">VFX PRO</div>
             <div className="font-black text-white text-2xl md:text-3xl tracking-tight" style={{fontFamily: 'serif'}}>Cinematica</div>
             <div className="font-black text-white text-2xl md:text-3xl tracking-tighter uppercase">Render<span className="text-purple-500">X</span></div>
          </div>
        </motion.div>
      </section>

      {/* 3. Core Features - The Ultimate Creator Toolkit */}
      <section className="py-20 md:py-32 px-6 bg-[#0d1117] relative">
        <div className="absolute top-0 right-0 w-full max-w-3xl h-64 bg-cyan-500/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-[1400px] mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <p className="text-purple-500 font-bold tracking-[0.2em] uppercase text-xs mb-3">Core Features</p>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">The Ultimate Creator Toolkit</h2>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
          >
            {/* Feature 1 */}
            <motion.div variants={fadeUp} className="group relative bg-gradient-to-br from-[#1a1b26] to-[#0d1117] border border-white/10 p-8 md:p-12 rounded-3xl md:rounded-[2rem] shadow-2xl transform transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/50 overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-purple-500/10 rounded-full blur-2xl md:blur-3xl -mr-16 -mt-16 md:-mr-20 md:-mt-20 transition-transform group-hover:scale-150 duration-700"></div>
              <div className="w-14 h-14 md:w-16 md:h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 md:mb-8 text-purple-400">
                <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-4 text-white relative z-10">AI-Powered Rendering</h3>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">Cut render times by 90% using our proprietary neural upscaling and frame interpolation engines.</p>
              <ul className="space-y-4 text-gray-300 font-medium relative z-10 text-sm md:text-base">
                <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3 shrink-0"></div> Real-time raytracing</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3 shrink-0"></div> Smart asset optimization</li>
              </ul>
            </motion.div>

            {/* Feature 2 */}
            <motion.div variants={fadeUp} className="group relative bg-gradient-to-br from-[#1a1b26] to-[#0d1117] border border-white/10 p-8 md:p-12 rounded-3xl md:rounded-[2rem] shadow-2xl transform transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/50 overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-cyan-500/10 rounded-full blur-2xl md:blur-3xl -mr-16 -mt-16 md:-mr-20 md:-mt-20 transition-transform group-hover:scale-150 duration-700"></div>
              <div className="w-14 h-14 md:w-16 md:h-16 bg-cyan-500/20 rounded-2xl flex items-center justify-center mb-6 md:mb-8 text-cyan-400">
                <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-4 text-white relative z-10">Cloud Collaboration</h3>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">Work with your team in real-time across the globe with shared timelines and live review sessions.</p>
              <ul className="space-y-4 text-gray-300 font-medium relative z-10 text-sm md:text-base">
                <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-3 shrink-0"></div> Frame-accurate syncing</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-3 shrink-0"></div> Asset version control</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. BENTO GRID: Non-uniform Layout */}
      <section className="py-16 md:py-24 px-6 relative bg-[#05070a] border-y border-white/5">
        <div className="max-w-[1400px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-12"
          >
            <div>
              <p className="text-purple-500 font-bold tracking-[0.2em] uppercase text-xs mb-2 md:mb-3">Masterworks</p>
              <h2 className="text-3xl md:text-4xl font-black text-white">Complex Compositions</h2>
            </div>
            <button className="mt-4 md:mt-0 px-6 py-2 border border-white/20 hover:border-purple-500 hover:text-purple-400 text-white font-semibold rounded-full transition-colors w-full md:w-auto text-center">
              Explore All
            </button>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]"
          >
            {/* Item 1: Large Span */}
            <motion.div variants={fadeUp} className="group relative rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer md:col-span-2 md:row-span-2 border border-white/10 hover:border-purple-500/50 transition-all duration-500">
              <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80" alt="Bento 1" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-50 group-hover:scale-100">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-purple-500/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-white ml-1 md:ml-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                </div>
              </div>

              <div className="p-6 md:p-8 absolute bottom-0 left-0 w-full transform translate-y-2 md:translate-y-4 group-hover:translate-y-0 transition-transform">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">Procedural Environments</h3>
                <p className="text-purple-400 text-xs md:text-sm font-semibold uppercase tracking-wider">8K • 120FPS</p>
              </div>
            </motion.div>

            {/* Item 2 */}
            <motion.div variants={fadeUp} className="group relative rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer md:col-span-2 border border-white/10 hover:border-cyan-500/50 transition-all duration-500">
              <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80" alt="Bento 2" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-50 group-hover:scale-100">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-cyan-500/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.5)]">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                </div>
              </div>

              <div className="p-5 md:p-6 absolute bottom-0 left-0 w-full">
                <h3 className="text-lg md:text-xl font-bold text-white">Neural Animation</h3>
              </div>
            </motion.div>

            {/* Item 3 */}
            <motion.div variants={fadeUp} className="group relative rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer border border-white/10 hover:border-white/50 transition-all duration-500">
              <img src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=600&q=80" alt="Bento 3" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-50 group-hover:scale-100">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                  <svg className="w-6 h-6 md:w-8 md:h-8 text-black ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                </div>
              </div>

              <div className="p-5 md:p-6 absolute bottom-0 left-0 w-full">
                <h3 className="text-lg md:text-xl font-bold text-white">Sky Replacements</h3>
              </div>
            </motion.div>

            {/* Item 4 */}
            <motion.div variants={fadeUp} className="group relative rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer border border-white/10 hover:border-purple-500/50 transition-all duration-500 bg-gradient-to-br from-purple-900 to-cyan-900 flex flex-col justify-center items-center text-center p-6">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 flex items-center justify-center mb-3 md:mb-4 backdrop-blur-md shadow-2xl group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 md:w-8 md:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white">Play Showreel</h3>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4.5. Normal Section (Between Grids) */}
      <section className="py-16 md:py-24 px-6 bg-[#0d1117] relative border-b border-white/5 overflow-hidden">
        <div className="hidden lg:block absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-10 md:gap-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 text-center lg:text-left"
          >
            <p className="text-cyan-500 font-bold tracking-[0.2em] uppercase text-xs mb-2 md:mb-3">Workflow Integration</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 md:mb-6 leading-tight">Seamlessly connects with your favorite tools.</h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
              FrameXStudio is designed to slot perfectly into your existing pipeline. Import assets directly from Maya, Blender, and Unreal Engine, and export ready-to-comp sequences directly to Nuke or After Effects.
            </p>
            <div className="grid grid-cols-2 gap-4 md:gap-8 mb-8 max-w-md mx-auto lg:mx-0">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6">
                <h4 className="text-2xl md:text-3xl font-black text-white mb-1 md:mb-2">10x</h4>
                <p className="text-gray-500 text-xs md:text-sm font-semibold uppercase tracking-wider">Faster Rendering</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6">
                <h4 className="text-2xl md:text-3xl font-black text-white mb-1 md:mb-2">99.9%</h4>
                <p className="text-gray-500 text-xs md:text-sm font-semibold uppercase tracking-wider">Uptime Reliability</p>
              </div>
            </div>
            <button className="inline-flex items-center space-x-2 text-cyan-400 font-bold hover:text-cyan-300 transition-colors group">
              <span>View full integration list</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="w-full lg:w-1/2 relative mt-8 lg:mt-0"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 rounded-[2rem] blur-xl md:blur-2xl transform -rotate-3 scale-105"></div>
            <div className="relative bg-gray-900 border border-white/10 rounded-2xl md:rounded-[2rem] p-4 md:p-8 shadow-2xl overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80" alt="Workflow Dashboard" className="w-full rounded-lg md:rounded-xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Video Grid Section (Uniform) */}
      <section className="py-20 md:py-32 px-6 relative bg-[#090c10]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16"
          >
            <div>
              <p className="text-cyan-500 font-bold tracking-[0.2em] uppercase text-xs mb-2 md:mb-3">Featured Work</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white">Made with FrameXStudio</h2>
            </div>
            <button className="mt-4 md:mt-0 px-6 py-2 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 text-white font-semibold rounded-full transition-colors w-full md:w-auto text-center">
              View Gallery
            </button>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {videos.map((video, index) => (
              <motion.div variants={fadeUp} key={index} className="group relative rounded-2xl overflow-hidden cursor-pointer bg-gray-900 border border-white/10 hover:border-cyan-500/50 transition-all duration-500">
                <div className="aspect-video relative overflow-hidden">
                  <img src={video.src} alt={video.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-50 group-hover:scale-100">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-cyan-500/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.5)]">
                      <svg className="w-6 h-6 md:w-8 md:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                    </div>
                  </div>
                </div>
                <div className="p-4 md:p-5 absolute bottom-0 left-0 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1">{video.title}</h3>
                  <p className="text-cyan-400 text-xs md:text-sm font-semibold">4K • 60FPS • AI Rendered</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* 6. CTA Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-purple-900 to-cyan-900 text-white text-center px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=2000&q=80')] opacity-10 mix-blend-overlay"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-[1400px] mx-auto"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 md:mb-8 tracking-tight leading-tight px-4">Ready to Frame Your Next Masterpiece?</h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8 md:mb-12 max-w-2xl mx-auto px-4">Join thousands of studios already using FrameXStudio to push the boundaries of visual effects.</p>
          <button className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-5 bg-white text-gray-900 hover:bg-cyan-400 hover:text-gray-900 font-black rounded-full transition-colors duration-300 text-lg md:text-xl shadow-[0_0_30px_rgba(255,255,255,0.3)] transform hover:-translate-y-2">
            Start Free 14-Day Trial
          </button>
        </motion.div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-[#05070a] py-16 md:py-20 px-6 border-t border-gray-900">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-12 mb-12 md:mb-16">
           <div className="sm:col-span-2 lg:col-span-2 lg:pr-8">
             <div className="flex items-center mb-6">
                <img src={logo} alt="FrameXStudio Logo" className="h-8 md:h-10 w-auto" />
             </div>
             <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
               The next-generation platform for cinematic video editing, visual effects, and AI-accelerated rendering.
             </p>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4 md:mb-6 tracking-wider uppercase text-sm">Product</h4>
             <ul className="space-y-3 md:space-y-4 text-gray-400 font-medium text-sm">
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Features</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Pricing</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Showcase</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Releases</a></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4 md:mb-6 tracking-wider uppercase text-sm">Resources</h4>
             <ul className="space-y-3 md:space-y-4 text-gray-400 font-medium text-sm">
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Tutorials</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Blog</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Community</a></li>
             </ul>
           </div>
           <div>
             <h4 className="text-white font-bold mb-4 md:mb-6 tracking-wider uppercase text-sm">Company</h4>
             <ul className="space-y-3 md:space-y-4 text-gray-400 font-medium text-sm">
               <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Careers</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
               <li><a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
             </ul>
           </div>
        </div>
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-800 text-gray-500 text-sm font-medium">
          <p className="mb-4 md:mb-0 text-center md:text-left">&copy; {new Date().getFullYear()} FrameXStudio Inc. All rights reserved.</p>
          <div className="flex space-x-6">
             <a href="#" className="hover:text-cyan-400 transition-colors">Twitter</a>
             <a href="#" className="hover:text-cyan-400 transition-colors">Discord</a>
             <a href="#" className="hover:text-cyan-400 transition-colors">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
