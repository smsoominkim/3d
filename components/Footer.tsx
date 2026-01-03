import React from 'react';
import { Mail, Youtube, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-white border-t-4 border-black pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="flex flex-col gap-6">
                <h2 className="font-display text-6xl md:text-8xl leading-none tracking-tighter">
                    LET'S<br/>CREATE
                </h2>
                <div className="w-24 h-2 bg-black"></div>
                <p className="font-body text-xl max-w-md">
                    Ready to take your project to the next level with AI? Get in touch with us.
                </p>
            </div>

            <div className="bg-cyan-100 border-2 border-black p-8 shadow-[8px_8px_0px_0px_#000]">
                <h3 className="font-display text-2xl mb-6 uppercase">Contact Info</h3>
                
                <div className="space-y-4">
                    <a href="mailto:ai.vibe.studio.io@gmail.com" className="flex items-center gap-3 hover:text-pink-600 transition-colors group">
                        <div className="bg-white border-2 border-black p-2 group-hover:bg-pink-400 transition-colors">
                            <Mail size={20} />
                        </div>
                        <span className="font-mono text-lg truncate">ai.vibe.studio.io@gmail.com</span>
                    </a>
                    
                    <a href="https://www.youtube.com/@AI-vibe-studio" target="_blank" className="flex items-center gap-3 hover:text-red-600 transition-colors group">
                        <div className="bg-white border-2 border-black p-2 group-hover:bg-red-400 transition-colors">
                            <Youtube size={20} />
                        </div>
                        <span className="font-mono text-lg">@AI-vibe-studio</span>
                    </a>

                    <div className="flex gap-4 mt-8">
                        <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:bg-yellow-400 hover:text-black cursor-pointer transition-colors border-2 border-transparent hover:border-black">
                            <Instagram size={24} />
                        </div>
                         <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:bg-blue-400 hover:text-black cursor-pointer transition-colors border-2 border-transparent hover:border-black">
                            <Twitter size={24} />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="border-t-2 border-black pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="font-mono text-xs text-gray-500 uppercase">
                © {new Date().getFullYear()} AI Vibe Studio. All rights reserved.
            </div>
            <div className="flex gap-6 font-mono text-xs font-bold uppercase">
                <a href="#" className="hover:underline">Privacy Policy</a>
                <a href="#" className="hover:underline">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  );
}