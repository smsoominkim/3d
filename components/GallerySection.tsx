import React from 'react';

const GalleryItem = ({ src, title, tag, rotation, link }: { src: string, title: string, tag: string, rotation: string, link: string }) => (
  <a href={link} target="_blank" rel="noopener noreferrer" className={`block relative group transform ${rotation} hover:z-10 hover:scale-105 transition-all duration-300`}>
    <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 -z-10"></div>
    <div className="bg-white border-4 border-black p-2 pb-12 overflow-hidden relative h-full">
        <div className="bg-gray-200 border-2 border-black mb-2 aspect-square overflow-hidden relative">
             {/* Using generic placeholders, but ideally these would be video thumbnails */}
            <img src={src} alt={title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/80 p-2 rounded-full border-2 border-black">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="black" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
            </div>
        </div>
        <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
            <div>
                <h4 className="font-display text-lg leading-none">{title}</h4>
                <p className="font-mono text-xs text-gray-500">{tag}</p>
            </div>
            <div className="bg-black text-white rounded-full p-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
            </div>
        </div>
    </div>
    {/* Decorative sticker */}
    <div className="absolute -top-3 -right-3 bg-yellow-400 text-xs font-bold border-2 border-black px-2 py-1 rounded-full hidden group-hover:block animate-pulse shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
        WATCH NOW!
    </div>
  </a>
);

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 bg-pink-50 border-t-4 border-black relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundPosition: '0 0, 10px 10px', backgroundSize: '20px 20px' }}></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                <div>
                    <h2 className="font-display text-5xl md:text-7xl text-black drop-shadow-[4px_4px_0px_#fff]">
                        RECENT<br/>DROPS
                    </h2>
                </div>
                <div className="bg-white border-2 border-black p-4 max-w-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <p className="font-body text-sm">
                        Dive into our latest tutorials. From million-view viral shorts to advanced coding agents.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 p-4">
                <GalleryItem 
                    src="https://picsum.photos/600/600?random=10" 
                    title="Vibe Coding 2025" 
                    tag="OpenAI DevDay Recap"
                    rotation="rotate-1"
                    link="https://youtu.be/L-lNLUdR-Gg?si=SQxXELMjz03s0wwq"
                />
                <GalleryItem 
                    src="https://picsum.photos/600/600?random=11" 
                    title="Viral Chef Shorts" 
                    tag="Cooking Animals AI"
                    rotation="-rotate-2"
                    link="https://youtu.be/0J9FrjJULNA?si=9CJ3CcjtwWvWRiPX"
                />
                <GalleryItem 
                    src="https://picsum.photos/600/600?random=12" 
                    title="Consistent Chars" 
                    tag="MidJourney CREF"
                    rotation="rotate-2"
                    link="https://youtu.be/yI4wXDQaDgk?si=1HLXtxhTUKuY9jRR"
                />
                 <GalleryItem 
                    src="https://picsum.photos/600/600?random=13" 
                    title="AI Lookbook" 
                    tag="Virtual Fashion"
                    rotation="-rotate-1"
                    link="https://youtu.be/xT8fWQqeB1A?si=xnybbvQeuoh-GMm4"
                />
                 <GalleryItem 
                    src="https://picsum.photos/600/600?random=14" 
                    title="Dream Machine" 
                    tag="Luma AI Video"
                    rotation="rotate-3"
                    link="https://www.youtube.com/@AI-vibe-studio"
                />
                 <a href="https://www.youtube.com/@AI-vibe-studio" target="_blank" rel="noreferrer" className="relative flex items-center justify-center p-8 bg-black border-4 border-black group cursor-pointer overflow-hidden transform -rotate-1 hover:rotate-0 transition-transform hover:bg-gray-900">
                    <div className="absolute inset-0 bg-pink-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
                    <div className="text-center">
                        <h3 className="font-display text-4xl text-white mb-2">VIEW ALL</h3>
                        <p className="font-mono text-cyan-300">on YouTube Channel</p>
                        <div className="mt-4 inline-block border-2 border-white rounded-full p-2 group-hover:bg-white group-hover:text-black transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </div>
                    </div>
                 </a>
            </div>
        </div>
    </section>
  );
}