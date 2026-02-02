import React, { useState } from 'react';
import { Plus } from 'lucide-react';

export const AddHabitForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(5); // Default 5 days/week
  const [category, setCategory] = useState('General');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({ name, goal, category });
    setName('');
    setGoal(5);
    setCategory('General');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
      <h2 className="text-lg font-semibold mb-4 text-slate-800">Add New Habit</h2>
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Habit Name (e.g., Read 30 mins)"
          className="flex-1 p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border border-slate-300 rounded-lg bg-white"
        >
          <option value="General">General</option>
          <option value="Health">Health</option>
          <option value="Learning">Learning</option>
          <option value="Mindfulness">Mindfulness</option>
        </select>

        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Goal:</span>
          <input
            type="number"
            min="1"
            max="7"
            value={goal}
            onChange={(e) => setGoal(Number(e.target.value))}
            className="w-16 p-2 border border-slate-300 rounded-lg"
          />
          <span className="text-sm text-slate-500">/week</span>
        </div>

        <button 
          type="submit" 
          className="bg-brand-600 text-white px-6 py-2 rounded-lg hover:bg-brand-700 transition-colors flex items-center justify-center gap-2 font-medium"
        >
          <Plus size={18} /> Add
        </button>
      </div>
    </form>
  );
};