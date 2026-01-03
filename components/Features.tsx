import React from 'react';
import { Terminal, Users, Video, Shirt } from 'lucide-react';

const FeatureCard = ({ title, description, icon: Icon, color }: { title: string, description: string, icon: any, color: string }) => (
  <div className={`relative bg-white border-2 border-black p-6 group hover:-translate-y-2 transition-transform duration-200 h-full flex flex-col`}>
    {/* Shadow block */}
    <div className={`absolute inset-0 bg-${color} translate-x-2 translate-y-2 border-2 border-black -z-10 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-200`}></div>
    
    <div className="mb-4 flex justify-between items-start">
        <div className={`p-3 bg-${color} border-2 border-black rounded-none`}>
            <Icon size={32} className="text-black" />
        </div>
        <span className="font-mono text-xs font-bold border border-black px-2 py-1 bg-gray-100">TRENDING</span>
    </div>
    
    <h3 className="font-display text-2xl mb-2 uppercase leading-tight">{title}</h3>
    <p className="font-body text-gray-700 leading-relaxed flex-grow">{description}</p>
    
    <div className="mt-6 pt-4 border-t-2 border-dashed border-gray-300">
        <a href="https://www.youtube.com/@AI-vibe-studio" target="_blank" rel="noreferrer" className="text-sm font-bold uppercase flex items-center gap-2 group-hover:gap-3 transition-all hover:text-pink-600">
            Watch Tutorial <span>→</span>
        </a>
    </div>
  </div>
);

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="mb-16 text-center">
            <h2 className="font-display text-4xl md:text-6xl mb-4 bg-white border-2 border-black inline-block px-8 py-2 shadow-[8px_8px_0px_0px_#23F0C7] transform -rotate-1">
                OUR SUPERPOWERS
            </h2>
            <p className="font-body text-xl max-w-2xl mx-auto mt-8">
                Mastering the latest AI tools from our YouTube channel. From Vibe Coding to Viral Shorts, we break it all down.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 px-4">
             <FeatureCard 
                title="Vibe Coding" 
                description="Leveraging OpenAI's Agent Kit and Codex. Build web apps and tools at lightspeed without complex setup."
                icon={Terminal}
                color="yellow-400"
            />
            <FeatureCard 
                title="Character Consistency" 
                description="The holy grail of AI storytelling. Keep your characters identical across multiple scenes, angles, and poses."
                icon={Users}
                color="pink-400"
            />
             <FeatureCard 
                title="Viral Video Gen" 
                description="Create million-view Shorts. From talking AI avatars to cooking animal chefs using Luma & Kling."
                icon={Video}
                color="cyan-300"
            />
             <FeatureCard 
                title="AI Fashion Studio" 
                description="Virtual lookbooks and model generation. Create professional outfit swaps and style transfers in minutes."
                icon={Shirt}
                color="purple-400"
            />
        </div>
    </section>
  );
}