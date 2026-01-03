
import React from 'react';
import { Prompt, SiteSettings, User, ContactMessage, Category, AIModel } from '../types';
import { 
  LayoutDashboard, Settings, Globe, CheckCircle, XCircle, Users, 
  Trash2, Image as ImageIcon, MessageSquare, Mail, Link as LinkIcon, Edit3, Type, UserPlus, ShieldOff, Search, Plus, Key, Video, Filter, Save, X, Palette
} from 'lucide-react';
import toast from 'react-hot-toast';

interface AdminPageProps {
  prompts: Prompt[];
  settings: SiteSettings;
  messages: ContactMessage[];
  onDeleteMessage: (id: string) => void;
  onAddPrompt: (prompt: Prompt) => void;
  onDeletePrompt: (id: string) => void;
  onUpdatePrompt: (p: Prompt) => void;
  onUpdateSettings: (settings: SiteSettings) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ prompts, settings, messages, onDeleteMessage, onAddPrompt, onDeletePrompt, onUpdatePrompt, onUpdateSettings }) => {
  const [activeTab, setActiveTab] = React.useState<'dashboard' | 'submissions' | 'messages' | 'prompts' | 'users' | 'settings'>('dashboard');
  const [editingPromptId, setEditingPromptId] = React.useState<string | null>(null);
  const [editFormData, setEditFormData] = React.useState<Partial<Prompt>>({});
  const [promptSearch, setPromptSearch] = React.useState('');
  
  const handleSettingsUpdate = (key: string, value: any) => {
    onUpdateSettings({ ...settings, [key]: value });
  };

  const handleSEOUpdate = (key: keyof typeof settings.seo, value: string) => {
    onUpdateSettings({
      ...settings,
      seo: { ...settings.seo, [key]: value }
    });
  };

  const handleSocialUpdate = (key: keyof typeof settings.socialLinks, value: string) => {
    onUpdateSettings({
      ...settings,
      socialLinks: { ...settings.socialLinks, [key]: value }
    });
  };

  const pendingPrompts = prompts.filter(p => p.status === 'pending');
  const filteredPrompts = prompts.filter(p => 
    p.title.toLowerCase().includes(promptSearch.toLowerCase()) || 
    p.author.toLowerCase().includes(promptSearch.toLowerCase())
  );

  const startEditing = (p: Prompt) => {
    setEditingPromptId(p.id);
    setEditFormData({ ...p });
  };

  const saveEdit = () => {
    if (editingPromptId && editFormData) {
      onUpdatePrompt(editFormData as Prompt);
      setEditingPromptId(null);
      toast.success('Prompt updated successfully');
    }
  };

  const handleReview = (id: string, action: 'approved' | 'rejected') => {
    const prompt = prompts.find(p => p.id === id);
    if (!prompt) return;
    if (action === 'rejected') {
      onDeletePrompt(id);
      toast.success('Prompt removed');
    } else {
      onUpdatePrompt({ ...prompt, status: 'approved' });
      toast.success('Prompt approved');
    }
  };

  const handleDeletePrompt = (id: string) => {
    if (confirm('Permanently remove this prompt from the library?')) {
      onDeletePrompt(id);
      toast.success('Prompt deleted');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-16 flex flex-col lg:flex-row gap-12 animate-in fade-in duration-500">
      {/* Sidebar */}
      <div className="w-full lg:w-80 space-y-4">
        {[
          { id: 'dashboard', icon: LayoutDashboard, label: 'Control' },
          { id: 'submissions', icon: CheckCircle, label: 'Queue', badge: pendingPrompts.length },
          { id: 'prompts', icon: ImageIcon, label: 'Library' },
          { id: 'messages', icon: MessageSquare, label: 'Messages', badge: messages.length },
          { id: 'settings', icon: Settings, label: 'Settings' },
        ].map((tab) => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`w-full flex items-center justify-between px-8 py-5 rounded-full transition-all font-black text-[10px] uppercase tracking-[0.2em] shadow-box border ${
              activeTab === tab.id 
                ? 'bg-black dark:bg-white text-white dark:text-black scale-105 shadow-xl' 
                : 'bg-white dark:bg-slate-800/50 text-slate-400 hover:text-black dark:hover:text-white border-transparent'
            }`}
          >
            <div className="flex items-center space-x-4">
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </div>
            {tab.badge ? (
              <span className="bg-red-500 text-white text-[9px] px-2 py-0.5 rounded-full font-black">{tab.badge}</span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-12">
        {activeTab === 'dashboard' && (
          <div className="space-y-12">
            <h2 className="text-5xl font-black tracking-tighter uppercase">Systems Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-black text-white p-12 rounded-[3rem] shadow-box">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 mb-4">Total Prompts</p>
                <p className="text-7xl font-black tracking-tighter">{prompts.length}</p>
              </div>
              <div className="bg-white dark:bg-slate-800/50 p-12 rounded-[3rem] shadow-box border border-gray-100 dark:border-white/5">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4">Messages</p>
                <p className="text-7xl font-black tracking-tighter text-yellow-500">{messages.length}</p>
              </div>
              <div className="bg-yellow-400 text-black p-12 rounded-[3rem] shadow-box">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 mb-4">Pending</p>
                <p className="text-7xl font-black tracking-tighter">{pendingPrompts.length}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-12 animate-in slide-in-from-bottom-4">
            <h2 className="text-5xl font-black tracking-tighter uppercase">Site Configuration</h2>
            
            {/* Branding Section */}
            <div className="bg-white dark:bg-slate-800/50 p-12 rounded-[3rem] shadow-box border border-gray-100 dark:border-white/5 space-y-10">
               <div className="flex items-center space-x-4 border-b border-gray-100 dark:border-white/5 pb-6">
                 <Palette className="w-5 h-5 text-yellow-500" />
                 <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-400">Identity & Branding</h3>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Site Name</label>
                    <input 
                      className="w-full bg-gray-50 dark:bg-slate-900/50 p-5 rounded-2xl outline-none font-bold text-sm shadow-inner border border-transparent focus:border-yellow-400/50 transition-all"
                      value={settings.siteName}
                      onChange={(e) => handleSettingsUpdate('siteName', e.target.value)}
                    />
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Logo URL (Transparent PNG)</label>
                    <input 
                      className="w-full bg-gray-50 dark:bg-slate-900/50 p-5 rounded-2xl outline-none font-bold text-sm shadow-inner border border-transparent focus:border-yellow-400/50 transition-all"
                      value={settings.logoUrl || ''}
                      placeholder="https://example.com/logo.png"
                      onChange={(e) => handleSettingsUpdate('logoUrl', e.target.value)}
                    />
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Favicon URL (.ico or .png)</label>
                    <input 
                      className="w-full bg-gray-50 dark:bg-slate-900/50 p-5 rounded-2xl outline-none font-bold text-sm shadow-inner border border-transparent focus:border-yellow-400/50 transition-all"
                      value={settings.faviconUrl || ''}
                      placeholder="https://example.com/favicon.png"
                      onChange={(e) => handleSettingsUpdate('faviconUrl', e.target.value)}
                    />
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Email</label>
                    <input 
                      className="w-full bg-gray-50 dark:bg-slate-900/50 p-5 rounded-2xl outline-none font-bold text-sm shadow-inner border border-transparent focus:border-yellow-400/50 transition-all"
                      value={settings.contactEmail}
                      onChange={(e) => handleSettingsUpdate('contactEmail', e.target.value)}
                    />
                 </div>
                 <div className="space-y-3 md:col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hero Tagline</label>
                    <textarea 
                      rows={2}
                      className="w-full bg-gray-50 dark:bg-slate-900/50 p-5 rounded-2xl outline-none font-bold text-sm shadow-inner border border-transparent focus:border-yellow-400/50 transition-all"
                      value={settings.tagline}
                      onChange={(e) => handleSettingsUpdate('tagline', e.target.value)}
                    />
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Footer Disclaimer</label>
                    <input 
                      className="w-full bg-gray-50 dark:bg-slate-900/50 p-5 rounded-2xl outline-none font-bold text-sm shadow-inner border border-transparent focus:border-yellow-400/50 transition-all"
                      value={settings.footerText}
                      onChange={(e) => handleSettingsUpdate('footerText', e.target.value)}
                    />
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SEO Title</label>
                    <input 
                      className="w-full bg-gray-50 dark:bg-slate-900/50 p-5 rounded-2xl outline-none font-bold text-sm shadow-inner border border-transparent focus:border-yellow-400/50 transition-all"
                      value={settings.seo.title}
                      onChange={(e) => handleSEOUpdate('title', e.target.value)}
                    />
                 </div>
               </div>
            </div>

            {/* Social Grid */}
            <div className="bg-white dark:bg-slate-800/50 p-12 rounded-[3rem] shadow-box border border-gray-100 dark:border-white/5 space-y-10">
               <div className="flex items-center space-x-4 border-b border-gray-100 dark:border-white/5 pb-6">
                 <Globe className="w-5 h-5 text-blue-500" />
                 <h3 className="text-xs font-black uppercase tracking-[0.4em] text-slate-400">Social Grid Links</h3>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {(Object.keys(settings.socialLinks) as Array<keyof typeof settings.socialLinks>).map((key) => (
                    <div key={key} className="space-y-3">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{key}</label>
                       <div className="relative group">
                          <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-yellow-400 transition-colors" />
                          <input 
                            className="w-full bg-gray-50 dark:bg-slate-900/50 p-5 pl-12 rounded-2xl outline-none font-bold text-xs shadow-inner border border-transparent focus:border-yellow-400/50 transition-all"
                            value={settings.socialLinks[key]}
                            onChange={(e) => handleSocialUpdate(key, e.target.value)}
                          />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
            
            <button 
              onClick={() => toast.success('Settings saved. Refresh the site to see changes.')}
              className="w-full bg-black dark:bg-white text-white dark:text-black font-black py-8 rounded-full uppercase tracking-[0.3em] text-[12px] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <Save className="w-5 h-5" /> Force Sync & Deploy
            </button>
          </div>
        )}

        {/* Other tabs follow original logic */}
        {activeTab === 'submissions' && (
          <div className="space-y-12">
            <h2 className="text-5xl font-black tracking-tighter uppercase">Submissions Queue</h2>
            <div className="space-y-8">
              {pendingPrompts.length === 0 ? (
                <div className="py-32 text-center bg-white dark:bg-slate-800/50 rounded-[3rem] border-2 border-dashed border-gray-100 dark:border-white/5">
                   <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Queue is clear</p>
                </div>
              ) : (
                pendingPrompts.map(p => (
                  <div key={p.id} className="bg-white dark:bg-slate-800/50 p-10 rounded-[3rem] shadow-box border border-gray-100 dark:border-white/5 flex flex-col md:flex-row items-center gap-10">
                    <div className="w-40 h-40 rounded-[2rem] overflow-hidden border border-gray-100 dark:border-white/10 shrink-0">
                      <img src={p.image} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                         <h3 className="text-2xl font-black uppercase tracking-tighter">{p.title}</h3>
                         <span className="text-[10px] font-black text-slate-400 uppercase">By {p.author}</span>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 italic font-medium leading-relaxed">"{p.prompt}"</p>
                    </div>
                    <div className="flex flex-row md:flex-col gap-3">
                       <button onClick={() => handleReview(p.id, 'approved')} className="p-4 bg-green-500 text-white rounded-2xl hover:scale-105 transition-all shadow-lg"><CheckCircle className="w-6 h-6" /></button>
                       <button onClick={() => handleReview(p.id, 'rejected')} className="p-4 bg-red-500 text-white rounded-2xl hover:scale-105 transition-all shadow-lg"><Trash2 className="w-6 h-6" /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'prompts' && (
          <div className="space-y-12">
            <div className="flex items-center justify-between">
              <h2 className="text-5xl font-black tracking-tighter uppercase">Prompts Library</h2>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text"
                  placeholder="Search titles..."
                  className="bg-white dark:bg-slate-800/50 border border-gray-100 dark:border-white/5 p-4 pl-12 rounded-2xl outline-none font-bold text-xs"
                  value={promptSearch}
                  onChange={(e) => setPromptSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800/50 rounded-[3rem] shadow-box border border-gray-100 dark:border-white/5 overflow-hidden">
               <table className="w-full text-left">
                 <thead>
                    <tr className="border-b border-gray-100 dark:border-white/5">
                      <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Creation</th>
                      <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                    {filteredPrompts.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                        <td className="px-10 py-6">
                           <div className="flex items-center space-x-6">
                             <div className="w-16 h-16 rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shrink-0">
                               <img src={p.image} className="w-full h-full object-cover" alt="" />
                             </div>
                             <div className="flex flex-col">
                               <span className="font-black text-slate-900 dark:text-white uppercase tracking-tight">{p.title}</span>
                             </div>
                           </div>
                        </td>
                        <td className="px-10 py-6">
                           <div className="flex items-center space-x-3">
                             <button onClick={() => startEditing(p)} className="p-3 bg-gray-100 dark:bg-white/10 rounded-xl hover:text-yellow-500 transition-all"><Edit3 className="w-4 h-4" /></button>
                             <button onClick={() => handleDeletePrompt(p.id)} className="p-3 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"><Trash2 className="w-4 h-4" /></button>
                           </div>
                        </td>
                      </tr>
                    ))}
                 </tbody>
               </table>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-12">
            <h2 className="text-5xl font-black tracking-tighter uppercase">Inbound Messages</h2>
            <div className="space-y-6">
              {messages.map(m => (
                <div key={m.id} className="bg-white dark:bg-slate-800/50 p-10 rounded-[2.5rem] shadow-box border border-gray-100 dark:border-white/5 flex flex-col space-y-6 relative group">
                  <button onClick={() => onDeleteMessage(m.id)} className="absolute top-8 right-8 p-3 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-red-50 dark:bg-red-500/10 rounded-xl hover:bg-red-500 hover:text-white">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="flex items-center space-x-4">
                     <Mail className="w-5 h-5 text-yellow-500" />
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.email}</span>
                  </div>
                  <div>
                    <h4 className="text-2xl font-black uppercase tracking-tight text-slate-900 dark:text-white mb-2">{m.subject || '(No Subject)'}</h4>
                    <p className="text-slate-500 dark:text-slate-400 italic font-bold text-sm">"{m.message}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Edit Prompt Modal */}
      {editingPromptId && editFormData && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setEditingPromptId(null)} />
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] p-10 shadow-2xl space-y-8 animate-in zoom-in-95 duration-200">
             <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black uppercase tracking-tighter">Modify Prompt</h3>
                <button onClick={() => setEditingPromptId(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full"><X className="w-6 h-6" /></button>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Title</label>
                   <input className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 p-4 rounded-xl font-bold text-sm" value={editFormData.title} onChange={(e) => setEditFormData({...editFormData, title: e.target.value})} />
                </div>
                <div className="md:col-span-2 space-y-2">
                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Prompt Content</label>
                   <textarea rows={4} className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 p-4 rounded-xl font-bold text-sm italic" value={editFormData.prompt} onChange={(e) => setEditFormData({...editFormData, prompt: e.target.value})} />
                </div>
             </div>

             <div className="flex justify-end pt-6 border-t border-gray-100 dark:border-white/5">
                <button onClick={saveEdit} className="bg-black dark:bg-white text-white dark:text-black px-12 py-4 rounded-full font-black uppercase text-[10px] tracking-widest flex items-center gap-3 shadow-xl hover:scale-105 transition-all">
                  <Save className="w-4 h-4" /> Save Modifications
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
