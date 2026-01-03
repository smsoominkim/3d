import React, { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b-4 border-black px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="bg-black text-white p-2">
                <Zap size={24} fill="yellow" className="text-yellow-400" />
            </div>
            <span className="font-display text-2xl tracking-tight hidden sm:block">AI VIBE STUDIO</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-bold font-body">
          <a href="#" className="hover:text-pink-500 hover:underline decoration-4 underline-offset-4 decoration-black transition-all">HOME</a>
          <a href="#features" className="hover:text-cyan-500 hover:underline decoration-4 underline-offset-4 decoration-black transition-all">FEATURES</a>
          <a href="#gallery" className="hover:text-yellow-500 hover:underline decoration-4 underline-offset-4 decoration-black transition-all">GALLERY</a>
          <a href="mailto:ai.vibe.studio.io@gmail.com" className="bg-black text-white px-6 py-2 border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-all shadow-[4px_4px_0px_0px_#FF90E8] active:translate-x-1 active:translate-y-1 active:shadow-none">
            CONTACT
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden border-2 border-black p-2 hover:bg-gray-100 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b-4 border-black flex flex-col p-4 gap-4 shadow-xl">
           <a href="#" onClick={() => setIsOpen(false)} className="font-display text-xl hover:text-pink-500">HOME</a>
           <a href="#features" onClick={() => setIsOpen(false)} className="font-display text-xl hover:text-cyan-500">FEATURES</a>
           <a href="#gallery" onClick={() => setIsOpen(false)} className="font-display text-xl hover:text-yellow-500">GALLERY</a>
           <a href="mailto:ai.vibe.studio.io@gmail.com" onClick={() => setIsOpen(false)} className="bg-black text-white text-center py-3 font-bold border-2 border-black hover:bg-pink-500 transition-colors">
            CONTACT US
           </a>
        </div>
      )}
    </nav>
  );
}