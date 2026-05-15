import React, { useState, useEffect } from 'react';
import { getProfile, addLog } from '../utils/storage';

const RainfallEntry = () => {
  const [rainfall, setRainfall] = useState('');
  const [waterCollected, setWaterCollected] = useState(0);
  const [profile, setProfile] = useState(getProfile());

  useEffect(() => {
    const amount = (parseFloat(rainfall) || 0) * profile.roofArea * (profile.runoff || 0.8);
    setWaterCollected(amount.toFixed(1));
  }, [rainfall, profile]);

  const handleSave = () => {
    if (!rainfall || rainfall <= 0) return;
    
    const amount = parseFloat(waterCollected);
    const newLog = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      rainfall: parseFloat(rainfall),
      amount: amount,
      type: amount > 300 ? 'Storm' : amount > 100 ? 'Heavy Rain' : 'Light Shower',
      icon: amount > 300 ? 'thunderstorm' : amount > 100 ? 'cloudy_snowing' : 'rainy'
    };
    
    addLog(newLog);
    setRainfall('');
    alert('Rainfall logged successfully!');
  };

  return (
    <main className="max-w-md mx-auto px-margin mt-lg pb-24">
      {/* Hero Section */}
      <div className="relative w-full h-40 rounded-xl overflow-hidden mb-lg shadow-sm">
        <img 
          alt="Rain on leaves" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4o08Nqvwe6wEPXjoElGGag6Y2NLi_xTzl2ZWuGr865QML7bfwFj6VXQ5JWZK7hjf06RkNnrlSN1Gn0AN5jsi-xgUyp7bCAlBhgsrSCgGciq6I-POh-aROHsa7Tzi-8z0aEfr7iwTiPuOoSXoClvRtknYe2LYR-BZXkin456tOPkcl2AdMdaKYwbmUjZ8-C6t1UuMgnZXoKr_9ZJQd5McelM_u6PmfWeuNqIBNjVZdi1tH53ECwK2edxXdfnmrXLTq_HvzSUyaCCQ"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-md">
          <div>
            <h2 className="font-headline-sm text-white">Log Today's Rainfall</h2>
            <p className="font-body-sm text-white/80">Every drop counts towards a sustainable future.</p>
          </div>
        </div>
      </div>

      {/* Input Section */}
      <section className="bg-surface-container-lowest rounded-xl p-md border border-outline-variant shadow-sm">
        <div className="mb-lg">
          <label className="block font-label-lg text-on-surface-variant mb-xs" htmlFor="rainfall-input">Daily Rainfall (mm)</label>
          <div className="relative">
            <input 
              autoFocus
              className="w-full h-14 px-md bg-transparent border-2 border-outline rounded-xl focus:border-primary focus:ring-0 text-headline-md font-headline-md transition-all appearance-none" 
              id="rainfall-input" 
              inputMode="decimal" 
              placeholder="0.0" 
              type="number"
              value={rainfall}
              onChange={(e) => setRainfall(e.target.value)}
            />
            <span className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant font-label-lg">mm</span>
          </div>
        </div>

        {/* Bento Card: Real-time Preview */}
        <div className="grid grid-cols-2 gap-gutter mb-lg">
          <div className="bg-primary-fixed p-md rounded-xl flex flex-col justify-between">
            <span className="material-symbols-outlined text-on-primary-fixed-variant">water</span>
            <div>
              <p className="font-label-sm text-on-primary-fixed-variant opacity-70">Water Collected</p>
              <p className="font-headline-sm text-on-primary-fixed">{waterCollected} <span className="text-body-sm">Liters</span></p>
            </div>
          </div>
          <div className="bg-secondary-container p-md rounded-xl flex flex-col justify-between">
            <span className="material-symbols-outlined text-on-secondary-container">eco</span>
            <div>
              <p className="font-label-sm text-on-secondary-container opacity-70">Eco-Points</p>
              <p className="font-headline-sm text-on-secondary-container">+{Math.floor(waterCollected / 10)}</p>
            </div>
          </div>
        </div>

        {/* Formula Note */}
        <div className="flex items-start gap-sm bg-surface-container p-sm rounded-lg mb-lg border border-outline-variant/30">
          <span className="material-symbols-outlined text-primary text-sm">info</span>
          <p className="font-label-sm text-on-surface-variant">Calculation based on your {profile.roofArea}m² catchment area and {profile.runoff || 0.8} runoff coefficient.</p>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleSave}
          className="w-full bg-primary-container text-on-primary-container h-14 rounded-full font-headline-sm flex items-center justify-center gap-sm active:scale-95 transition-transform shadow-md"
        >
          Calculate & Save
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </section>

      {/* Contextual Tip Card */}
      <div className="mt-lg bg-surface-container-low border border-outline-variant p-md rounded-xl flex items-center gap-md">
        <div className="bg-tertiary-container/10 p-sm rounded-full">
          <span className="material-symbols-outlined text-tertiary">lightbulb</span>
        </div>
        <div>
          <h4 className="font-label-lg text-on-surface">Pro Conservation Tip</h4>
          <p className="font-body-sm text-on-surface-variant">Clean your catchment gutters monthly to improve runoff efficiency by up to 15%.</p>
        </div>
      </div>
    </main>
  );
};

export default RainfallEntry;
