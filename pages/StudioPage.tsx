
import { Sparkles, Wand2, Copy, Send, Zap, Lock, Upload, Image as ImageIcon, RotateCcw, Download, Loader2 } from 'lucide-react';
import { generateAIPrompt, generateAIImage } from '../services/geminiService';
import { Category, Style, User } from '../types';
import toast from 'react-hot-toast';
import { useNavigate, useLocation } from 'react-router-dom';
import React from 'react';

interface StudioPageProps {
  user: User | null;
  guestCredits: number;
  deductCredit: (amount?: number) => boolean;
  apiKeys: string[];
}

const StudioPage: React.FC<StudioPageProps> = ({ user, guestCredits, deductCredit, apiKeys }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [subject, setSubject] = React.useState('');
  const [style, setStyle] = React.useState(Style.CINEMATIC);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = React.useState(false);
  const [result, setResult] = React.useState<{ prompt: string; negativePrompt: string } | null>(null);
  const [generatedImage, setGeneratedImage] = React.useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = React.useState<string | null>(null);

  const currentCredits = user ? user.credits : guestCredits;

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const p = params.get('prompt');
    if (p) {
      setSubject(decodeURIComponent(p));
      toast.success('Prompt loaded from gallery');
    }
  }, [location]);

  const handleRefinePrompt = async () => {
    if (currentCredits <= 0) return toast.error('Out of credits!');
    if (!subject) return toast.error('Enter a subject first');
    
    setIsGenerating(true);
    try {
      const data = await generateAIPrompt(subject, style, apiKeys);
      deductCredit(1);
      setResult(data);
      toast.success('Prompt Refined! 1 Credit used.');
    } catch (e: any) {
      console.error("Refinement Error:", e);
      toast.error(e.message || 'Refinement failed. Check your API settings.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateImage = async () => {
    if (currentCredits < 2) return toast.error('Need at least 2 credits for image generation');
    if (!subject && !result?.prompt) return toast.error('Prompt is required');
    
    setIsGeneratingImage(true);
    try {
      const promptToUse = result?.prompt || subject;
      const imageUrl = await generateAIImage(promptToUse, uploadedImage || undefined, apiKeys);
      
      if (imageUrl) {
        deductCredit(2);
        setGeneratedImage(imageUrl);
        toast.success('Image Generated! 2 Credits used.');
      } else {
        toast.error('Failed to generate image.');
      }
    } catch (e: any) {
      console.error("AI Generation Error:", e);
      // Clean up the error message if it's a JSON string from the SDK
      let msg = e.message || 'AI Generation error.';
      if (msg.includes('429')) msg = "Quota Exceeded (429). All API keys are currently exhausted.";
      if (msg.includes('403')) msg = "Access Denied (403). API keys might be invalid or restricted.";
      
      toast.error(msg);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        toast.success('Reference image loaded');
      };
      reader.readAsDataURL(file);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <div className="inline-flex items-center space-x-2 bg-yellow-400/10 text-yellow-500 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
          <Zap className="w-3 h-3 fill-current" />
          <span>Professional Generation Suite</span>
        </div>
        <h1 className="text-5xl font-black mb-4 tracking-tighter uppercase">The Creator Studio</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto font-medium">Engineer logic and generate visuals with Google's most advanced Gemini models.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 p-10 rounded-[2.5rem] shadow-box">
             <div className="flex justify-between items-center mb-10">
               <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-gray-400">Engineering Module</h3>
               <span className={`text-[9px] font-black px-3 py-1 rounded-full ${user ? 'bg-yellow-400 text-black' : 'bg-blue-500 text-white'}`}>
                 {currentCredits} {user ? 'USER' : 'GUEST'} CREDITS
               </span>
             </div>
             
             <div className="space-y-8">
                {/* Reference Upload */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Image Reference (Optional)</label>
                  <div className="relative group border-2 border-dashed border-gray-100 dark:border-white/10 rounded-2xl p-6 hover:border-yellow-400 transition-all cursor-pointer">
                    <input 
                      type="file" 
                      accept="image/*"
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                      onChange={handleImageUpload}
                    />
                    {uploadedImage ? (
                      <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-4">
                           <img src={uploadedImage} className="w-16 h-16 rounded-lg object-cover" alt="ref" />
                           <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Reference Loaded</p>
                         </div>
                         <button onClick={(e) => { e.preventDefault(); setUploadedImage(null); }} className="text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors">
                            <RotateCcw className="w-4 h-4" />
                         </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center space-y-2 py-4">
                         <Upload className="w-8 h-8 text-gray-300 group-hover:text-yellow-400 transition-colors" />
                         <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Image-to-Image Mode</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Subject or Concept</label>
                  <textarea 
                    rows={4}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Describe what you want to see..."
                    className="w-full bg-gray-50 dark:bg-slate-900/50 border border-gray-100 dark:border-white/5 p-5 rounded-2xl outline-none focus:ring-4 focus:ring-yellow-400/20 text-sm font-bold shadow-inner dark:text-white"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stylistic Preset</label>
                  <select 
                    value={style}
                    onChange={(e) => setStyle(e.target.value as Style)}
                    className="w-full bg-gray-50 dark:bg-slate-900/50 border border-gray-100 dark:border-white/5 p-5 rounded-2xl outline-none text-xs font-black uppercase tracking-widest text-slate-900 dark:text-white"
                  >
                    {Object.values(Style).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={handleRefinePrompt}
                    disabled={isGenerating || isGeneratingImage}
                    className="flex-1 bg-gray-100 dark:bg-white/10 text-slate-900 dark:text-white font-black py-6 rounded-2xl flex items-center justify-center space-x-3 hover:scale-[1.02] transition-all disabled:opacity-50 uppercase text-[9px] tracking-widest"
                  >
                    {isGenerating ? <Loader2 className="w-4 h-4 text-blue-500 animate-spin" /> : <Wand2 className="w-4 h-4 text-blue-500" />}
                    <span>{isGenerating ? 'Refining...' : 'Refine (1c)'}</span>
                  </button>
                  <button 
                    onClick={handleGenerateImage}
                    disabled={isGenerating || isGeneratingImage}
                    className="flex-1 bg-black dark:bg-white text-white dark:text-black font-black py-6 rounded-2xl flex items-center justify-center space-x-3 hover:scale-[1.02] transition-all disabled:opacity-50 shadow-2xl uppercase text-[9px] tracking-widest"
                  >
                    {isGeneratingImage ? <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" /> : <Sparkles className="w-4 h-4 text-yellow-500" />}
                    <span>{isGeneratingImage ? 'Visualizing...' : 'Generate (2c)'}</span>
                  </button>
                </div>

                {!user && (
                   <p className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-widest mt-4">
                     Log in to get <span className="text-yellow-500">50 Credits</span> daily!
                   </p>
                )}
             </div>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-7 space-y-8">
          {/* Image Result */}
          {generatedImage && (
            <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-[3rem] p-4 shadow-box overflow-hidden group animate-in zoom-in duration-500">
               <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-black">
                 <img src={generatedImage} alt="Generated" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                    <a href={generatedImage} download="banana-art.png" className="p-4 bg-white text-black rounded-full hover:scale-110 transition-all">
                      <Download className="w-6 h-6" />
                    </a>
                 </div>
               </div>
            </div>
          )}

          {/* Prompt Result */}
          {result ? (
            <div className="bg-white dark:bg-white/5 border border-yellow-400/20 p-12 rounded-[3rem] shadow-box relative overflow-hidden animate-in slide-in-from-bottom duration-500">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 blur-[60px] rounded-full" />
                 
                 <div className="flex justify-between items-center mb-10">
                    <div className="flex items-center space-x-4">
                       <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
                          <Send className="w-5 h-5 text-black" />
                       </div>
                       <h3 className="font-black text-2xl uppercase tracking-tighter">Technical Output</h3>
                    </div>
                    <button onClick={() => copyToClipboard(result.prompt)} className="flex items-center space-x-2 text-[10px] font-black text-blue-500 hover:underline uppercase tracking-widest">
                      <Copy className="w-4 h-4" />
                      <span>Copy Prompt</span>
                    </button>
                 </div>
                 
                 <div className="p-10 bg-gray-50 dark:bg-slate-900/50 rounded-[2.5rem] border border-gray-100 dark:border-white/5 text-xl md:text-3xl leading-relaxed italic font-bold text-slate-800 dark:text-slate-100 shadow-inner mb-10 select-all">
                   "{result.prompt}"
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-gray-100 dark:border-white/5">
                    <div>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 block">Negative Constraints</span>
                      <p className="text-sm text-red-500/80 font-black italic">"{result.negativePrompt}"</p>
                    </div>
                    <div className="flex items-center justify-end">
                       <button onClick={() => {setResult(null); setGeneratedImage(null);}} className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white">Clear Canvas</button>
                    </div>
                 </div>
            </div>
          ) : !generatedImage && (
            <div className="h-full min-h-[500px] border-4 border-dashed border-gray-100 dark:border-white/5 rounded-[4rem] flex flex-col items-center justify-center p-20 text-center">
              <div className="w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-full flex items-center justify-center mb-8">
                <ImageIcon className="w-10 h-10 text-gray-200 dark:text-gray-800" />
              </div>
              <h4 className="text-2xl font-black uppercase tracking-tight mb-4">Awaiting Signal</h4>
              <p className="text-gray-400 font-medium max-w-sm leading-relaxed">Choose a prompt, style, and optional reference image to begin AI processing.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudioPage;
