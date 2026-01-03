import React from 'react';

const tools = [
  "ChatGPT", "MidJourney", "Stable Diffusion", "ComfyUI", "RunwayML", "DALL-E 3", "Claude", "Gemini", "Llama 3", "ControlNet"
];

export default function ToolsMarquee() {
  return (
    <div className="w-full bg-black border-b-4 border-black overflow-hidden py-4 sm:py-6">
      <div className="relative w-full flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 sm:gap-24">
          {/* Repeat list twice to create seamless loop */}
          {[...tools, ...tools, ...tools].map((tool, index) => (
            <div key={index} className="flex items-center gap-4 group">
                <span className="text-2xl sm:text-4xl font-display text-white uppercase tracking-tighter group-hover:text-pink-500 transition-colors cursor-default">
                    {tool}
                </span>
                <span className="text-yellow-400 text-2xl sm:text-4xl">★</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}