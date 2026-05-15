import { Outlet, Link } from 'react-router-dom';
import BottomNav from './BottomNav';

const Layout = () => {
  return (
    <div className="min-h-screen pb-24">
      <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center px-5 py-3 w-full">
        <Link to="/" className="text-xl font-extrabold text-blue-600 dark:text-blue-400 flex items-center gap-2 font-headline-md">
          <span className="material-symbols-outlined">water_drop</span>
          Jal-Sanchay
        </Link>
        <Link to="/setup" className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors active:scale-95 transition-transform cursor-pointer">
          <img 
            alt="User profile photo" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa7H4ArEQJzd7I-7JRLLxZiGjwyJoKTwAwa1ZxLniUjWwM9W6QUcVZCzjJFKwzGHE-Olm9rOVGBy8CV_C2EUcHKEwMFxGz5xYvv1RNkQJ5ew9z6507wB0R2uMQ9Ieh1g7ehqc9rpgpLjvYrW1gQvDXwklqqCGYf_KlL3baAuv3bTdgvoFch4Vi1Q1ckrefdT6DrgVbv4prAUlcPMZ_5Dt8nG-eTPt5oGYR5zQ2s9YUNxaE7k3Djv4Yk-yKrSfuJISBFNxcE_IMIqM"
          />
        </Link>
      </header>
      
      <main>
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
};

export default Layout;
