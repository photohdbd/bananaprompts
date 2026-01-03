
import { AIModel, Category, Style, Prompt, SiteSettings } from './types';

const generatePrompts = (): Prompt[] => {
  const prompts: Prompt[] = [];
  const subjects = [
    { t: 'Neon Samurai', g: 'male', c: Category.CHARACTER },
    { t: 'Cyberpunk Geisha', g: 'female', c: Category.CHARACTER },
    { t: 'Vintage Astronaut', g: 'neutral', c: Category.BACKGROUND },
    { t: 'Steampunk Inventor', g: 'male', c: Category.CHARACTER },
    { t: 'Ethereal Forest Spirit', g: 'female', c: Category.ANIME },
    { t: 'Gothic Librarian', g: 'female', c: Category.PORTRAIT },
    { t: 'Desert Nomad', g: 'male', c: Category.CHARACTER },
    { t: 'Cybernetic Surgeon', g: 'female', c: Category.CHARACTER },
    { t: 'Nordic Warrior', g: 'male', c: Category.CHARACTER },
    { t: 'Greek Goddess Aphrodite', g: 'female', c: Category.PORTRAIT },
    { t: 'Mecha Pilot', g: 'neutral', c: Category.ANIME },
    { t: 'Futuristic Sneakers', g: 'neutral', c: Category.PRODUCT },
    { t: 'Art Deco Luxury Car', g: 'neutral', c: Category.PRODUCT },
    { t: 'Minimalist Tech Logo', g: 'neutral', c: Category.LOGO },
    { t: 'Crystal Cave', g: 'neutral', c: Category.BACKGROUND },
    { t: 'Floating City', g: 'neutral', c: Category.BACKGROUND },
    { t: 'Viking Shieldmaiden', g: 'female', c: Category.CHARACTER },
    { t: 'High Fantasy Paladin', g: 'male', c: Category.CHARACTER },
    { t: 'Noir Detective', g: 'male', c: Category.PORTRAIT },
    { t: 'Victorian Ghost', g: 'female', c: Category.PORTRAIT },
    { t: 'Solarpunk Architect', g: 'female', c: Category.CHARACTER },
    { t: 'Magical Girl Heroine', g: 'female', c: Category.ANIME },
    { t: 'Ancient Temple Guardian', g: 'neutral', c: Category.BACKGROUND },
    { t: 'Clockwork Dragon', g: 'neutral', c: Category.CHARACTER },
    { t: 'Underwater Mermaid', g: 'female', c: Category.CHARACTER },
    { t: 'Cyborg Mercenary', g: 'male', c: Category.CHARACTER },
    { t: 'Witch in a Candy Store', g: 'female', c: Category.CHARACTER },
    { t: 'Steam-Powered Robot', g: 'neutral', c: Category.CHARACTER },
    { t: 'Cyber-Pop Popstar', g: 'female', c: Category.CHARACTER },
    { t: 'Samurai in the Rain', g: 'male', c: Category.CHARACTER }
  ];

  const styles = [Style.CINEMATIC, Style.REALISTIC, Style.THREE_D, Style.CARTOON, Style.MINIMAL, Style.ANIME];
  const models = [AIModel.MIDJOURNEY, AIModel.DALL_E, AIModel.FLUX, AIModel.STABLE_DIFFUSION];

  for (let i = 1; i <= 92; i++) {
    const subject = subjects[i % subjects.length];
    const style = styles[i % styles.length];
    const model = models[i % models.length];
    const id = i.toString();
    
    prompts.push({
      id,
      title: `${subject.t.toUpperCase()} #${i}`,
      image: `https://picsum.photos/seed/prompt${i + 500}/800/${Math.floor(Math.random() * 400) + 800}`,
      prompt: `Masterpiece AI creation of ${subject.t}, ${style} aesthetic, high-fidelity details, ${model} v6.0 generation, volumetric lighting, ultra-sharp 8k resolution, trending on ArtStation, curated artistic composition, ${style === Style.CINEMATIC ? 'wide-angle cinematic view' : 'studio portrait style'}.`,
      model,
      category: subject.c,
      style,
      aspectRatio: i % 2 === 0 ? '1:1' : '9:16',
      copyCount: Math.floor(Math.random() * 2000) + 100,
      likes: Math.floor(Math.random() * 1500) + 50,
      views: Math.floor(Math.random() * 10000) + 500,
      author: i % 4 === 0 ? 'StudioBanana' : (i % 3 === 0 ? 'BKD' : '@tariqHasanSyed'),
      isPremium: i % 12 === 0,
      createdAt: new Date(Date.now() - i * 3600000).toISOString(),
      type: 'image',
      status: 'approved',
      gender: subject.g as any,
      tags: [subject.t.toLowerCase().split(' ')[0], style.toLowerCase(), model.toLowerCase().replace(' ', '')]
    });
  }
  return prompts;
};

export const INITIAL_PROMPTS: Prompt[] = generatePrompts();

export const INITIAL_SETTINGS: SiteSettings = {
  siteName: 'BANANA PROMPTS',
  tagline: 'Discover trending AI prompts\nand masterpieces that inspire.',
  footerText: '2025 Banana Prompts Global',
  faviconUrl: '',
  logoUrl: '',
  contactEmail: 'hello@bananaprompts.xyz',
  apiKeys: [
    "AIzaSyAcnK20iEW_pKUOGJ722WVhBnlL_XjFZV8",
    "AIzaSyB-3g4iOeo184XTe97CH7a1Yd_KnBcDJ1k",
    "AIzaSyCSnmbd39fJW90TbxEjZfWcLZV0O1JtPaw",
    "AIzaSyCd6MFkFpxi3egSj9DAcIBf-OrJS9XC-NM",
    "AIzaSyDVLt8Mrfb3XxvAkmTwsWXgzpiewOgi5CI"
  ],
  socialLinks: {
    instagram: 'https://instagram.com/bananaprompts',
    github: 'https://github.com/bananaprompts',
    linkedin: 'https://linkedin.com/company/bananaprompts',
    twitter: 'https://x.com/bananaprompts'
  },
  seo: {
    title: 'Banana Prompts - #1 AI Image Gallery',
    description: 'Explore thousands of Midjourney and DALL-E prompts.',
    ogImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995'
  },
  monetization: {
    adSenseId: '',
    showAds: false
  }
};
