
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, AlertCircle, Send, User as UserIcon } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { Prompt, User, AIModel, Category } from '../types';
import toast from 'react-hot-toast';

interface SubmitPromptPageProps {
  onAdd: (prompt: Prompt) => void;
  user: User | null;
}

const SubmitPromptPage: React.FC<SubmitPromptPageProps> = ({ onAdd, user }) => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [formData, setFormData] = React.useState({
    title: '',
    image: '',
    prompt: '',
    model: AIModel.MIDJOURNEY,
    category: Category.PORTRAIT,
    customCategory: '',
    tags: '',
    story: '',
    aspectRatio: '1:1',
    gender: 'neutral' as 'male' | 'female' | 'neutral',
    type: 'image' as 'image' | 'video',
    author: user?.username || ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image || !formData.prompt || !formData.title) {
      return toast.error('Please fill in all required fields');
    }

    setIsSubmitting(true);
    const finalCategory = formData.category === Category.OTHERS 
      ? (formData.customCategory || 'Others') 
      : formData.category;

    const newPrompt = {
      title: formData.title,
      image: formData.image,
      prompt: formData.prompt,
      model: formData.model,
      category: finalCategory,
      aspect_ratio: formData.aspectRatio,
      copy_count: 0,
      likes: 0,
      views: 0,
      author: formData.author || 'Anonymous',
      type: formData.type,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t),
      story: formData.story,
      status: 'pending',
      gender: formData.gender
    };

    try {
      const { data, error } = await supabase.from('prompts').insert([newPrompt]).select();
      
      if (error) throw error;

      if (data) {
        onAdd(data[0] as unknown as Prompt);
        toast.success('Submitted for review! Admin will check it shortly.');
        navigate(user ? '/account' : '/');
      }
    } catch (err: any) {
      toast.error(`Submission failed: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectClasses = "w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-white/10 p-5 rounded-2xl text-xs font-black outline-none text-slate-900 dark:text-white transition-colors focus:border-yellow-400";

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="flex items-center space-x-6 mb-16">
        <div className="w-16 h-16 bg-black dark:bg-white rounded-3xl flex items-center justify-center text-white dark:text-black shadow-2xl">
          <Upload className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-5xl font-black tracking-tighter uppercase">Submit Creation</h1>
          <p className="text-gray-500 font-bold text-lg mt-2 tracking-tight">Show the world the art behind your prompts.</p>
        </div>
      </div>

      {!user && (
        <div className="bg-blue-500/10 border border-blue-500/20 p-8 rounded-[2rem] flex items-start space-x-6 mb-8 shadow-inner">
          <UserIcon className="w-6 h-6 text-blue-500 mt-1 shrink-0" />
          <p className="text-blue-800 dark:text-blue-400 font-bold leading-relaxed italic">
            You are submitting as a guest. To track your submission status and build your portfolio, please <button onClick={() => navigate('/login')} className="underline font-black hover:text-blue-300">Login</button> first.
          </p>
        </div>
      )}

      <div className="bg-yellow-400/10 border border-yellow-400/20 p-8 rounded-[2rem] flex items-start space-x-6 mb-16 shadow-inner">
        <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mt-1 shrink-0" />
        <p className="text-yellow-800 dark:text-yellow-400 font-bold leading-relaxed">
          Submission Quality Guidelines: Use high-res images, exact technical prompts, and provide as much metadata as possible. Submissions take 12-24 hours for review.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-16">
        {/* Core Info */}
        <section className="space-y-8">
          <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-400 border-b border-gray-100 dark:border-white/5 pb-4">Branding & Source</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Project Title*</label>
              <input 
                required
                type="text" 
                placeholder="e.g. Cyberpunk Samurai"
                className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-yellow-400/20 transition-all font-bold text-slate-900 dark:text-white"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            {!user && (
              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Creator Name*</label>
                <input 
                  required
                  type="text" 
                  placeholder="Your handle or name"
                  className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-yellow-400/20 font-bold text-slate-900 dark:text-white"
                  value={formData.author}
                  onChange={e => setFormData({...formData, author: e.target.value})}
                />
              </div>
            )}
            <div className={`space-y-3 ${user ? 'md:col-span-1' : 'md:col-span-2'}`}>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Media Type</label>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, type: 'image'})}
                  className={`flex-1 p-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${formData.type === 'image' ? 'bg-black text-white dark:bg-white dark:text-black shadow-xl' : 'bg-gray-100 dark:bg-white/5 text-gray-400'}`}
                >
                  Image
                </button>
                <button 
                  type="button" 
                  onClick={() => setFormData({...formData, type: 'video'})}
                  className={`flex-1 p-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${formData.type === 'video' ? 'bg-black text-white dark:bg-white dark:text-black shadow-xl' : 'bg-gray-100 dark:bg-white/5 text-gray-400'}`}
                >
                  Video
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Image/Video Direct Link*</label>
            <input 
              required
              type="text" 
              placeholder="Direct URL (e.g. Unsplash, Discord CDN, etc)"
              className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-yellow-400/20 font-bold text-slate-900 dark:text-white"
              value={formData.image}
              onChange={e => setFormData({...formData, image: e.target.value})}
            />
          </div>
        </section>

        {/* Technical Details */}
        <section className="space-y-8">
          <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-400 border-b border-gray-100 dark:border-white/5 pb-4">Engine Metadata</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Model</label>
              <select 
                className={selectClasses}
                value={formData.model}
                onChange={e => setFormData({...formData, model: e.target.value as AIModel})}
              >
                {Object.values(AIModel).map(m => <option key={m} value={m} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">{m}</option>)}
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</label>
              <select 
                className={selectClasses}
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value as Category})}
              >
                {Object.values(Category).map(c => <option key={c} value={c} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">{c}</option>)}
              </select>
              {formData.category === Category.OTHERS && (
                <div className="mt-2 animate-in slide-in-from-top-2">
                  <input 
                    type="text"
                    placeholder="Type new category..."
                    className="w-full bg-gray-50 dark:bg-slate-900/50 p-4 rounded-xl outline-none border border-yellow-400/30 font-bold text-xs"
                    value={formData.customCategory}
                    onChange={e => setFormData({...formData, customCategory: e.target.value})}
                  />
                </div>
              )}
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Subject Gender</label>
              <select 
                className={selectClasses}
                value={formData.gender}
                onChange={e => setFormData({...formData, gender: e.target.value as any})}
              >
                <option value="neutral">Neutral / Both</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Aspect Ratio</label>
              <select 
                className={selectClasses}
                value={formData.aspectRatio}
                onChange={e => setFormData({...formData, aspectRatio: e.target.value})}
              >
                {['1:1', '4:3', '3:4', '16:9', '9:16', '21:9'].map(ratio => (
                  <option key={ratio} value={ratio} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">{ratio}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* The Prompt */}
        <section className="space-y-8">
          <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-400 border-b border-gray-100 dark:border-white/5 pb-4">The Logic</h3>
          <div className="space-y-6">
             <div className="space-y-3">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">The Prompt*</label>
               <textarea 
                required
                rows={5}
                placeholder="Paste the generation prompt exactly as used..."
                className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 p-8 rounded-[2rem] outline-none focus:ring-4 focus:ring-yellow-400/20 italic font-bold text-lg leading-relaxed shadow-inner text-slate-900 dark:text-white"
                value={formData.prompt}
                onChange={e => setFormData({...formData, prompt: e.target.value})}
               />
             </div>
             <div className="space-y-3">
               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Creation Story (Optional)</label>
               <textarea 
                rows={3}
                placeholder="Tell the community about your process or inspiration..."
                className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 p-8 rounded-[2rem] outline-none focus:ring-4 focus:ring-blue-400/20 font-medium text-slate-900 dark:text-white"
                value={formData.story}
                onChange={e => setFormData({...formData, story: e.target.value})}
               />
             </div>
          </div>
        </section>

        <div className="flex justify-center pt-12">
          <button 
            type="submit"
            disabled={isSubmitting}
            className="flex items-center space-x-4 bg-black dark:bg-white text-white dark:text-black px-16 py-7 rounded-full font-black text-lg shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95 transition-all uppercase tracking-widest disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-6 h-6 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin"></div>
            ) : <Send className="w-6 h-6" />}
            <span>{isSubmitting ? 'Submitting...' : 'Send for Admin Review'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubmitPromptPage;
