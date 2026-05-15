import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProfile, getTotalSaved, getLogs } from '../utils/storage';

const Dashboard = () => {
  const [profile, setProfile] = useState(getProfile());
  const [totalSaved, setTotalSaved] = useState(getTotalSaved());
  const [todaySaved, setTodaySaved] = useState(0);
  const [logs, setLogs] = useState(getLogs());

  useEffect(() => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const todayLogs = logs.filter(log => log.date === today);
    const todayTotal = todayLogs.reduce((acc, log) => acc + log.amount, 0);
    setTodaySaved(todayTotal);
  }, [logs]);

  const tankCapacity = profile.tankCapacity || 1000;
  const currentLevel = (totalSaved % tankCapacity);
  const fillPercentage = Math.min(Math.round((currentLevel / tankCapacity) * 100), 100);
  const daysRemaining = Math.floor(currentLevel / 200); // Assuming 200L/day usage

  return (
    <div className="px-margin py-lg space-y-lg pb-32">
      {/* Dashboard Welcome Section */}
      <section className="space-y-xs">
        <h1 className="font-headline-lg text-headline-lg text-on-surface">Hello, Guardian</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Your conservation journey is flourishing today.</p>
      </section>

      {/* Central Water Tank Progress Visualizer */}
      <section className="relative bg-surface-container-lowest rounded-3xl p-lg liquid-card border border-outline-variant overflow-hidden">
        <div className="flex flex-col items-center gap-md">
          <span className="font-label-lg text-label-lg text-primary uppercase tracking-widest">Storage Status</span>
          
          {/* Tank Visualizer */}
          <div className="relative w-48 h-64 border-4 border-surface-container-high rounded-[2.5rem] p-1.5 bg-surface-container-low overflow-hidden">
            <div 
              className="absolute bottom-0 left-0 right-0 w-full bg-gradient-to-t from-primary-container to-tertiary-container rounded-b-[2rem] opacity-90 transition-all duration-1000 ease-in-out"
              style={{ height: `${fillPercentage}%` }}
            >
              <div className="absolute -top-4 left-0 right-0 h-8 water-wave"></div>
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full">
              <span className="font-headline-lg text-[40px] text-on-primary-container drop-shadow-md">{fillPercentage}%</span>
              <span className="font-label-md text-label-md text-on-primary-container/80">Full Tank</span>
            </div>
          </div>

          <div className="text-center">
            <p className="font-headline-sm text-headline-sm text-on-surface">{Math.round(currentLevel)} Liters Stored</p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {daysRemaining > 0 ? `Estimated ${daysRemaining} days of household supply remaining` : 'Tank is almost empty. Conserve water!'}
            </p>
          </div>
        </div>
      </section>

      {/* Bento Grid Metrics */}
      <section className="grid grid-cols-2 gap-gutter">
        {/* Liters Saved Today */}
        <div className="col-span-1 bg-surface-container-low p-md rounded-2xl border border-outline-variant liquid-card space-y-sm">
          <div className="flex items-center gap-2 text-secondary">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
            <span className="font-label-md text-label-md uppercase font-bold">Today</span>
          </div>
          <div className="space-y-0">
            <h3 className="font-headline-md text-headline-md text-on-surface">{todaySaved}L</h3>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Liters Saved Today</p>
          </div>
        </div>

        {/* Total Water Saved */}
        <div className="col-span-1 bg-surface-container-low p-md rounded-2xl border border-outline-variant liquid-card space-y-sm">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>opacity</span>
            <span className="font-label-md text-label-md uppercase font-bold">Lifetime</span>
          </div>
          <div className="space-y-0">
            <h3 className="font-headline-md text-headline-md text-on-surface">{(totalSaved / 1000).toFixed(1)}kL</h3>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Total Water Saved</p>
          </div>
        </div>

        {/* Resilience Score */}
        <div className="col-span-2 bg-gradient-to-br from-secondary-container to-secondary-fixed-dim p-md rounded-2xl border border-secondary/20 flex items-center justify-between">
          <div className="space-y-xs">
            <p className="font-label-md text-label-md text-on-secondary-container uppercase font-bold">Resilience Score</p>
            <h3 className="font-headline-md text-headline-md text-on-secondary-container">Household Water Days: {daysRemaining + 8}</h3>
            <p className="font-body-sm text-body-sm text-on-secondary-container/80">You're 20% more efficient than last month.</p>
          </div>
          <div className="p-3 bg-white/40 rounded-full">
            <span className="material-symbols-outlined text-on-secondary-container">temp_preferences_eco</span>
          </div>
        </div>
      </section>

      {/* Dynamic Conservation Tip */}
      <section className="bg-tertiary-container text-on-primary-container p-lg rounded-3xl liquid-card flex items-start gap-md">
        <span className="material-symbols-outlined bg-white/20 p-2 rounded-xl">lightbulb</span>
        <div className="space-y-xs">
          <h4 className="font-label-lg text-label-lg font-bold">Daily Tip</h4>
          <p className="font-body-md text-body-md">Watering your garden during the early morning hours reduces evaporation by up to 30%.</p>
        </div>
      </section>

      {/* Image Decoration */}
      <div className="w-full h-48 rounded-3xl overflow-hidden shadow-sm border border-outline-variant">
        <img 
          alt="Sustainability" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl2N805O-bhZA9Rc1-aZY3X8_CsObb-yqlsp8pQ2vg3aOKkjUPCv_YEUY3XXP5vYy9_3Mt_7oIwdIYScLrR9yoNIAMLHEZglEqC8yHuSeizZtUS5hCk2m-xJxSZQ9S42owJMwWZJPZ2EdSk8NNxIm_k9smwBefVndjdXWvfinbpQgwkBUwwhefgsfrhRgZK5FdYhIC-vJnDrHb49w5jvl3yXvdf8Yt4DOGZVqEWz3Lzh8gMKAd8BywpKvQ6NUHJB6a5brxRrtpZqU"
        />
      </div>

      {/* Contextual FAB for Add */}
      <Link to="/add" className="fixed bottom-24 right-6 w-14 h-14 bg-primary-container text-on-primary-container rounded-2xl shadow-xl flex items-center justify-center active:scale-90 transition-transform z-40">
        <span className="material-symbols-outlined text-[28px]">add</span>
      </Link>
    </div>
  );
};

export default Dashboard;
