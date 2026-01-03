
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { supabase } from './supabaseClient';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ImagesPage from './pages/ImagesPage';
import VideosPage from './pages/VideosPage';
import FavoritesPage from './pages/FavoritesPage';
import AdminPage from './pages/AdminPage';
import StudioPage from './pages/StudioPage';
import SubmitPromptPage from './pages/SubmitPromptPage';
import LoginPage from './pages/LoginPage';
import AccountPage from './pages/AccountPage';
import { TermsPage, PrivacyPage, FAQPage, ContactPage } from './pages/InfoPages';
import PromptModal from './components/PromptModal';
import { Prompt, SiteSettings, User, ContactMessage } from './types';
import { INITIAL_PROMPTS, INITIAL_SETTINGS } from './constants';
import toast from 'react-hot-toast';

const App: React.FC = () => {
  const [prompts, setPrompts] = React.useState<Prompt[]>([]);
  const [settings, setSettings] = React.useState<SiteSettings>(INITIAL_SETTINGS);
  const [currentUser, setCurrentUser] = React.useState<User | null>(null);
  const [guestCredits, setGuestCredits] = React.useState<number>(10);
  const [guestFavorites, setGuestFavorites] = React.useState<string[]>([]);
  const [messages, setMessages] = React.useState<ContactMessage[]>([]);
  const [darkMode, setDarkMode] = React.useState(() => localStorage.getItem('banana_theme') === 'dark');
  const [selectedPrompt, setSelectedPrompt] = React.useState<Prompt | null>(null);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(true);

  // Fetch data from Supabase on mount
  React.useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const { data: promptsData } = await supabase.from('prompts').select('*').order('created_at', { ascending: false });
        if (promptsData) {
          setPrompts(promptsData.map((p: any) => ({
            ...p,
            copyCount: p.copy_count || 0,
            aspectRatio: p.aspect_ratio || '1:1',
            createdAt: p.created_at,
            negativePrompt: p.negative_prompt
          })));
        }

        const { data: sData } = await supabase.from('site_settings').select('*').single();
        if (sData) {
          setSettings({
            siteName: sData.site_name,
            tagline: sData.tagline,
            logoUrl: sData.logo_url,
            faviconUrl: sData.favicon_url,
            footerText: sData.footer_text,
            contactEmail: sData.contact_email,
            apiKeys: sData.api_keys || [],
            socialLinks: sData.social_links || INITIAL_SETTINGS.socialLinks,
            seo: sData.seo || INITIAL_SETTINGS.seo,
            monetization: sData.monetization || INITIAL_SETTINGS.monetization
          });
        }

        const { data: messagesData } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
        if (messagesData) setMessages(messagesData);
      } catch (err) {
        console.error("Supabase load error:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();

    const localGuestFavs = localStorage.getItem('banana_guest_favorites');
    if (localGuestFavs) setGuestFavorites(JSON.parse(localGuestFavs));
    const localGuestCredits = localStorage.getItem('banana_guest_credits');
    if (localGuestCredits) setGuestCredits(parseInt(localGuestCredits, 10));
    const localUser = localStorage.getItem('banana_user');
    if (localUser) setCurrentUser(JSON.parse(localUser));
  }, []);

  const handleUpdateSettings = async (newSettings: SiteSettings) => {
    setSettings(newSettings);
    try {
      const dbPayload = {
        id: 1,
        site_name: newSettings.siteName,
        tagline: newSettings.tagline,
        logo_url: newSettings.logoUrl,
        favicon_url: newSettings.faviconUrl,
        footer_text: newSettings.footerText,
        contact_email: newSettings.contactEmail,
        api_keys: newSettings.apiKeys,
        social_links: newSettings.socialLinks,
        seo: newSettings.seo,
        monetization: newSettings.monetization
      };

      const { error } = await supabase.from('site_settings').upsert(dbPayload);
      if (error) {
        console.error("Supabase RLS/Update Error:", error);
        toast.error("Database sync failed. Check your Supabase Table RLS Policies.");
      } else {
        toast.success("Settings synchronized successfully");
      }
    } catch (err: any) {
      console.error("Settings Sync Catch:", err);
      toast.error('Sync error: ' + err.message);
    }
  };

  React.useEffect(() => {
    localStorage.setItem('banana_guest_favorites', JSON.stringify(guestFavorites));
    localStorage.setItem('banana_guest_credits', guestCredits.toString());
    localStorage.setItem('banana_user', JSON.stringify(currentUser));
  }, [guestFavorites, guestCredits, currentUser]);

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('banana_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleFavorite = (id: string) => {
    if (currentUser) {
      const isFav = currentUser.favorites.includes(id);
      const newFavs = isFav ? currentUser.favorites.filter(f => f !== id) : [...currentUser.favorites, id];
      setCurrentUser({ ...currentUser, favorites: newFavs });
    } else {
      const isFav = guestFavorites.includes(id);
      const newFavs = isFav ? guestFavorites.filter(f => f !== id) : [...guestFavorites, id];
      setGuestFavorites(newFavs);
    }
    return true;
  };

  const deductCredit = (amount = 1) => {
    if (currentUser) {
      if (currentUser.credits >= amount) {
        setCurrentUser({ ...currentUser, credits: currentUser.credits - amount });
        return true;
      }
    } else if (guestCredits >= amount) {
      setGuestCredits(prev => prev - amount);
      return true;
    }
    return false;
  };

  // Fixed handlePromptClick missing error
  const handlePromptClick = (prompt: Prompt) => {
    setSelectedPrompt(prompt);
  };

  const userOrGuestFavorites = currentUser ? currentUser.favorites : guestFavorites;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] dark:bg-brand-navy flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="font-black uppercase tracking-widest text-[10px] text-gray-400 italic">Synchronizing Site Data...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Toaster position="bottom-center" toastOptions={{ className: 'dark:bg-brand-navy dark:text-white rounded-3xl font-bold shadow-2xl border border-white/5' }} />
      <Layout 
        settings={settings} 
        onSearch={setSearchTerm} 
        user={currentUser} 
        onLogout={() => setCurrentUser(null)}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        favoriteCount={userOrGuestFavorites.length}
      >
        <Routes>
          <Route path="/" element={<HomePage settings={settings} prompts={prompts.filter(p => p.status === 'approved')} onPromptClick={handlePromptClick} onCopy={(id) => {}} searchTerm={searchTerm} user={currentUser} guestFavorites={guestFavorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/images" element={<ImagesPage prompts={prompts} onPromptClick={handlePromptClick} onCopy={(id) => {}} user={currentUser} guestFavorites={guestFavorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/videos" element={<VideosPage prompts={prompts} onPromptClick={handlePromptClick} onCopy={(id) => {}} user={currentUser} guestFavorites={guestFavorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/favorites" element={<FavoritesPage prompts={prompts} onPromptClick={handlePromptClick} onCopy={(id) => {}} user={currentUser} guestFavorites={guestFavorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/studio" element={<StudioPage user={currentUser} guestCredits={guestCredits} deductCredit={deductCredit} apiKeys={settings.apiKeys} />} />
          <Route path="/account" element={<AccountPage user={currentUser} prompts={prompts} onLogout={() => setCurrentUser(null)} onPromptClick={handlePromptClick} onCopy={(id) => {}} toggleFavorite={toggleFavorite} />} />
          <Route path="/contact" element={<ContactPage contactEmail={settings.contactEmail} onSendMessage={() => {}} />} />
          <Route path="/submit" element={<SubmitPromptPage onAdd={(p) => setPrompts([p, ...prompts])} user={currentUser} />} />
          <Route path="/login" element={<LoginPage onLogin={setCurrentUser} />} />
          <Route path="/admin" element={currentUser?.isAdmin ? <AdminPage prompts={prompts} settings={settings} messages={messages} onDeleteMessage={() => {}} onAddPrompt={() => {}} onDeletePrompt={() => {}} onUpdatePrompt={() => {}} onUpdateSettings={handleUpdateSettings} /> : <Navigate to="/" />} />
        </Routes>
      </Layout>
      <PromptModal 
        prompt={selectedPrompt} 
        onClose={() => setSelectedPrompt(null)} 
        onCopy={(id) => {}}
        user={currentUser}
        guestFavorites={guestFavorites}
        toggleFavorite={toggleFavorite}
      />
    </Router>
  );
};

export default App;
