import React from 'react';
import { Check, Trash2, Trophy, Flame } from 'lucide-react';
import { ProgressBar } from './ProgressBar';
import { calculateStreak, getWeeklyProgress, getTodayStr } from '../utils/dateUtils';
import clsx from 'clsx';

export const HabitItem = ({ habit, onToggle, onDelete }) => {
  const today = getTodayStr();
  const isCompletedToday = habit.completedDates.includes(today);
  const streak = calculateStreak(habit.completedDates);
  const weeklyData = getWeeklyProgress(habit.completedDates);
  const completedThisWeek = weeklyData.filter(d => d.isCompleted).length;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className={clsx(
              "px-2 py-0.5 text-xs rounded-full font-medium",
              habit.category === 'Health' ? "bg-green-100 text-green-700" :
              habit.category === 'Learning' ? "bg-purple-100 text-purple-700" :
              "bg-slate-100 text-slate-700"
            )}>
              {habit.category}
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-800 mt-1">{habit.name}</h3>
        </div>
        
        <button 
          onClick={() => onDelete(habit.id)}
          className="text-slate-400 hover:text-red-500 transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
           {/* Main Toggle Button */}
          <button
            onClick={() => onToggle(habit.id)}
            className={clsx(
              "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300",
              isCompletedToday 
                ? "bg-brand-500 text-white shadow-lg shadow-brand-200 scale-105" 
                : "bg-slate-100 text-slate-300 hover:bg-slate-200"
            )}
          >
            <Check size={24} strokeWidth={3} />
          </button>
          
          <div className="text-sm">
            <p className="text-slate-500">Today</p>
            <p className={clsx("font-semibold", isCompletedToday ? "text-brand-600" : "text-slate-400")}>
              {isCompletedToday ? "Completed" : "Pending"}
            </p>
          </div>
        </div>

        {/* Streak Badge */}
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1 text-orange-500 font-bold">
            <Flame size={20} fill="currentColor" />
            <span>{streak} Day Streak</span>
          </div>
        </div>
      </div>

      {/* Weekly Visualizer */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>Weekly Progress</span>
          <span>{completedThisWeek} / {habit.goal} days</span>
        </div>
        <ProgressBar current={completedThisWeek} goal={habit.goal} />
        
        <div className="flex justify-between mt-3">
          {weeklyData.map((day) => (
            <div key={day.date} className="flex flex-col items-center gap-1">
              <span className={clsx("text-xs", day.isToday ? "font-bold text-brand-600" : "text-slate-400")}>
                {day.dayName[0]}
              </span>
              <div className={clsx(
                "w-2 h-2 rounded-full",
                day.isCompleted ? "bg-brand-500" : "bg-slate-200"
              )} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};