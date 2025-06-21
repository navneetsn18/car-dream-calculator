
import React from 'react';

const BackgroundGrid = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main background - switches based on theme */}
      <div className="absolute inset-0 bg-slate-900 dark:bg-slate-900 light:bg-slate-50 transition-colors duration-300" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-30 dark:opacity-30 light:opacity-20 transition-opacity duration-300"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Animated orbs */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/15 to-cyan-500/15 dark:from-blue-500/15 dark:to-cyan-500/15 light:from-blue-500/8 light:to-cyan-500/8 rounded-full blur-3xl animate-pulse transition-all duration-300" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/15 to-pink-500/15 dark:from-purple-500/15 dark:to-pink-500/15 light:from-purple-500/8 light:to-pink-500/8 rounded-full blur-3xl animate-pulse delay-1000 transition-all duration-300" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-500/12 to-blue-500/12 dark:from-indigo-500/12 dark:to-blue-500/12 light:from-indigo-500/6 light:to-blue-500/6 rounded-full blur-2xl animate-pulse delay-500 transition-all duration-300" />
      </div>
      
      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-5 dark:opacity-5 light:opacity-8 mix-blend-overlay transition-opacity duration-300"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
};

export default BackgroundGrid;
