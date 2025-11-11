import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-slate-900 z-10 [mask-image:linear-gradient(to_bottom,transparent,black_40%)]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] sm:w-[150%] sm:h-[150%] bg-gradient-to-tr from-sky-900/50 via-slate-900 to-fuchsia-900/50 animate-[spin_30s_linear_infinite]"></div>

        <div className="container mx-auto px-6 py-24 md:py-32 lg:py-48 text-center relative z-20">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-4 animate-fade-in-up [animation-delay:200ms] opacity-0">
                Build the Future, <br className="md:hidden" /> <span className="text-sky-400">Today</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8 animate-fade-in-up [animation-delay:400ms] opacity-0">
                Empower your ideas with our cutting-edge platform. A seamless experience from development to deployment, designed for modern creators.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-fade-in-up [animation-delay:600ms] opacity-0">
                <button className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl shadow-sky-500/20 hover:shadow-sky-400/30">
                    Start Building
                </button>
                <button className="w-full sm:w-auto bg-slate-700/50 backdrop-blur-sm border border-slate-600 hover:bg-slate-700 hover:border-slate-500 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105">
                    Learn More
                </button>
            </div>
        </div>
    </section>
  );
};

export default Hero;