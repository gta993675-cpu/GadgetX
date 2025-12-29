
import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';

export const DownloadZipBtn: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleDownload = () => {
    setLoading(true);
    // Simulate generation and zipping
    setTimeout(() => {
      setLoading(false);
      alert("Template generation complete! In a real production environment, this would initiate a .zip download containing the Shopify liquid files or React source. For this demo, we've simulated the process.");
    }, 2000);
  };

  return (
    <button 
      onClick={handleDownload}
      disabled={loading}
      className="bg-purple-600 hover:bg-purple-500 text-white font-black py-4 px-6 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all flex items-center gap-3 group border border-purple-400/20"
    >
      {loading ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
      )}
      <div className="text-left">
        <p className="text-xs font-bold uppercase tracking-widest opacity-70">Shopify Template</p>
        <p className="text-sm">Download ZIP</p>
      </div>
    </button>
  );
};
