
import React from 'react';
import { Prompt, User } from '../types';
import PromptCard from '../components/PromptCard';
import { Heart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FavoritesPageProps {
  prompts: Prompt[];
  onPromptClick: (prompt: Prompt) => void;
  onCopy: (id: string) => void;
  user: User | null;
  guestFavorites: string[];
  toggleFavorite: (id: string) => boolean;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ prompts, onPromptClick, onCopy, user, guestFavorites, toggleFavorite }) => {
  const currentFavorites = user ? user.favorites : guestFavorites;
  const favoritePrompts = prompts.filter(p => currentFavorites.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-12">
         <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center text-white shadow-xl">
               <Heart className="w-6 h-6 fill-current" />
            </div>
            <div>
               <h1 className="text-4xl font-black tracking-tighter">My Favorites</h1>
               <p className="text-gray-500 font-bold text-sm tracking-tight">
                {favoritePrompts.length} Prompts curated by you {user ? '' : '(Guest)'}
               </p>
            </div>
         </div>
         <Link to="/" className="text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:text-yellow-400 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Gallery
         </Link>
      </div>

      {!user && (
        <div className="mb-10 p-6 bg-blue-500/10 border border-blue-500/20 rounded-[2rem] text-blue-800 dark:text-blue-400 font-bold text-xs uppercase tracking-widest flex items-center justify-between">
          <span>Your favorites are saved locally. Log in to sync them across all your devices.</span>
          <Link to="/login" className="bg-blue-500 text-white px-6 py-2 rounded-full hover:scale-105 transition-all">Sign In</Link>
        </div>
      )}

      {favoritePrompts.length === 0 ? (
        <div className="py-40 text-center">
           <Heart className="w-16 h-16 text-gray-200 mx-auto mb-6" />
           <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Your collection is empty</p>
        </div>
      ) : (
        <div className="masonry-grid">
          {favoritePrompts.map(prompt => (
            <PromptCard 
              key={prompt.id} 
              prompt={prompt} 
              onClick={onPromptClick}
              onCopy={onCopy}
              isFavorite={true}
              onFavorite={() => toggleFavorite(prompt.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
