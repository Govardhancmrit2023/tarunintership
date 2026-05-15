import { Link, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: 'dashboard' },
    { name: 'Add', path: '/add', icon: 'add_circle' },
    { name: 'History', path: '/history', icon: 'history' },
    { name: 'Tips', path: '/tips', icon: 'lightbulb' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 flex justify-around items-center px-4 py-3 pb-safe z-50 shadow-[0_-4px_12px_rgba(26,115,232,0.04)]">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.name}
            to={item.path}
            className={`flex flex-col items-center justify-center rounded-2xl px-5 py-1 active:scale-90 transition-all duration-150 ease-in-out ${
              isActive
                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-300'
            }`}
          >
            <span 
              className={`material-symbols-outlined ${isActive ? 'fill-icon' : ''}`}
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            <span className="font-manrope text-[11px] font-semibold tracking-wide">{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
