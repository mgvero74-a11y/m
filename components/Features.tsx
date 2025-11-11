import React from 'react';
import FeatureCard from './FeatureCard';
import { RocketIcon, CodeIcon, ShieldIcon } from './Icons';

const featuresData = [
  {
    icon: <RocketIcon className="h-10 w-10 text-sky-400" />,
    title: 'Lightning Fast',
    description: 'Experience unparalleled speed and performance. Our infrastructure is optimized for minimal latency and maximum throughput.',
    colorClass: 'hover:border-sky-500/50 hover:shadow-sky-500/10'
  },
  {
    icon: <CodeIcon className="h-10 w-10 text-fuchsia-400" />,
    title: 'Developer Friendly',
    description: 'With a clean API and comprehensive documentation, integrating our services into your workflow is a breeze.',
    colorClass: 'hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/10'
  },
  {
    icon: <ShieldIcon className="h-10 w-10 text-emerald-400" />,
    title: 'Rock-Solid Security',
    description: 'Your data is protected with industry-leading security protocols, ensuring privacy and compliance at every step.',
    colorClass: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10'
  },
];

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Why Choose Us?</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            We provide the tools you need to succeed, with a focus on performance, usability, and security.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
             <div key={index} className="animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 200}ms`}}>
                <FeatureCard 
                    icon={feature.icon} 
                    title={feature.title} 
                    description={feature.description}
                    colorClass={feature.colorClass} 
                />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;