
import React from 'react';
import { Prompt, User, Category } from '../types';
import PromptCard from '../components/PromptCard';
import { Search, Filter, Loader2, Users } from 'lucide-react';

interface ImagesPageProps {
  prompts: Prompt[];
  onPromptClick: (prompt: Prompt) => void;
  onCopy: (id: string) => void;
  user: User | null;
  guestFavorites: string[];
  toggleFavorite: (id: string) => boolean;
}

const ImagesPage: React.FC<ImagesPageProps> = ({ prompts, onPromptClick, onCopy, user, guestFavorites, toggleFavorite }) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [genderFilter, setGenderFilter] = React.useState<'all' | 'male' | 'female'>('all');
  const [visibleCount, setVisibleCount] = React.useState(30); // Start with 30 as requested
  
  const loaderRef = React.useRef<HTMLDivElement>(null);

  const filteredPrompts = prompts.filter(p => {
    const isImage = p.type === 'image';
    const matchesSearch = searchTerm === '' || p.prompt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesGender = genderFilter === 'all' || p.gender === genderFilter;
    return isImage && matchesSearch && matchesCat && matchesGender && p.status === 'approved';
  });

  // Infinite Scroll Logic
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < filteredPrompts.length) {
          setVisibleCount(prev => prev + 15);
        }
      },
      { threshold: 0.1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [visibleCount, filteredPrompts.length]);

  const isFavorite = (id: string) => {
    if (user) return user.favorites.includes(id);
    return guestFavorites.includes(id);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tighter">AI Image Prompts</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
            Displaying {Math.min(visibleCount, filteredPrompts.length)} of {filteredPrompts.length} masterpieces
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {/* Gender Toggle */}
          <div className="bg-gray-100 dark:bg-white/5 p-1 rounded-2xl flex items-center h-[52px]">
             <button 
              onClick={() => { setGenderFilter('all'); setVisibleCount(30); }}
              className={`px-6 h-full rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${genderFilter === 'all' ? 'bg-white dark:bg-brand-navy text-black dark:text-white shadow-sm' : 'text-gray-400'}`}
             >
               All
             </button>
             <button 
              onClick={() => { setGenderFilter('male'); setVisibleCount(30); }}
              className={`px-6 h-full rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${genderFilter === 'male' ? 'bg-white dark:bg-brand-navy text-black dark:text-white shadow-sm' : 'text-gray-400'}`}
             >
               Male
             </button>
             <button 
              onClick={() => { setGenderFilter('female'); setVisibleCount(30); }}
              className={`px-6 h-full rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${genderFilter === 'female' ? 'bg-white dark:bg-brand-navy text-black dark:text-white shadow-sm' : 'text-gray-400'}`}
             >
               Female
             </button>
          </div>

          <div className="relative group flex-1 md:min-w-[240px]">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-yellow-400" />
             <input 
              type="text" 
              placeholder="Search images..."
              className="w-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-3.5 pl-12 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400 font-medium transition-all"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setVisibleCount(30); }}
             />
          </div>
          
          <div className="relative flex-shrink-0">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <select 
              className="appearance-none bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-3.5 pl-12 pr-10 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-400 font-bold text-xs uppercase tracking-widest transition-all"
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setVisibleCount(30); }}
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
          No matching images found
        </div>
      )}

      {/* Loading Trigger Element */}
      {visibleCount < filteredPrompts.length && (
        <div ref={loaderRef} className="flex flex-col items-center justify-center mt-20 space-y-4">
          <Loader2 className="w-8 h-8 text-yellow-400 animate-spin" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Synchronizing more masterpieces...</p>
          <button 
            onClick={() => setVisibleCount(v => v + 15)}
            className="px-12 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl"
          >
            Load more manual
          </button>
        </div>
      )}

      {visibleCount >= filteredPrompts.length && filteredPrompts.length > 0 && (
        <div className="mt-20 text-center">
           <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent mb-8" />
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 italic">You've reached the horizon of our collection</p>
        </div>
      )}
    </div>
  );
};

export default ImagesPage;
