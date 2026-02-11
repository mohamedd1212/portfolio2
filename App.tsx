
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

const App: React.FC = () => {
  useEffect(() => {
    // Basic Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeIn');
          entry.target.classList.remove('opacity-0');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-indigo-500/30 selection:text-indigo-200">
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="scroll-animate opacity-0 transition-opacity duration-1000">
          <About />
        </div>
        
        <div className="scroll-animate opacity-0 transition-opacity duration-1000">
          <Skills />
        </div>
        
        <div className="scroll-animate opacity-0 transition-opacity duration-1000">
          <Projects />
        </div>
        
        <div className="scroll-animate opacity-0 transition-opacity duration-1000">
          <Contact />
        </div>
      </main>

      <footer className="py-12 border-t border-white/5 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold mb-2">M<span className="gradient-text">S</span></p>
            <p className="text-gray-500 text-sm">© 2026 Mohamed Shaban. All rights reserved.</p>
          </div>
          
          <div className="flex gap-8">
            <a href="#home" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Home</a>
            <a href="#projects" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Projects</a>
            <a href="#contact" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Hire Me</a>
          </div>

          <p className="text-xs text-gray-600 font-medium">Built with React & Tailwind</p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
