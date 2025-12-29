
import React from 'react';
import { ArrowRight, Play, CheckCircle2, TrendingUp, Star } from 'lucide-react';

interface HeroProps {
  navigateTo: (page: 'home' | 'product') => void;
}

export const Hero: React.FC<HeroProps> = ({ navigateTo }) => {
  return (
    <section className="relative overflow-hidden py-12 lg:py-24">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-pink-600/10 blur-[100px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-10 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20">
            <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span>
            <span className="text-xs font-bold text-purple-400 tracking-wider uppercase">Viral on TikTok</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
            TikTok <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-500 to-pink-500">Trending</span> Gadgets You'll Love
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 font-medium">
            Don't scroll past the next big thing. Discover the viral tech everyone is talking about. <span className="text-white">Free shipping on all orders over $50.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button 
              onClick={() => navigateTo('product')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] group"
            >
              Shop TikTok Gadgets
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 border border-slate-700/50 hover:bg-slate-800 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
              <Play className="w-5 h-5 fill-white" />
              Watch Demo
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/100/100?random=${i}`} 
                  className="w-10 h-10 rounded-full border-2 border-[#0d0b14] object-cover" 
                  alt="Customer" 
                />
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />)}
              </div>
              <p className="text-sm font-bold"><span className="text-purple-400">12k+</span> Happy Customers</p>
            </div>
          </div>
        </div>

        <div className="relative group cursor-pointer" onClick={() => navigateTo('product')}>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative bg-[#1a1625] border border-white/5 rounded-[2.5rem] p-4 shadow-2xl overflow-hidden aspect-[4/3]">
            <img 
              src="https://picsum.photos/800/600?tech" 
              alt="Cyber Watch X1" 
              className="w-full h-full object-cover rounded-[2rem]"
            />
            {/* Float Card */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[85%] bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm font-bold">CyberDog Speaker</p>
                  <p className="text-xs text-slate-400">Recently bought by 24 people</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-purple-400 font-black">$129</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
