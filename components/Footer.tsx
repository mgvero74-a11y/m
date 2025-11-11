import React from 'react';
import { LogoIcon, TwitterIcon, GithubIcon, LinkedinIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900/50 border-t border-slate-800">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-7 w-7 text-sky-400" />
            <span className="text-xl font-bold text-white">ProjectX</span>
          </div>
          <p className="text-slate-400 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} ProjectX, Inc. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="Twitter">
                <TwitterIcon className="w-6 h-6" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="GitHub">
                <GithubIcon className="w-6 h-6" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <LinkedinIcon className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;