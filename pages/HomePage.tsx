
import React from 'react';
import { Prompt, User, SiteSettings } from '../types';
import PromptCard from '../components/PromptCard';
import { ArrowRight, Star, ShieldCheck, Zap, Copy, Infinity, HelpCircle, CheckCircle2, Award, ZapOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface HomePageProps {
  prompts: Prompt[];
  onPromptClick: (prompt: Prompt) => void;
  onCopy: (id: string) => void;
  searchTerm: string;
  user: User | null;
  guestFavorites: string[];
  toggleFavorite: (id: string) => boolean;
  settings: SiteSettings;
}

const HomePage: React.FC<HomePageProps> = ({ prompts, onPromptClick, onCopy, searchTerm, user, guestFavorites, toggleFavorite, settings }) => {
  const navigate = useNavigate();
  const visibleCount = 30; // Show 30 images on home

  const filteredPrompts = prompts.filter(p => {
    return searchTerm === '' || 
      p.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const displayPrompts = filteredPrompts.slice(0, visibleCount);

  const renderTagline = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(prompts)/gi);
    return parts.map((part, i) => 
      part.toLowerCase() === 'prompts' 
        ? <span key={i} className="highlight-yellow">{part}</span> 
        : part
    );
  };

  const isFavorite = (id: string) => {
    if (user) return user.favorites.includes(id);
    return guestFavorites.includes(id);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Community Banner */}
      <div className="mb-12 text-center">
        <span className="text-[10px] font-black text-gray-400 tracking-[0.3em] uppercase bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 px-6 py-2 rounded-full shadow-box">
          COMMUNITY PROMPT STUDIO & GALLERY
        </span>
      </div>

      {/* Hero Content */}
      <div className="flex flex-col items-center justify-center text-center mb-32 max-w-5xl mx-auto">
        <h1 className="text-[42px] md:text-[72px] font-black text-[#111827] dark:text-white tracking-tighter leading-[0.95] mb-8 max-w-4xl mx-auto whitespace-pre-line">
          {renderTagline(settings.tagline)}
        </h1>
        
        <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl mb-14 font-medium italic">
          Discover why we are the world's most trusted AI prompt collection. Every image, every setting, every secret shared for free. No limits, just pure inspiration.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
           <Link to="/images" className="bg-black dark:bg-white text-white dark:text-black px-10 py-5 rounded-full font-black uppercase text-xs tracking-widest hover:scale-105 transition-all shadow-xl">Browse Masterpieces</Link>
           <Link to="/studio" className="bg-yellow-400 text-black px-10 py-5 rounded-full font-black uppercase text-xs tracking-widest hover:scale-105 transition-all shadow-xl shadow-yellow-400/20 flex items-center gap-2">
             <Zap className="w-4 h-4" /> Start Creating
           </Link>
        </div>
      </div>

      {/* Image Grid */}
      <section className="mb-32">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-[32px] font-black tracking-tighter text-[#111827] dark:text-white">
            Curated Inspiration
          </h2>
          <Link to="/images" className="text-[10px] font-black text-yellow-500 hover:underline uppercase tracking-widest">View Library</Link>
        </div>
        <div className="masonry-grid">
          {displayPrompts.map(prompt => (
            <div key={prompt.id} className="shadow-box rounded-2xl overflow-hidden mb-6">
              <PromptCard 
                prompt={prompt} 
                onClick={onPromptClick}
                onCopy={onCopy}
                isFavorite={isFavorite(prompt.id)}
                onFavorite={() => toggleFavorite(prompt.id)}
              />
            </div>
          ))}
        </div>
        
        {filteredPrompts.length > visibleCount && (
          <div className="flex justify-center mt-12">
            <button 
              onClick={() => navigate('/images')}
              className="flex items-center space-x-4 bg-black dark:bg-white text-white dark:text-black px-12 py-5 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:shadow-xl hover:scale-105 transition-all"
            >
              <span>Explore all {filteredPrompts.length}+ prompts</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* SEO Information Blocks - At the Bottom */}
      <section className="mb-40 space-y-32">
        {/* Features Comparison */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-6">Why Banana Prompts is the Best Choice</h2>
            <p className="text-gray-500 max-w-2xl mx-auto font-medium italic">We provide the most robust toolset for AI creators, combining a massive library with advanced generation studio features.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { 
                icon: Infinity, 
                title: "Unlimited Prompt Collection", 
                desc: "Access a database of thousands of hand-picked prompts. From cinematic realism to abstract digital art, we cover every model version.",
                color: "text-blue-500"
              },
              { 
                icon: ZapOff, 
                title: "No Limit Prompt Copy", 
                desc: "Unlike other platforms, we never hide prompts behind paywalls. Copy everything for free and use them in your own AI generation engine.",
                color: "text-yellow-500"
              },
              { 
                icon: ShieldCheck, 
                title: "Verified Metadata", 
                desc: "Every submission includes exact aspect ratios, model settings, and negative prompts to ensure you get the same results.",
                color: "text-green-500"
              },
              { 
                icon: Award, 
                title: "Premium Quality Only", 
                desc: "Our moderators vet every submission for high technical value, ensuring only the most inspiring art reaches our spotlight.",
                color: "text-purple-500"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 p-10 rounded-[2.5rem] shadow-box transition-all hover:border-yellow-400 group">
                <div className={`mb-6 transition-transform group-hover:scale-110 ${item.color}`}>
                  <item.icon className="w-10 h-10" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-tight mb-4">{item.title}</h3>
                <p className="text-xs text-gray-400 font-bold leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed FAQ & Core Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-6 h-6 text-yellow-500" />
              <h2 className="text-3xl font-black tracking-tighter uppercase">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-10">
              <div className="border-l-4 border-yellow-400 pl-6 py-2">
                <h4 className="font-black text-sm uppercase mb-2 tracking-wide">How accurate are these prompts?</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-medium">All prompts are tested on their respective models (Midjourney, DALL-E 3, FLUX) to ensure they produce the aesthetic shown in the preview.</p>
              </div>
              <div className="border-l-4 border-black dark:border-white pl-6 py-2">
                <h4 className="font-black text-sm uppercase mb-2 tracking-wide">Is the Studio generation really unlimited?</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-medium">Registered users receive 5 daily credits. You can earn unlimited credits by contributing your own high-quality prompts to our gallery.</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-6 py-2">
                <h4 className="font-black text-sm uppercase mb-2 tracking-wide">Can I upload my own images to the studio?</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-medium">Yes! Our advanced Studio allows you to upload reference images to guide the AI's generation process, perfect for consistent character design.</p>
              </div>
            </div>
          </div>

          <div className="space-y-12 bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 p-12 rounded-[3rem] shadow-box">
            <div className="flex items-center gap-3">
              <Star className="w-6 h-6 text-blue-500" />
              <h2 className="text-3xl font-black tracking-tighter uppercase">Core Features</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: "One-Click Copy", desc: "No copy-pasting friction. One button for the full technical string." },
                { title: "Advanced Studio", desc: "Refine prompts using Google's most powerful Gemini AI models." },
                { title: "Image-to-Image", desc: "Use reference uploads to guide your artistic direction." },
                { title: "Creator Portfolios", desc: "Build your name in the AI community with a personal gallery." },
                { title: "Video Prompts", desc: "Specialized section for cinematic AI video generation tools." },
                { title: "Seed Tracking", desc: "Get exact seeds and metadata for consistent generation results." }
              ].map((feat, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <h5 className="font-black uppercase text-[10px] tracking-widest">{feat.title}</h5>
                  </div>
                  <p className="text-[11px] text-gray-400 font-bold italic">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Placed right before Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mb-20">
        <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-10 rounded-[2.5rem] shadow-box transition-transform hover:scale-105 text-center">
          <h3 className="text-5xl font-black mb-2 tracking-tighter text-[#111827] dark:text-white">{prompts.length}+</h3>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] leading-tight">Shared Masterpieces</p>
        </div>
        <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-10 rounded-[2.5rem] shadow-box transition-transform hover:scale-105 text-center">
          <h3 className="text-5xl font-black mb-2 tracking-tighter text-[#111827] dark:text-white">1.2K+</h3>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] leading-tight">Creators active</p>
        </div>
        <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-10 rounded-[2.5rem] shadow-box transition-transform hover:scale-105 text-center">
          <h3 className="text-5xl font-black mb-2 tracking-tighter text-[#111827] dark:text-white">47K+</h3>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] leading-tight">Likes given</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
