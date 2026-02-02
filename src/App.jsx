import React, { useState, useEffect } from 'react';
import { HabitItem } from './components/HabitItem';
import { AddHabitForm } from './components/AddHabitForm';
import { getTodayStr } from './utils/dateUtils';
import { LayoutDashboard } from 'lucide-react';

function App() {
  // Initialize state from Local Storage
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to Local Storage whenever habits change
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = ({ name, goal, category }) => {
    const newHabit = {
      id: crypto.randomUUID(),
      name,
      goal,
      category,
      completedDates: []
    };
    setHabits([newHabit, ...habits]);
  };

  const toggleHabit = (id) => {
    const today = getTodayStr();
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const isCompleted = habit.completedDates.includes(today);
        return {
          ...habit,
          completedDates: isCompleted
            ? habit.completedDates.filter(d => d !== today) // Remove today
            : [...habit.completedDates, today] // Add today
        };
      }
      return habit;
    }));
  };

  const deleteHabit = (id) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      setHabits(habits.filter(h => h.id !== id));
    }
  };

  // Helper calculation for global summary
  const totalToday = habits.length;
  const completedToday = habits.filter(h => h.completedDates.includes(getTodayStr())).length;
  const progressPercent = totalToday === 0 ? 0 : Math.round((completedToday / totalToday) * 100);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Header Section */}
        <header className="mb-8 text-center sm:text-left sm:flex sm:justify-between sm:items-end">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
              <LayoutDashboard className="text-brand-600" size={32} />
              Habit Tracker
            </h1>
            <p className="text-slate-500 mt-2">Build better habits, one day at a time.</p>
          </div>
          
          <div className="mt-4 sm:mt-0 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-100">
            <span className="text-sm text-slate-500">Daily Progress</span>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-brand-600">{progressPercent}%</span>
              <span className="text-sm text-slate-400 mb-1">done</span>
            </div>
          </div>
        </header>

        {/* Input Form */}
        <AddHabitForm onAdd={addHabit} />

        {/* Habit List */}
        <div className="space-y-4">
          {habits.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
              <p className="text-slate-400 text-lg">No habits tracked yet.</p>
              <p className="text-slate-400 text-sm">Add one above to get started!</p>
            </div>
          ) : (
            habits.map(habit => (
              <HabitItem 
                key={habit.id} 
                habit={habit} 
                onToggle={toggleHabit} 
                onDelete={deleteHabit}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;