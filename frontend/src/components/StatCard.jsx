import React from 'react';

const StatCard = ({ icon, label, value, gradient, delay = 0 }) => {
  return (
    <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: `${delay}s` }}>
      <div className="flex items-center justify-between mb-3">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-glow ${gradient || 'bg-gradient-main'}`}>
          {icon}
        </div>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="text-2xl font-extrabold mt-1">{value}</p>
    </div>
  );
};

export default StatCard;
