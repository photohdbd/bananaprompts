
import React from 'react';
import { Prompt, User, Category } from '../types';
import PromptCard from '../components/PromptCard';
import { Search, Filter, Loader2, Video } from 'lucide-react';

interface VideosPageProps {
  prompts: Prompt[];
  onPromptClick: (prompt: Prompt) => void;
  onCopy: (id: string) => void;
  user: User | null;
  guestFavorites: string[];
  toggleFavorite: (id: string) => boolean;
}

const VideosPage: React.FC<VideosPageProps> = ({ prompts, onPromptClick, onCopy, user, guestFavorites, toggleFavorite }) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [visibleCount, setVisibleCount] = React.useState(12);

  const filteredPrompts = prompts.filter(p => {
    const isVideo = p.type === 'video';
    const matchesSearch = searchTerm === '' || p.prompt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return isVideo && matchesSearch && matchesCat && p.status === 'approved';
  });

  const isFavorite = (id: string) => {
    if (user) return user.favorites.includes(id);
    return guestFavorites.includes(id);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center space-x-4">
           <div className="w-12 h-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center text-white dark:text-black">
              <Video className="w-6 h-6" />
           </div>
           <h1 className="text-4xl font-black tracking-tighter">AI Video Prompts</h1>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative group flex-1 md:min-w-[300px]">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
             <input 
              type="text" 
              placeholder="Search video prompts..."
              className="w-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-3.5 pl-12 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400 font-medium transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
             />
          </div>
          
          <div className="relative flex-shrink-0">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <select 
              className="appearance-none bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-3.5 pl-12 pr-10 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400 font-bold text-xs uppercase tracking-widest transition-all"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="masonry-grid">
        {filteredPrompts.slice(0, visibleCount).map(prompt => (
          <PromptCard 
            key={prompt.id} 
            prompt={prompt} 
            onClick={onPromptClick}
            onCopy={onCopy}
            isFavorite={isFavorite(prompt.id)}
            onFavorite={() => toggleFavorite(prompt.id)}
          />
        ))}
      </div>

      {filteredPrompts.length === 0 && (
        <div className="py-32 text-center text-gray-400 font-bold uppercase tracking-widest text-xs">
          No cinematic videos found
        </div>
      )}

      {visibleCount < filteredPrompts.length && (
        <div className="flex justify-center mt-20">
          <button 
            onClick={() => setVisibleCount(v => v + 6)}
            className="px-12 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl"
          >
            Load more frames
          </button>
        </div>
      )}
    </div>
  );
};

export default VideosPage;
