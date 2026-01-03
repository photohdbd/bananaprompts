
export enum AIModel {
  MIDJOURNEY = 'Midjourney',
  DALL_E = 'DALL-E 3',
  STABLE_DIFFUSION = 'Stable Diffusion',
  FLUX = 'Flux',
  LEONARDO = 'Leonardo'
}

export enum Style {
  CINEMATIC = 'Cinematic',
  REALISTIC = 'Realistic',
  THREE_D = '3D Render',
  CARTOON = 'Cartoon',
  MINIMAL = 'Minimal',
  ANIME = 'Anime'
}

export enum Category {
  PORTRAIT = 'Portrait',
  ANIME = 'Anime',
  LOGO = 'Logo',
  PRODUCT = 'Product',
  UI = 'UI Design',
  CHARACTER = 'Character',
  BACKGROUND = 'Background',
  OTHERS = 'Others'
}

export interface Prompt {
  id: string;
  title: string;
  image: string;
  prompt: string;
  negativePrompt?: string;
  model: AIModel | string;
  category: Category | string;
  style?: Style | string;
  aspectRatio: string;
  seed?: number;
  copyCount: number;
  likes: number;
  views: number;
  author: string;
  isPremium?: boolean;
  createdAt: string;
  type: 'image' | 'video';
  tags?: string[];
  story?: string;
  status: 'approved' | 'pending' | 'rejected';
  gender?: 'male' | 'female' | 'neutral';
}

export interface User {
  id: string;
  username: string;
  email: string;
  credits: number;
  favorites: string[];
  isAdmin: boolean;
  isBanned?: boolean;
  submissionCount: number;
}

export interface ContactMessage {
  id: string;
  subject: string;
  message: string;
  email: string;
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl?: string;
  faviconUrl?: string;
  footerText: string;
  contactEmail: string;
  apiKeys: string[];
  socialLinks: {
    instagram: string;
    github: string;
    linkedin: string;
    twitter: string;
  };
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  monetization: {
    adSenseId: string;
    showAds: boolean;
  };
}
