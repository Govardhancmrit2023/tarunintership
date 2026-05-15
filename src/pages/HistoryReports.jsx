import React, { useState, useEffect } from 'react';
import { getLogs } from '../utils/storage';

const HistoryReports = () => {
  const [logs, setLogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setLogs(getLogs());
  }, []);

  const filteredLogs = logs.filter(log => 
    log.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalSaved = logs.reduce((acc, log) => acc + log.amount, 0);

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen">
      <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 docked full-width top-0 sticky z-50 flex justify-between items-center px-5 py-3 w-full">
        <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400 flex items-center gap-2">
          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">water_drop</span>
          <span className="font-headline-sm">Jal-Sanchay</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              type="text"
              placeholder="Search history..."
              className="bg-surface-container-low border border-outline-variant rounded-full px-4 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-primary w-32 md:w-48"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center overflow-hidden border border-outline-variant">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuARSaVvGb272whOIH7AwdAnHUZCYqbaIDeF6zZf9hoX0MVYoTS_7ySVtAFvJjcHyUXDqdQV3Qe6qFr4JccDRjI1HX1_HwHPG5h3h2-2JtdD6D78fsjB0dc3n-3UODF1mnceriMWum1a5G8j4wzu9RZjttpqfRQLHzRQAS1pr0xZpEyO01MRVIUMoKmdmDSp7xq0Y-25sGluDofv_rPIxtNF6_mZCS5vlKUbE5Eoqrqx27pnX5s2xLuBI8bKjF2ANpVYVRK3pwjr1rQ"
            />
          </div>
        </div>
      </header>

      <main className="px-5 pt-6 pb-32 max-w-md mx-auto">
        {/* Monthly Trend Chart Section */}
        <section className="mb-8">
          <h2 className="font-headline-md text-on-surface mb-4">Conservation Trends</h2>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-[0_4px_12px_rgba(26,115,232,0.04)]">
            <div className="flex items-end justify-between h-32 gap-2 mb-4">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May'].map((month, i) => (
                <div key={month} className="flex flex-col items-center flex-1 gap-2">
                  <div className="w-full bg-surface-container-high rounded-t-lg relative group h-24">
                    <div 
                      className={`absolute bottom-0 w-full rounded-t-lg transition-all ${month === 'Apr' ? 'bg-primary-container h-full' : 'bg-primary h-[40%]'}`}
                      style={{ height: month === 'Apr' ? '100%' : `${20 + i * 15}%` }}
                    ></div>
                  </div>
                  <span className={`font-label-sm ${month === 'Apr' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}>{month}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-outline-variant">
              <div>
                <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">Total Saved</p>
                <p className="font-headline-sm text-on-surface">{totalSaved.toLocaleString()} Liters</p>
              </div>
              <div className="flex items-center gap-1 text-secondary font-semibold">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="font-label-lg">+12%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Rainfall Records List */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-headline-sm text-on-surface">Rainfall History</h2>
            <button className="text-primary font-label-lg flex items-center gap-1 hover:bg-primary-fixed/30 px-3 py-1 rounded-full transition-colors">
              Filter
              <span className="material-symbols-outlined text-sm">filter_list</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {filteredLogs.length > 0 ? filteredLogs.map((log) => (
              <div key={log.id} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center gap-4 hover:bg-blue-50/50 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">{log.icon || 'cloudy_snowing'}</span>
                </div>
                <div className="flex-1">
                  <p className="font-label-lg text-on-surface">{log.date}</p>
                  <p className="font-body-sm text-on-surface-variant">{log.type} • {log.rainfall}mm</p>
                </div>
                <div className="text-right">
                  <p className="font-label-lg text-primary">+{log.amount} L</p>
                  <p className="font-label-sm text-on-surface-variant">System</p>
                </div>
              </div>
            )) : (
              <div className="text-center py-12 text-on-surface-variant">
                <span className="material-symbols-outlined text-4xl mb-2">history</span>
                <p>No records found.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HistoryReports;
