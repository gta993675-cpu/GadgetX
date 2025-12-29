
import React from 'react';
import { Plus, Star, Heart } from 'lucide-react';

interface ProductPlaceholderProps {
  onClick: () => void;
  delay?: number;
}

export const ProductPlaceholder: React.FC<ProductPlaceholderProps> = ({ onClick, delay = 0 }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative bg-[#1a1625] rounded-[2rem] p-4 border border-white/5 hover:border-purple-500/30 transition-all cursor-pointer animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-900 mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform">
        <img 
          src={`https://picsum.photos/400/400?random=${Math.random()}`} 
          alt="Product Placeholder" 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        />
        <div className="absolute top-3 right-3 z-10">
          <button className="p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
            <Heart className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-[2px]">
          <div className="bg-white text-black p-4 rounded-full shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform">
            <Plus className="w-6 h-6" />
          </div>
        </div>
        <div className="absolute top-3 left-3 px-3 py-1 bg-purple-600 rounded-full text-[10px] font-black tracking-widest uppercase">
          Best Seller
        </div>
      </div>

      <div className="space-y-1 px-1">
        <div className="flex items-center gap-1 mb-1">
          {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />)}
          <span className="text-[10px] text-slate-500 ml-1 font-bold">1.2k+ reviews</span>
        </div>
        <h3 className="text-lg font-bold group-hover:text-purple-400 transition-colors">Ultra-Luminous LED Tech Glasses</h3>
        <div className="flex items-center gap-3">
          <span className="text-xl font-black text-purple-400">$29.99</span>
          <span className="text-sm text-slate-500 line-through font-medium">$59.99</span>
        </div>
      </div>
    </div>
  );
};
