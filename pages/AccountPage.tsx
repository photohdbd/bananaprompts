
import React from 'react';
import { Prompt, User } from '../types';
import PromptCard from '../components/PromptCard';
import { User as UserIcon, Heart, Clock, Settings, LogOut, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface AccountPageProps {
  user: User | null;
  prompts: Prompt[];
  onLogout: () => void;
  onPromptClick: (p: Prompt) => void;
  onCopy: (id: string) => void;
  toggleFavorite: (id: string) => boolean;
}

const AccountPage: React.FC<AccountPageProps> = ({ user, prompts, onLogout, onPromptClick, onCopy, toggleFavorite }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState<'favorites' | 'pending'>('favorites');

  // Fix: Move hook to top level
  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const favorites = prompts.filter(p => user.favorites.includes(p.id));
  const myPending = prompts.filter(p => p.author === user.username && p.status === 'pending');

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Sidebar Card */}
        <div className="lg:col-span-4 space-y-10">
          <div className="bg-white dark:bg-brand-navy/60 p-12 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-box text-center">
            <div className="w-28 h-28 bg-yellow-400 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-yellow-400/30">
               <UserIcon className="w-14 h-14 text-black" />
            </div>
            <h1 className="text-4xl font-black tracking-tighter mb-2 uppercase">{user.username}</h1>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-10">{user.email}</p>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
               <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-[2rem] shadow-inner">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Credits</p>
                  <p className="text-3xl font-black text-yellow-500">{user.credits}</p>
               </div>
               <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-[2rem] shadow-inner">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Submits</p>
                  <p className="text-3xl font-black">{user.submissionCount}</p>
               </div>
            </div>

            <div className="space-y-4">
               {user.isAdmin && (
                 <Link to="/admin" className="w-full flex items-center justify-center space-x-4 bg-black dark:bg-white text-white dark:text-black p-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:scale-105 transition-all shadow-xl">
                   <ShieldCheck className="w-5 h-5" />
                   <span>Admin Control</span>
                 </Link>
               )}
               <button onClick={handleLogout} className="w-full flex items-center justify-center space-x-4 bg-red-50 dark:bg-red-500/10 text-red-500 p-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-red-500 hover:text-white transition-all shadow-inner">
                 <LogOut className="w-5 h-5" />
                 <span>Secure Logout</span>
               </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8 space-y-12">
          <div className="flex space-x-10 border-b border-gray-100 dark:border-white/5 pb-8">
            <button 
              onClick={() => setActiveTab('favorites')}
              className={`flex items-center space-x-3 text-base font-black uppercase tracking-[0.15em] transition-all ${activeTab === 'favorites' ? 'text-black dark:text-white scale-110' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Heart className={`w-5 h-5 ${activeTab === 'favorites' ? 'fill-current text-red-500' : ''}`} />
              <span>Favorites ({favorites.length})</span>
            </button>
            <button 
              onClick={() => setActiveTab('pending')}
              className={`flex items-center space-x-3 text-base font-black uppercase tracking-[0.15em] transition-all ${activeTab === 'pending' ? 'text-black dark:text-white scale-110' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <Clock className="w-5 h-5" />
              <span>Pending Reviews ({myPending.length})</span>
            </button>
          </div>

          <div className="min-h-[500px]">
            {activeTab === 'favorites' ? (
              favorites.length > 0 ? (
                <div className="masonry-grid">
                  {favorites.map(p => (
                    <div key={p.id} className="shadow-box rounded-2xl">
                      <PromptCard 
                        prompt={p} 
                        onClick={onPromptClick} 
                        onCopy={onCopy} 
                        isFavorite={true} 
                        onFavorite={() => toggleFavorite(p.id)} 
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-40 text-center">
                   <Heart className="w-20 h-20 text-gray-100 dark:text-white/5 mx-auto mb-8" />
                   <p className="text-gray-400 font-black uppercase tracking-widest text-sm">Your secret collection is empty</p>
                </div>
              )
            ) : (
              myPending.length > 0 ? (
                <div className="space-y-6">
                  {myPending.map(p => (
                    <div key={p.id} className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-8 rounded-[2.5rem] flex items-center justify-between group shadow-box hover:shadow-yellow-400/10 transition-all">
                       <div className="flex items-center space-x-8">
                         <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-inner border border-white/10">
                           <img src={p.image} className="w-full h-full object-cover" alt="" />
                         </div>
                         <div>
                            <h3 className="font-black text-2xl uppercase tracking-tighter">{p.title}</h3>
                            <div className="flex items-center space-x-4 mt-2">
                               <span className="text-[10px] font-black text-yellow-500 uppercase tracking-[0.2em] bg-yellow-400/10 px-3 py-1 rounded-full">Under Review</span>
                               <span className="text-xs text-gray-400 font-bold italic opacity-60">Submitted {new Date(p.createdAt).toLocaleDateString()}</span>
                            </div>
                         </div>
                       </div>
                       <button onClick={() => onPromptClick(p)} className="p-5 bg-gray-50 dark:bg-white/10 rounded-2xl hover:scale-110 transition-all shadow-box">
                         <ArrowRight className="w-7 h-7" />
                       </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-40 text-center">
                   <Clock className="w-20 h-20 text-gray-100 dark:text-white/5 mx-auto mb-8" />
                   <p className="text-gray-400 font-black uppercase tracking-widest text-sm">No pending submissions found</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
