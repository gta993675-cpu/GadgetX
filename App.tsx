
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedOn } from './components/FeaturedOn';
import { StatsSection } from './components/StatsSection';
import { Features } from './components/Features';
import { WhyUs } from './components/WhyUs';
import { ProductPlaceholder } from './components/ProductPlaceholder';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { ProductPage } from './components/ProductPage';
import { DownloadZipBtn } from './components/DownloadZipBtn';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'product'>('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: 'home' | 'product') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0d0b14] text-white selection:bg-purple-500/30 selection:text-purple-200">
      <Navbar scrolled={scrolled} navigateTo={navigateTo} />
      
      {currentPage === 'home' ? (
        <main className="pt-20">
          <Hero navigateTo={navigateTo} />
          <FeaturedOn />
          <StatsSection />
          
          <section id="shop" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <span className="text-purple-500 font-bold tracking-wider uppercase text-sm">Our Catalog</span>
                <h2 className="text-4xl md:text-5xl font-black mt-2">New Viral <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Drops</span></h2>
              </div>
              <p className="text-slate-400 max-w-md text-lg">
                We've hand-picked the internet's most trending tech. Ready for you to sell and scale.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <ProductPlaceholder onClick={() => navigateTo('product')} />
              <ProductPlaceholder onClick={() => navigateTo('product')} delay={100} />
              <ProductPlaceholder onClick={() => navigateTo('product')} delay={200} />
              <ProductPlaceholder onClick={() => navigateTo('product')} delay={300} />
              <ProductPlaceholder onClick={() => navigateTo('product')} delay={400} />
              <ProductPlaceholder onClick={() => navigateTo('product')} delay={500} />
              <ProductPlaceholder onClick={() => navigateTo('product')} delay={600} />
              <ProductPlaceholder onClick={() => navigateTo('product')} delay={700} />
            </div>
          </section>

          <WhyUs />
          <Features />
          <Newsletter />
        </main>
      ) : (
        <ProductPage onBack={() => navigateTo('home')} />
      )}

      <Footer />
      
      {/* Floating Download Button for the template */}
      <div className="fixed bottom-8 right-8 z-50">
        <DownloadZipBtn />
      </div>
    </div>
  );
};

export default App;
