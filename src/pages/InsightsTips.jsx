import React from 'react';

const InsightsTips = () => {
  return (
    <div className="bg-background text-on-background font-body-md selection:bg-primary-container/30 min-h-screen">
      <main className="px-margin pt-lg pb-32 max-w-md mx-auto">
        {/* Screen Header */}
        <div className="mb-lg">
          <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Insights & Tips</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Master the art of water stewardship.</p>
        </div>

        {/* Educational Bento Grid */}
        <div className="grid grid-cols-2 gap-gutter mb-xl">
          {/* Runoff Card */}
          <div className="col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-[0_4px_12px_rgba(26,115,232,0.04)] active:scale-95 transition-all cursor-pointer">
            <div className="relative h-40">
              <img 
                alt="Rainwater Runoff" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBik0MLsMO4VdJE0Mrrm9xLlM_RsEwLbr6xvaxQscCsTLze4SfnbT3rYfS6b4jWUHO5q4TA0_OevubF18FO17Ra5lae252e3HLwUWZ2iPkXlQEAaoc5zBfIjbLmaNlLSoVpjl9aN-LbOXY-19scrpv0yk2VNcAxsQLOJXAo51dG94b8DPU_d0ItIeFQwM22edCIwnNgHafQTgQtfOalKQCDSha_oTnOOcFPG5wX6wYPJgrpGue4WIh2mup_Hhr8_LnIhiqHAFxBoCk"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-md left-md">
                <span className="bg-primary-container text-on-primary-container font-label-md text-label-md px-3 py-1 rounded-full mb-xs inline-block">Learning</span>
                <h3 className="font-headline-sm text-headline-sm text-white">Surface Runoff</h3>
              </div>
            </div>
            <div className="p-md">
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-md">Understand how much water flows off your roof and pavement during rain events.</p>
              <button className="flex items-center gap-2 text-primary font-label-lg hover:underline">
                <span>Read guide</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Catchment Card */}
          <div className="col-span-1 bg-surface-container-low border border-outline-variant rounded-xl p-md shadow-sm active:scale-95 transition-all cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container mb-md">
              <span className="material-symbols-outlined">foundation</span>
            </div>
            <h4 className="font-headline-sm text-headline-sm mb-xs">Catchment</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Optimize your area for maximum yield.</p>
          </div>

          {/* Soil Health Card */}
          <div className="col-span-1 bg-surface-container-low border border-outline-variant rounded-xl p-md shadow-sm active:scale-95 transition-all cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-tertiary-container flex items-center justify-center text-on-tertiary mb-md">
              <span className="material-symbols-outlined">nature</span>
            </div>
            <h4 className="font-headline-sm text-headline-sm mb-xs">Soil Prep</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Better absorption through mulching.</p>
          </div>
        </div>

        {/* Practical Tips List */}
        <div className="mb-lg">
          <div className="flex items-center justify-between mb-md">
            <h2 className="font-headline-md text-headline-md text-on-surface">Daily Stewardship</h2>
            <span className="font-label-md text-primary bg-primary-fixed px-2 py-0.5 rounded">8 Tips</span>
          </div>
          <div className="space-y-md">
            {/* Tip 1 */}
            <div className="flex items-start gap-md p-md bg-surface-container-lowest rounded-xl border border-outline-variant hover:bg-blue-50/50 transition-colors cursor-pointer group">
              <div className="bg-blue-50 text-blue-600 w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined">filter_alt</span>
              </div>
              <div className="flex-grow">
                <h5 className="font-label-lg text-label-lg text-on-surface mb-xs group-hover:text-primary transition-colors">Clean Filter Screens</h5>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Check your first-flush diverter and gutter screens for debris to prevent blockage.</p>
              </div>
              <span className="material-symbols-outlined text-outline">chevron_right</span>
            </div>

            {/* Tip 2 */}
            <div className="flex items-start gap-md p-md bg-surface-container-lowest rounded-xl border border-outline-variant hover:bg-blue-50/50 transition-colors cursor-pointer group">
              <div className="bg-green-50 text-secondary w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <div className="flex-grow">
                <h5 className="font-label-lg text-label-lg text-on-surface mb-xs group-hover:text-primary transition-colors">Evening Irrigation</h5>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Water your garden after sunset to reduce evaporation and maximize absorption.</p>
              </div>
              <span className="material-symbols-outlined text-outline">chevron_right</span>
            </div>

            {/* Eco Action */}
            <div className="bg-on-secondary-container/5 rounded-xl p-md border border-secondary/20 relative overflow-hidden">
              <div className="flex items-center gap-sm mb-sm text-on-secondary-container">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
                <span className="font-label-lg text-label-lg uppercase tracking-wider">Eco Booster</span>
              </div>
              <h5 className="font-label-lg text-label-lg mb-xs">Install a Rain Barrel</h5>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-md">Start small by collecting 50 gallons from a single downspout for your potted plants.</p>
              <button className="bg-secondary text-white px-4 py-2 rounded-full font-label-lg w-full flex items-center justify-center gap-2 hover:bg-on-secondary-container transition-colors shadow-sm">
                Learn How
                <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              </button>
            </div>
          </div>
        </div>

        {/* Community Tip Card */}
        <div className="bg-surface-container-high rounded-3xl p-lg flex flex-col gap-md relative overflow-hidden border border-white/50">
          <div className="flex -space-x-3">
            {[1, 2, 3].map(i => (
              <img 
                key={i}
                alt={`Member ${i}`} 
                className="w-10 h-10 rounded-full border-2 border-white" 
                src={`https://i.pravatar.cc/150?u=${i + 10}`}
              />
            ))}
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-label-md border-2 border-white">+42</div>
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">Community Wisdom</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Join 400+ local harvesters sharing regional climate tips.</p>
          </div>
          <button className="bg-white text-primary border border-primary-container px-6 py-3 rounded-2xl font-label-lg shadow-sm hover:bg-primary-container hover:text-white transition-all active:scale-95 text-center">
            View Community Tips
          </button>
          <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
        </div>
      </main>
    </div>
  );
};

export default InsightsTips;
