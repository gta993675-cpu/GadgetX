
import React from 'react';
import { Send } from 'lucide-react';

export const Newsletter: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <div className="relative bg-gradient-to-br from-[#1a1625] to-[#0d0b14] border border-white/5 rounded-[3rem] p-12 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-600/20 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-pink-600/10 blur-3xl rounded-full"></div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Get the Hottest <span className="text-purple-500">TikTok Gadgets</span> First
            </h2>
            <p className="text-slate-400 text-lg">
              Join 10,000+ trendsetters. No spam, just viral hits delivered to your inbox.
            </p>
          </div>

          <div className="max-w-md mx-auto lg:mr-0 w-full">
            <form className="relative flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-slate-900 border border-slate-700/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-purple-500 transition-all text-white"
              />
              <button className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 group">
                Subscribe
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
            <p className="text-[10px] text-slate-500 mt-4 text-center lg:text-left">
              Unsubscribe at any time. Read our <span className="underline cursor-pointer">Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
