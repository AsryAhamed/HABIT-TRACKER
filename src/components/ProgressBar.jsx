import React from 'react';

export const ProgressBar = ({ current, goal }) => {
  const percentage = Math.min((current / goal) * 100, 100);
  
  return (
    <div className="w-full bg-slate-200 rounded-full h-2.5 mt-2">
      <div 
        className="bg-brand-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};