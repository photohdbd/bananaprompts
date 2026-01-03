
import React from 'react';
import { Copy, Heart, Star, Wand2 } from 'lucide-react';
import { Prompt } from '../types';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface PromptCardProps {
  prompt: Prompt;
  onClick: (prompt: Prompt) => void;
  onCopy: (id: string) => void;
  isFavorite?: boolean;
  onFavorite: () => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt, onClick, onCopy, isFavorite, onFavorite }) => {
  const navigate = useNavigate();
  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.prompt);
    onCopy(prompt.id);
    toast.success('Prompt Copied!');
  };

  const handleCreate = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/studio?prompt=${encodeURIComponent(prompt.prompt)}`);
  };

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavorite();
  };

  const formatLikes = (num: number) => {
    return num >= 1000 ? (num / 1000).toFixed(1) + 'k' : num;
  };

  return (
    <div 
      className="masonry-item group cursor-pointer relative overflow-hidden rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-gray-900 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
      onClick={() => onClick(prompt)}
    >
      <div className="relative aspect-auto">
        <img 
          src={prompt.image} 
          alt={prompt.title}
          loading="lazy"
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top Info Strip */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-all duration-300">
           <span className="text-[10px] font-black text-white tracking-widest uppercase bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
             {prompt.title}
           </span>
           <button 
            onClick={handleFav}
            className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${isFavorite ? 'text-red-500 bg-white shadow-xl scale-110' : 'text-white bg-black/20 hover:bg-white hover:text-black'}`}
           >
             <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
             <span className="text-[10px] font-black mt-1">{formatLikes(prompt.likes + (isFavorite ? 1 : 0))}</span>
           </button>
        </div>

        {/* Bottom Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transition-all">
          <div className="flex items-center space-x-2">
            <button 
              onClick={handleCopy}
              className="flex items-center space-x-2 bg-white/20 backdrop-blur-md text-white border border-white/20 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
            <button 
              onClick={handleCreate}
              className="flex items-center space-x-2 bg-yellow-400 text-black px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Create</span>
            </button>
          </div>
          <span className="text-[10px] font-black text-gray-300 uppercase tracking-tighter">
            by <span className="text-white">{prompt.author}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default PromptCard;
