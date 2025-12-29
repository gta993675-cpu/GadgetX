
import React from 'react';
import { PlayCircle, Camera, Rss, Zap } from 'lucide-react';

export const FeaturedOn: React.FC = () => {
  return (
    <section className="py-12 border-t border-b border-white/5 bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-xs font-bold text-slate-500 tracking-[0.2em] uppercase mb-10">Featured On</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 opacity-40 grayscale hover:grayscale-0 transition-all">
          <div className="flex items-center justify-center gap-2">
            <PlayCircle className="w-6 h-6" />
            <span className="text-xl font-bold">TikTok</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Camera className="w-6 h-6" />
            <span className="text-xl font-bold">Instagram</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Zap className="w-6 h-6" />
            <span className="text-xl font-bold">TechCrunch</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Rss className="w-6 h-6" />
            <span className="text-xl font-bold">Wired</span>
          </div>
        </div>
      </div>
    </section>
  );
};
