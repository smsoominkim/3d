import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import SplineHero from './components/SplineHero';
import ToolsMarquee from './components/ToolsMarquee';
import GallerySection from './components/GallerySection';
import Footer from './components/Footer';
import Features from './components/Features';

export default function App() {
  return (
    <div className="min-h-screen bg-yellow-50 selection:bg-pink-400 selection:text-black">
      <Navbar />
      
      <main className="flex flex-col">
        {/* Hero Section */}
        <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center border-b-4 border-black bg-[#E0E7FF] overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-50 pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
            </div>
            
            <div className="z-10 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full pt-20 lg:pt-0">
                <div className="flex flex-col gap-6 text-center lg:text-left order-2 lg:order-1 pb-12 lg:pb-0">
                    <div className="inline-block bg-yellow-400 border-2 border-black px-4 py-1 transform -rotate-2 w-max mx-auto lg:mx-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <span className="font-bold font-body uppercase tracking-widest text-sm">Welcome to the future</span>
                    </div>
                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-none text-black drop-shadow-sm">
                        AI VIBE<br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-pulse">STUDIO</span>
                    </h1>
                    <p className="font-body text-lg md:text-xl max-w-lg mx-auto lg:mx-0 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        Making life easier with AI. Your ultimate guide to Vibe Coding, AI Video, and Character Consistency.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
                        <a href="https://www.youtube.com/@AI-vibe-studio" target="_blank" rel="noopener noreferrer" 
                           className="bg-pink-400 hover:bg-pink-300 text-black border-2 border-black px-8 py-4 font-bold font-body uppercase transition-all box-shadow-retro box-shadow-retro-hover flex items-center justify-center gap-2">
                           <span>▶ Watch on YouTube</span>
                        </a>
                        <a href="#contact" className="bg-cyan-300 hover:bg-cyan-200 text-black border-2 border-black px-8 py-4 font-bold font-body uppercase transition-all box-shadow-retro box-shadow-retro-hover">
                           Get Started
                        </a>
                    </div>
                </div>
                
                <div className="relative h-[400px] lg:h-[600px] w-full order-1 lg:order-2 flex items-center justify-center">
                   <Suspense fallback={<div className="font-display text-4xl animate-bounce">LOADING 3D...</div>}>
                      <div className="w-full h-full border-4 border-black bg-white rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                         <SplineHero />
                      </div>
                   </Suspense>
                   
                   {/* Decorative floating elements */}
                   <div className="absolute -top-6 -right-6 bg-yellow-400 border-2 border-black p-2 rounded-full hidden lg:block animate-bounce">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12 4 4 6-10"/></svg>
                   </div>
                   <div className="absolute -bottom-4 -left-4 bg-pink-500 border-2 border-black p-3 hidden lg:block rotate-12">
                      <span className="font-display text-white text-xl">3D!</span>
                   </div>
                </div>
            </div>
        </section>

        <ToolsMarquee />
        
        <Features />

        <GallerySection />
        
        <Footer />
      </main>
    </div>
  );
}