import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, setProfile } from '../utils/storage';

const UserSetup = () => {
  const navigate = useNavigate();
  const [profile, setProfileData] = useState(getProfile());

  const handleSave = () => {
    setProfile(profile);
    navigate('/');
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [id === 'roof-area' ? 'roofArea' : id === 'tank-capacity' ? 'tankCapacity' : id]: value
    }));
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen selection:bg-primary-fixed">
      <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 docked full-width top-0 sticky z-50 flex justify-between items-center px-5 py-3 w-full">
        <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400 flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">water_drop</span>
          <span className="font-manrope font-bold text-lg text-blue-600 dark:text-blue-400">Jal-Sanchay</span>
        </div>
        <div className="h-8 w-8 rounded-full bg-surface-container overflow-hidden">
          <img 
            alt="User Profile" 
            className="h-full w-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdi7l1Br8lEK0HDSjnR-i_YoSJN5Gw51oUtJBT3YymIAxV6l-HWFj6LW3TfKepc6k6pFyZ6PWBovgK6lhJAALVNuBPw5hGriylCGzZ-o8EbZASQ6dXCeXL1HeWcs2K2VQhsJPTFlM7xyc2oUvC2hpjefkETzc2YA0mmMaCgyjVNcZ9SNHny2zSEYvo7f6QBurg2lqxCo74w6Bf1whIyJ54kbzQdcreJyMakUiNRVe6gsvN-6H1Ca7G_rgKpGzfDKkbq_vMH6swnTc"
          />
        </div>
      </header>
      
      <main className="min-h-[calc(100vh-120px)] flex flex-col px-margin pt-xl pb-32 max-w-md mx-auto">
        <div className="mb-lg">
          <h1 className="font-headline-lg text-headline-lg text-on-surface mb-sm">Let's set up your system</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Configure your harvesting parameters for accurate tracking.</p>
        </div>
        
        <div className="relative w-full h-40 rounded-xl overflow-hidden mb-xl shadow-sm">
          <img 
            alt="Water Harvesting Concept" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-Mf-yLiG9MpHHkBH8c5PvEs6Esikez-xhSed9sHM7gUIqlUpRJ6bshmxgTtgpv2U11J4gOk_z70eiacsYIa7ztRLS6Lh1KZJeW_IbXNBDyYWiUv9VFB3y92ALrRozkwQqhnAj0VQZOzp4BySQ2kOwv8823vwmlJalOHDW_d2N_aeFQh5F2a8oytOmyASjZp2F7wImJ5nne_H-L0XDc8gUtNBM7Rz54QEEmhspWYl-ELqmy1HxOH9IRsEYFrqJ0dpWhFUshgTSiYQ"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-fixed/40 to-transparent"></div>
        </div>
        
        <form className="space-y-lg">
          <div className="space-y-xs">
            <label className="font-label-lg text-label-lg text-on-surface-variant px-1" htmlFor="roof-area">Roof Area (sq. meters)</label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-outline">square_foot</span>
              <input 
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md" 
                id="roof-area" 
                placeholder="e.g. 120" 
                type="number"
                value={profile.roofArea}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="space-y-xs">
            <label className="font-label-lg text-label-lg text-on-surface-variant px-1" htmlFor="tank-capacity">Tank Capacity (liters)</label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-outline">water_full</span>
              <input 
                className="w-full pl-12 pr-4 py-4 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-body-md" 
                id="tank-capacity" 
                placeholder="e.g. 5000" 
                type="number"
                value={profile.tankCapacity}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="space-y-xs">
            <div className="flex items-center justify-between px-1">
              <label className="font-label-lg text-label-lg text-on-surface-variant" htmlFor="runoff">Runoff Coefficient</label>
              <button className="text-primary hover:bg-primary-fixed/20 rounded-full p-1 transition-colors" type="button">
                <span className="material-symbols-outlined text-[20px]">info</span>
              </button>
            </div>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-outline">opacity</span>
              <select 
                className="w-full pl-12 pr-10 py-4 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none appearance-none transition-all font-body-md" 
                id="runoff"
                value={profile.runoff || "0.95"}
                onChange={handleChange}
              >
                <option value="0.95">Concrete/Tiles (0.95)</option>
                <option value="0.85">Asphalt (0.85)</option>
                <option value="0.75">Brick Pavement (0.75)</option>
                <option value="0.25">Garden Soil (0.25)</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 text-outline pointer-events-none">keyboard_arrow_down</span>
            </div>
            <p className="text-label-sm font-label-sm text-outline-variant mt-1 px-1 italic leading-tight">This represents the percentage of rainfall that is actually captured.</p>
          </div>
          
          <div className="pt-lg">
            <button 
              className="w-full bg-primary-container text-on-primary-container py-4 rounded-full font-label-lg text-body-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2" 
              type="button"
              onClick={handleSave}
            >
              Save & Continue
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default UserSetup;
