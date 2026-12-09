export type RoutePath =
  | '/'
  | '/tamil-fonts'
  | '/english-fonts'
  | '/font-preview'
  | '/video-apps'
  | '/photo-apps'
  | '/wallpapers'
  | '/resources'
  | '/privacy-policy'
  | '/disclaimer'
  | '/terms'
  | '/about'
  | '/contact'
  | '/copyright-policy'
  | '/cookie-policy'
  | '/advertisement-disclosure'
  | `/redirect/step-1/${string}`
  | `/redirect/step-2/${string}`;

export type TamilFontCategory =
  | 'Stylish Tamil Fonts'
  | 'Modern Tamil Fonts'
  | 'Traditional Tamil Fonts'
  | 'Calligraphy Fonts'
  | 'Handwriting Fonts'
  | 'Bold Tamil Fonts'
  | 'Cinematic Fonts'
  | 'Wedding Invitation Fonts'
  | 'Poster Design Fonts'
  | 'Logo Design Fonts';

export type EnglishFontCategory =
  | 'Aesthetic Fonts'
  | 'Stylish Fonts'
  | 'Cursive Fonts'
  | 'Signature Fonts'
  | 'Calligraphy Fonts'
  | 'Handwriting Fonts'
  | 'Bold Fonts'
  | 'Luxury Fonts'
  | 'Gaming Fonts'
  | 'Vintage Fonts'
  | 'Cinematic Fonts'
  | 'Modern Fonts';

export interface FontItem {
  id: string;
  name: string;
  family: string;
  googleFamily: string;
  weight: number;
  widthPercent?: number;
  italic?: boolean;
  letterSpacing?: string;
  language: 'tamil' | 'english';
  category: TamilFontCategory | EnglishFontCategory;
  sampleText: string;
  alphabetPreview?: string;
  format: 'WOFF2 / TTF';
  license: string;
  designer: string;
  officialUrl: string;
}

export interface EditingApp {
  id: string;
  name: string;
  type: 'video' | 'photo';
  developer: string;
  officialSite: string;
  description: string;
  features: string[];
  platforms: string[];
  accentColor: string;
  monogram: string;
  badgeNote: string;
}

export type MaterialCategory =
  | 'Tamil Editing Materials'
  | 'English Editing Materials'
  | 'Lightroom Presets'
  | 'Video Overlays'
  | 'PNG Images'
  | 'Green Screen Materials'
  | 'Wedding Editing Resources'
  | 'Cinematic Backgrounds'
  | 'Premium Wallpapers'
  | 'Logo Resources'
  | 'Intro Templates';

export interface ResourceMaterial {
  id: string;
  title: string;
  category: MaterialCategory;
  format: string;
  resolution: string;
  license: string;
  description: string;
  imageUrl?: string;
  generatorPreset?: 'prism' | 'waveform' | 'frame' | 'lut' | 'greenscreen' | 'wedding' | 'logo' | 'intro';
  downloadFileName: string;
}

export interface WallpaperAsset {
  id: string;
  title: string;
  kind: 'Desktop 4K Wallpaper' | 'Mobile 9:16 Wallpaper' | 'Cinematic Background';
  resolution: string;
  aspect: '16:9' | '9:16';
  imageUrl?: string;
  proceduralTheme?: {
    bg1: string;
    bg2: string;
    accent: string;
    pattern: 'prism' | 'mesh' | 'rings' | 'horizon' | 'monolith' | 'grid';
  };
  fileName: string;
}

export interface EducationalArticle {
  id: string;
  title: string;
  readTime: string;
  category: string;
  summary: string;
  paragraphs: string[];
}
