import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home, Image as ImageIcon, Video as VideoIcon, Sparkles, User as UserIcon, LogOut, Sun, Moon, Plus, ShieldCheck, Twitter, Instagram, Linkedin, Github, Heart } from 'lucide-react';
import { SiteSettings, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  settings: SiteSettings;
  onSearch: (term: string) => void;
  user: User | null;
  onLogout: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  favoriteCount: number;
}

const Layout: React.FC<LayoutProps> = ({ children, settings, onSearch, user, onLogout, darkMode, toggleDarkMode, favoriteCount }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  // Update favicon if URL is provided in settings
  React.useEffect(() => {
    if (settings.faviconUrl) {
      // Fix: Use standard HTMLLinkElement instead of non-existent HTMLLinkDescriptor
      let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.href = settings.faviconUrl;
    }
  }, [settings.faviconUrl]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Desktop Header */}
      <header className="fixed top-6 left-0 right-0 z-50 h-24 hidden md:block">
        <div className="max-w-7xl mx-auto px-12 h-full glass-header rounded-full shadow-box border border-white/20 dark:border-white/5 flex items-center justify-between transition-all">
          <Link to="/" className="flex items-center space-x-5 group">
            {settings.logoUrl ? (
              <img src={settings.logoUrl} alt="Logo" className="h-10 w-auto object-contain" />
            ) : (
              <div className="w-7 h-7 bg-yellow-400 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.6)]" />
            )}
            <span className="text-4xl font-black tracking-tighter uppercase leading-none">{settings.siteName}</span>
          </Link>

          <nav className="flex items-center space-x-12">
            {[
              { label: 'Home', path: '/' },
              { label: 'Images', path: '/images' },
              { label: 'Videos', path: '/videos' },
              { label: 'Studio', path: '/studio' }
            ].map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`text-[16px] font-black uppercase tracking-widest relative py-2 transition-all ${
                  isActive(link.path) ? 'text-black dark:text-white' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-yellow-400 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-8">
            <Link 
              to="/favorites"
              className="p-4 text-gray-400 hover:text-red-500 transition-all bg-gray-100 dark:bg-white/5 rounded-full relative"
            >
              <Heart className={`w-6 h-6 ${favoriteCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full border border-white dark:border-brand-navy">
                  {favoriteCount}
                </span>
              )}
            </Link>

            <Link 
              to="/submit"
              className="bg-black dark:bg-white text-white dark:text-black px-10 py-4.5 rounded-full text-sm font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95 shadow-black/20"
            >
              Submit Prompt
            </Link>

            {user ? (
              <Link to="/account" className="flex items-center space-x-4 group">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-black group-hover:text-yellow-400 transition-colors uppercase tracking-wider">{user.username}</span>
                  <span className="text-[11px] text-yellow-500 font-black">{user.credits} Credits</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/10 group-hover:border-yellow-400 transition-all">
                   <UserIcon className="w-6 h-6 text-gray-400 group-hover:text-yellow-400" />
                </div>
              </Link>
            ) : (
              <Link to="/login" className="p-4 text-gray-400 hover:text-black dark:hover:text-white transition-all bg-gray-100 dark:bg-white/5 rounded-full shadow-box">
                <UserIcon className="w-6 h-6" />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Header (Top) */}
      <header className="fixed top-4 left-4 right-4 z-50 h-16 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-100 dark:border-white/5 md:hidden flex items-center px-6 justify-between rounded-full shadow-box">
        <Link to="/" className="flex items-center space-x-2">
           {settings.logoUrl ? (
             <img src={settings.logoUrl} alt="Logo" className="h-6 w-auto" />
           ) : (
             <div className="w-4 h-4 bg-yellow-400 rounded-full" />
           )}
           <span className="text-2xl font-black tracking-tighter uppercase">{settings.siteName}</span>
        </Link>
        <div className="flex items-center space-x-3">
          <Link to="/favorites" className="p-3 text-gray-400 bg-gray-100 dark:bg-white/5 rounded-full relative">
            <Heart className={`w-5 h-5 ${favoriteCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
          </Link>
          <Link to="/submit" className="bg-black dark:bg-white text-white dark:text-black p-3 rounded-full shadow-xl">
            <Plus className="w-5 h-5" />
          </Link>
        </div>
      </header>

      {/* Mobile Navigation (Bottom) */}
      <nav className="fixed bottom-6 left-6 right-6 z-50 h-16 bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border border-gray-200 dark:border-white/10 rounded-full shadow-box md:hidden flex items-center justify-around px-2">
        <Link to="/" className={`p-3 rounded-full transition-all ${isActive('/') ? 'text-black dark:text-white bg-gray-100 dark:bg-white/10' : 'text-gray-400'}`}>
          <Home className="w-6 h-6" />
        </Link>
        <Link to="/images" className={`p-3 rounded-full transition-all ${isActive('/images') ? 'text-black dark:text-white bg-gray-100 dark:bg-white/10' : 'text-gray-400'}`}>
          <ImageIcon className="w-6 h-6" />
        </Link>
        <Link to="/favorites" className={`p-3 rounded-full transition-all ${isActive('/favorites') ? 'text-black dark:text-white bg-gray-100 dark:bg-white/10' : 'text-gray-400'}`}>
          <Heart className="w-6 h-6" />
        </Link>
        <Link to="/account" className={`p-3 rounded-full transition-all ${isActive('/account') ? 'text-black dark:text-white bg-gray-100 dark:bg-white/10' : 'text-gray-400'}`}>
          <UserIcon className="w-6 h-6" />
        </Link>
      </nav>

      <main className="flex-1 md:pt-40 pt-24 pb-36 md:pb-0">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-brand-navy border-t border-gray-100 dark:border-white/5 py-16 px-10 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="flex items-center space-x-3 mb-10">
            {settings.logoUrl ? (
              <img src={settings.logoUrl} alt="Logo" className="h-8 w-auto" />
            ) : (
              <div className="w-5 h-5 bg-yellow-400 rounded-full" />
            )}
            <span className="text-4xl font-black uppercase tracking-tighter leading-none">{settings.siteName}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 mb-10 text-[14px] font-black uppercase tracking-[0.2em] text-gray-400">
             <Link to="/terms" className="hover:text-black dark:hover:text-white transition-colors">Terms</Link>
             <Link to="/privacy" className="hover:text-black dark:hover:text-white transition-colors">Privacy</Link>
             <Link to="/faq" className="hover:text-black dark:hover:text-white transition-colors">FAQ</Link>
             <Link to="/contact" className="hover:text-black dark:hover:text-white transition-colors">Contact</Link>
          </div>

          <div className="flex items-center space-x-10 mb-10">
            <a href={settings.socialLinks.instagram} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-pink-500 transition-transform hover:scale-110">
              <Instagram className="w-6 h-6" />
            </a>
            <a href={settings.socialLinks.twitter} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-sky-500 transition-transform hover:scale-110">
              <Twitter className="w-6 h-6" />
            </a>
            <a href={settings.socialLinks.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-700 transition-transform hover:scale-110">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href={settings.socialLinks.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-black dark:hover:text-white transition-transform hover:scale-110">
              <Github className="w-6 h-6" />
            </a>
          </div>

          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-10">
             <button 
              onClick={toggleDarkMode}
              className="w-14 h-14 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-500 hover:text-black dark:hover:text-white border border-gray-100 dark:border-white/5 transition-all"
             >
               {darkMode ? <Sun className="w-7 h-7 text-yellow-400" /> : <Moon className="w-7 h-7" />}
             </button>
             <div className="text-[12px] text-gray-400 font-bold uppercase tracking-[0.3em]">© {settings.footerText}</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;