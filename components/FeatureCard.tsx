import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  colorClass: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, colorClass }) => {
  return (
    <div className={`bg-slate-800/50 border border-slate-700 rounded-xl p-8 h-full transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${colorClass}`}>
      <div className="mb-5 bg-slate-900/50 w-16 h-16 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
};

export default FeatureCard;