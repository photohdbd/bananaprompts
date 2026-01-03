
import React from 'react';
import { X, Copy, Zap, Info, Layers, Tag, User as UserIcon, Heart, Share2, Wand2 } from 'lucide-react';
import { Prompt, User } from '../types';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface PromptModalProps {
  prompt: Prompt | null;
  onClose: () => void;
  onCopy: (id: string) => void;
  user: User | null;
  guestFavorites: string[];
  toggleFavorite: (id: string) => boolean;
}

const PromptModal: React.FC<PromptModalProps> = ({ prompt, onClose, onCopy, user, guestFavorites, toggleFavorite }) => {
  const navigate = useNavigate();
  if (!prompt) return null;

  const isFav = user ? user.favorites.includes(prompt.id) : guestFavorites.includes(prompt.id);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    onCopy(prompt.id);
    toast.success('Prompt copied to clipboard!');
  };

  const handleToggleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(prompt.id);
  };

  const handleCreate = () => {
    onClose();
    navigate(`/studio?prompt=${encodeURIComponent(prompt.prompt)}`);
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto"
      onClick={onClose}
    >
      {/* Backdrop with Blur */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" />
      
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="fixed top-8 right-8 z-[110] w-12 h-12 bg-white dark:bg-slate-800 text-black dark:text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-90 transition-all border border-gray-200 dark:border-slate-700"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Modal Content */}
      <div 
        className="relative w-full max-w-6xl modal-enter bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row z-[105]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Media */}
        <div className="w-full lg:w-3/5 min-h-[400px] lg:min-h-0 bg-black flex items-center justify-center relative">
          <img 
            src={prompt.image} 
            alt={prompt.title}
            className="w-full h-full object-contain max-h-[85vh]"
          />
          <div className="absolute top-6 left-6 flex items-center space-x-2">
             <span className="px-3 py-1 bg-yellow-400 text-black text-[10px] font-black rounded-full uppercase tracking-widest">{prompt.model}</span>
             {prompt.isPremium && <span className="px-3 py-1 bg-white text-black text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">PREMIUM</span>}
          </div>
        </div>

        {/* Right: Sidebar Information */}
        <div className="w-full lg:w-2/5 p-8 sm:p-12 overflow-y-auto bg-gray-50 dark:bg-slate-800/80 border-l border-gray-100 dark:border-white/5">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-slate-900 dark:text-white">{prompt.title}</h2>
              <div className="flex items-center space-x-2 text-slate-400 dark:text-slate-400">
                 <UserIcon className="w-4 h-4" />
                 <span className="text-xs font-black uppercase tracking-widest">{prompt.author}</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
               <button 
                onClick={handleToggleFav}
                className={`p-4 rounded-2xl border transition-all shadow-box ${isFav ? 'bg-red-500 border-red-500 text-white' : 'bg-white dark:bg-slate-700 border-gray-200 dark:border-white/10 text-slate-400 hover:text-red-500'}`}
               >
                 <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
               </button>
            </div>
          </div>

          <div className="space-y-10">
            {/* Prompt Text */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Zap className="w-3 h-3 text-yellow-500" /> Technical Logic
                </span>
                <div className="flex items-center space-x-3">
                  <button onClick={() => handleCopy(prompt.prompt)} className="text-[10px] font-black text-blue-500 hover:underline uppercase tracking-widest">Copy String</button>
                  <button onClick={handleCreate} className="text-[10px] font-black text-yellow-500 hover:underline uppercase tracking-widest flex items-center gap-1">
                    <Wand2 className="w-3 h-3" /> Create Now
                  </button>
                </div>
              </div>
              <div className="p-8 bg-white dark:bg-slate-900/90 rounded-3xl border border-gray-100 dark:border-white/5 text-sm leading-relaxed font-bold italic select-all text-slate-800 dark:text-slate-100 shadow-inner">
                "{prompt.prompt}"
              </div>
            </div>

            {/* Creation Process */}
            {prompt.story && (
              <div className="space-y-4">
                <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Info className="w-3 h-3 text-blue-500" /> Creation Process
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-bold italic opacity-80">
                  {prompt.story}
                </p>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {prompt.tags?.map(tag => (
                <span key={tag} className="text-[9px] font-black text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900/50 border border-gray-100 dark:border-white/5 px-4 py-2 rounded-full hover:bg-yellow-400 hover:text-black cursor-pointer transition-all uppercase tracking-widest">#{tag}</span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-10 border-t border-gray-100 dark:border-white/5">
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Favorites</span>
                 <span className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white">{(prompt.likes + (isFav ? 1 : 0)).toLocaleString()}</span>
               </div>
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Copies</span>
                 <span className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white">{prompt.copyCount.toLocaleString()}</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptModal;
