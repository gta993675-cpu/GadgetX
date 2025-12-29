
import React, { useState } from 'react';
import { Star, ChevronRight, Minus, Plus, ShoppingCart, ShieldCheck, Truck, RefreshCw, ChevronDown, Heart } from 'lucide-react';
import { ProductPlaceholder } from './ProductPlaceholder';

interface ProductPageProps {
  onBack: () => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({ onBack }) => {
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  const images = [
    "https://picsum.photos/800/800?glasses-1",
    "https://picsum.photos/800/800?glasses-2",
    "https://picsum.photos/800/800?glasses-3",
  ];

  return (
    <div className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest mb-12">
          <span className="hover:text-white cursor-pointer" onClick={onBack}>Home</span>
          <ChevronRight className="w-3 h-3" />
          <span className="hover:text-white cursor-pointer">Wearables</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white">LED Tech Glasses</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-slate-900 border border-white/5 group">
               <img 
                 src={images[activeImg]} 
                 alt="Product Main" 
                 className="w-full h-full object-cover" 
               />
               <div className="absolute top-6 left-6 px-4 py-1.5 bg-purple-600 rounded-full text-xs font-black tracking-widest uppercase">
                 #1 Best Seller
               </div>
               <button className="absolute top-6 right-6 p-3 bg-black/40 backdrop-blur-md rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                 <Heart className="w-5 h-5" />
               </button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImg === i ? 'border-purple-500' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
              <div className="aspect-square rounded-2xl bg-slate-900 flex items-center justify-center opacity-60 border-2 border-transparent">
                 <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
                 </div>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                   {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />)}
                </div>
                <span className="text-sm font-bold text-slate-400">4.8 (1,245 Reviews)</span>
              </div>
              <h1 className="text-5xl font-black leading-tight">Ultra-Luminous LED Tech Glasses</h1>
              <div className="flex items-end gap-6">
                 <div className="space-y-1">
                    <span className="text-4xl font-black text-purple-400">$29.99</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg text-slate-500 line-through font-medium">$59.99</span>
                      <span className="bg-purple-600/20 text-purple-400 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter">Save 50%</span>
                    </div>
                 </div>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-400 animate-pulse bg-purple-500/10 px-3 py-1.5 rounded-full border border-purple-500/20">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                Sale ends in 04:23:55
              </div>
            </div>

            <div className="space-y-4 py-8 border-t border-b border-white/5">
              <div className="flex items-center gap-3 text-sm font-medium">
                <div className="w-6 h-6 flex items-center justify-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div></div>
                <span className="text-slate-400">TikTok Viral Sensation - As seen on your FYP</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-medium">
                <div className="w-6 h-6 flex items-center justify-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div></div>
                <span className="text-slate-400">Easy USB-C Charging - 8 hour battery life</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-medium">
                <div className="w-6 h-6 flex items-center justify-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div></div>
                <span className="text-slate-400">Shatterproof Material - High quality acrylic</span>
              </div>
            </div>

            <div className="space-y-6">
               <div className="flex items-center gap-4">
                  <div className="flex items-center bg-slate-900 border border-slate-700/50 rounded-2xl px-4 py-2">
                    <button onClick={() => setQuantity(Math.max(1, quantity-1))} className="p-2 hover:text-purple-400"><Minus className="w-4 h-4" /></button>
                    <span className="w-12 text-center font-bold">{quantity}</span>
                    <button onClick={() => setQuantity(quantity+1)} className="p-2 hover:text-purple-400"><Plus className="w-4 h-4" /></button>
                  </div>
                  <div className="text-xs font-bold text-red-400 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-400 rounded-full animate-ping"></div>
                    Only 12 items left in stock!
                  </div>
               </div>

               <div className="flex flex-col gap-3">
                  <button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 py-5 rounded-[1.25rem] font-black text-lg shadow-xl shadow-purple-900/20 transition-all flex items-center justify-center gap-2 group">
                    BUY NOW - SAVE 50%
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="w-full bg-slate-900 border border-slate-700/50 hover:bg-slate-800 py-5 rounded-[1.25rem] font-black text-lg transition-all flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    ADD TO CART
                  </button>
               </div>

               <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center"><Truck className="w-5 h-5 text-purple-500" /></div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Free Shipping</span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center"><RefreshCw className="w-5 h-5 text-purple-500" /></div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">30-Day Returns</span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-purple-500" /></div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Secure Payment</span>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-32 max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {['How long does shipping take?', 'What is the return policy?', 'Is there a warranty?'].map((q, i) => (
              <div key={i} className="bg-[#1a1625] border border-white/5 rounded-2xl p-6 flex items-center justify-between cursor-pointer hover:border-purple-500/30 transition-all group">
                <span className="font-bold">{q}</span>
                <ChevronDown className="w-5 h-5 text-slate-500 group-hover:text-purple-500 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Similar Items */}
        <div className="mt-32">
          <h2 className="text-3xl font-black mb-12">People also bought</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductPlaceholder onClick={() => {}} />
            <ProductPlaceholder onClick={() => {}} delay={100} />
            <ProductPlaceholder onClick={() => {}} delay={200} />
            <ProductPlaceholder onClick={() => {}} delay={300} />
          </div>
        </div>
      </div>

      {/* Floating Price Tracker */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-[90%] sm:max-w-md bg-purple-600 p-4 rounded-2xl shadow-2xl flex items-center justify-between animate-in slide-in-from-bottom-24">
         <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6 text-white" />
            <p className="font-black text-lg">$29.99 - Add to Cart</p>
         </div>
         <button className="bg-white text-purple-600 px-4 py-2 rounded-xl font-black text-sm hover:bg-slate-100 transition-all">
            GO
         </button>
      </div>
    </div>
  );
};
