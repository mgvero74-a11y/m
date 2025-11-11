import React, { useState, useEffect } from 'react';
import { LogoIcon, MenuIcon, XIcon } from './Icons';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = (
    <>
      <a href="#" className="text-slate-300 hover:text-sky-400 transition-colors">Home</a>
      <a href="#" className="text-slate-300 hover:text-sky-400 transition-colors">About</a>
      <a href="#" className="text-slate-300 hover:text-sky-400 transition-colors">Services</a>
      <a href="#" className="text-slate-300 hover:text-sky-400 transition-colors">Contact</a>
    </>
  );

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${hasScrolled ? 'bg-slate-900/80 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="flex items-center gap-3 group">
            <LogoIcon className="h-8 w-8 text-sky-400 group-hover:animate-subtle-pulse transition-transform" />
            <span className="text-2xl font-bold text-white">ProjectX</span>
          </a>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks}
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-sky-500/50">
              Get Started
            </button>
          </div>
          <button className="md:hidden text-slate-300 hover:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu">
            <MenuIcon className="w-7 h-7" />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-lg md:hidden transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}>
        <div className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-slate-900 shadow-2xl transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-6 border-b border-slate-800">
                <span className="text-xl font-bold text-white">ProjectX</span>
                <button onClick={() => setIsMenuOpen(false)} className="text-slate-400 hover:text-white" aria-label="Close menu">
                    <XIcon className="w-7 h-7" />
                </button>
            </div>
            <div className="flex flex-col p-6 space-y-6">
                {navLinks}
                <button className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 px-5 rounded-lg transition-colors">
                    Get Started
                </button>
            </div>
        </div>
      </div>
    </>
  );
};

export default Header;