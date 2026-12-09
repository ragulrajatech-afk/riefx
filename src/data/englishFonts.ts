import { EnglishFontCategory, FontItem } from '../types';

export const ENGLISH_CATEGORIES: EnglishFontCategory[] = [
  'Aesthetic Fonts',
  'Stylish Fonts',
  'Cursive Fonts',
  'Signature Fonts',
  'Calligraphy Fonts',
  'Handwriting Fonts',
  'Bold Fonts',
  'Luxury Fonts',
  'Gaming Fonts',
  'Vintage Fonts',
  'Cinematic Fonts',
  'Modern Fonts',
];

interface EnglishSpec {
  name: string;
  weight?: number;
  category: EnglishFontCategory;
  sample: string;
  designer: string;
  license?: string;
}

const ENGLISH_SPECS: EnglishSpec[] = [
  // 1. Aesthetic Fonts (9)
  { name: 'Cormorant Garamond', weight: 500, category: 'Aesthetic Fonts', sample: 'Timeless Editorial Contrast', designer: 'Christian Thalmann' },
  { name: 'Playfair Display', weight: 600, category: 'Aesthetic Fonts', sample: 'Refined Visual Storytelling', designer: 'Claus Eggers Sørensen' },
  { name: 'DM Serif Display', weight: 400, category: 'Aesthetic Fonts', sample: 'Monochrome Studio Aesthetics', designer: 'Colophon Foundry' },
  { name: 'Fraunces', weight: 500, category: 'Aesthetic Fonts', sample: 'Soft Expressive Serifs', designer: 'Undercase Type' },
  { name: 'Bodoni Moda', weight: 500, category: 'Aesthetic Fonts', sample: 'High Fashion Typography', designer: 'Owen Earl' },
  { name: 'Libre Baskerville', weight: 400, category: 'Aesthetic Fonts', sample: 'Crisp Classic Proportions', designer: 'Impallari Type' },
  { name: 'Instrument Serif', weight: 400, category: 'Aesthetic Fonts', sample: 'Minimalist Art Direction', designer: 'Instrument' },
  { name: 'Prata', weight: 400, category: 'Aesthetic Fonts', sample: 'Sharp Hairline Serifs', designer: 'Cyreal' },
  { name: 'Italiana', weight: 400, category: 'Aesthetic Fonts', sample: 'Sculpted Runway Letterforms', designer: 'Santiago Orozco' },

  // 2. Stylish Fonts (9)
  { name: 'Syne', weight: 700, category: 'Stylish Fonts', sample: 'Avant-Garde Motion Titles', designer: 'Bonjour Monde' },
  { name: 'Righteous', weight: 400, category: 'Stylish Fonts', sample: 'Geometric Retro Futurism', designer: 'Astigmatic' },
  { name: 'Poiret One', weight: 400, category: 'Stylish Fonts', sample: 'Art Deco Linear Elegance', designer: 'Denis Masharov' },
  { name: 'Cinzel Decorative', weight: 700, category: 'Stylish Fonts', sample: 'Ornamental Title Craft', designer: 'Natanael Gama' },
  { name: 'Abril Fatface', weight: 400, category: 'Stylish Fonts', sample: 'Bold Magazine Cover Impact', designer: 'TypeTogether' },
  { name: 'Monoton', weight: 400, category: 'Stylish Fonts', sample: 'NEON PRISM DISPLAY', designer: 'Vernon Adams' },
  { name: 'Major Mono Display', weight: 400, category: 'Stylish Fonts', sample: 'experimental modular grid', designer: 'Emre Parlak' },
  { name: 'Unbounded', weight: 600, category: 'Stylish Fonts', sample: 'Wide Kinetic Brand Identity', designer: 'NaN' },
  { name: 'Bungee Shade', weight: 400, category: 'Stylish Fonts', sample: 'DIMENSIONAL POSTER DROP', designer: 'David Jonathan Ross' },

  // 3. Cursive Fonts (9)
  { name: 'Dancing Script', weight: 600, category: 'Cursive Fonts', sample: 'Lively Flowing Brushwork', designer: 'Impallari Type' },
  { name: 'Great Vibes', weight: 400, category: 'Cursive Fonts', sample: 'Graceful Formal Loops', designer: 'TypeSETit' },
  { name: 'Pacifico', weight: 400, category: 'Cursive Fonts', sample: 'Smooth Retro Script', designer: 'Vernon Adams' },
  { name: 'Sacramento', weight: 400, category: 'Cursive Fonts', sample: 'Delicate Monoline Script', designer: 'Astigmatic' },
  { name: 'Alex Brush', weight: 400, category: 'Cursive Fonts', sample: 'Clean Flowing Calligraphy', designer: 'TypeSETit' },
  { name: 'Allura', weight: 400, category: 'Cursive Fonts', sample: 'Romantic Invitation Script', designer: 'TypeSETit' },
  { name: 'Satisfy', weight: 400, category: 'Cursive Fonts', sample: 'Effortless Studio Flair', designer: 'Sideshow' },
  { name: 'Kaushan Script', weight: 400, category: 'Cursive Fonts', sample: 'Dynamic Ink Energy', designer: 'Impallari Type' },
  { name: 'Tangerine', weight: 700, category: 'Cursive Fonts', sample: 'Tall Chancery Elegance', designer: 'Toshi Omagari' },

  // 4. Signature Fonts (9)
  { name: 'Mrs Saint Delafield', weight: 400, category: 'Signature Fonts', sample: 'Personal Autograph Mark', designer: 'Sudtipos' },
  { name: 'Herr Von Muellerhoff', weight: 400, category: 'Signature Fonts', sample: 'Couture Watermark Sign', designer: 'Sudtipos' },
  { name: 'Mr De Haviland', weight: 400, category: 'Signature Fonts', sample: 'Bespoke Studio Signature', designer: 'Sudtipos' },
  { name: 'La Belle Aurore', weight: 400, category: 'Signature Fonts', sample: 'Intimate Handwritten Sign', designer: 'Kimberly Geswein' },
  { name: 'Reenie Beanie', weight: 400, category: 'Signature Fonts', sample: 'Quick Creative Initials', designer: 'James Grieshaber' },
  { name: 'Kristi', weight: 400, category: 'Signature Fonts', sample: 'Sharp Expressive Strokes', designer: 'Birgit Pulk' },
  { name: 'Zeyada', weight: 400, category: 'Signature Fonts', sample: 'Light Natural Sign-off', designer: 'Kimberly Geswein' },
  { name: 'Homemade Apple', weight: 400, category: 'Signature Fonts', sample: 'Organic Ink Autograph', designer: 'Font Diner' },
  { name: 'Arizonia', weight: 400, category: 'Signature Fonts', sample: 'Sweeping Signet Script', designer: 'TypeSETit' },

  // 5. Calligraphy Fonts (9)
  { name: 'Pinyon Script', weight: 400, category: 'Calligraphy Fonts', sample: 'Copperplate Nib Precision', designer: 'Nicole Fally' },
  { name: 'Parisienne', weight: 400, category: 'Calligraphy Fonts', sample: 'Classic Nib Flourishes', designer: 'Astigmatic' },
  { name: 'Petit Formal Script', weight: 400, category: 'Calligraphy Fonts', sample: 'Refined Ceremonial Ink', designer: 'Impallari Type' },
  { name: 'Rouge Script', weight: 400, category: 'Calligraphy Fonts', sample: 'Editorial Brush Elegance', designer: 'Sabrina Mariela Lopez' },
  { name: 'Italianno', weight: 400, category: 'Calligraphy Fonts', sample: 'Slender Chancery Strokes', designer: 'TypeSETit' },
  { name: 'Marck Script', weight: 400, category: 'Calligraphy Fonts', sample: 'Smooth Felt-Tip Flow', designer: 'Denis Masharov' },
  { name: 'Bad Script', weight: 400, category: 'Calligraphy Fonts', sample: 'Relaxed Penmanship', designer: 'Roman Shamin' },
  { name: 'Niconne', weight: 400, category: 'Calligraphy Fonts', sample: 'Swashed Italic Pen', designer: 'Vernon Adams' },
  { name: 'Yesteryear', weight: 400, category: 'Calligraphy Fonts', sample: 'Flat-Nib Vintage Script', designer: 'Astigmatic' },

  // 6. Handwriting Fonts (9)
  { name: 'Caveat', weight: 600, category: 'Handwriting Fonts', sample: 'Natural Storyboard Notes', designer: 'Impallari Type' },
  { name: 'Indie Flower', weight: 400, category: 'Handwriting Fonts', sample: 'Friendly Handwritten Journal', designer: 'Kimberly Geswein' },
  { name: 'Shadows Into Light', weight: 400, category: 'Handwriting Fonts', sample: 'Clean Marker Captions', designer: 'Kimberly Geswein' },
  { name: 'Amatic SC', weight: 700, category: 'Handwriting Fonts', sample: 'TALL HAND-DRAWN TITLES', designer: 'Vernon Adams' },
  { name: 'Patrick Hand', weight: 400, category: 'Handwriting Fonts', sample: 'Readable Sketchbook Print', designer: 'Patrick Wagesreiter' },
  { name: 'Permanent Marker', weight: 400, category: 'Handwriting Fonts', sample: 'BOLD SHARPIE EMPHASIS', designer: 'Font Diner' },
  { name: 'Kalam', weight: 400, category: 'Handwriting Fonts', sample: 'Balanced Pen Writing', designer: 'Indian Type Foundry' },
  { name: 'Architects Daughter', weight: 400, category: 'Handwriting Fonts', sample: 'Drafting Table Notes', designer: 'Kimberly Geswein' },
  { name: 'Handlee', weight: 400, category: 'Handwriting Fonts', sample: 'Neat Everyday Cursive', designer: 'Joe Prince' },

  // 7. Bold Fonts (9)
  { name: 'Anton', weight: 400, category: 'Bold Fonts', sample: 'HIGH IMPACT THUMBNAIL', designer: 'Vernon Adams' },
  { name: 'Bebas Neue', weight: 400, category: 'Bold Fonts', sample: 'CONDENSED STUDIO HEADLINE', designer: 'Ryoichi Tsunekawa' },
  { name: 'Oswald', weight: 700, category: 'Bold Fonts', sample: 'TIGHT EDITORIAL WEIGHT', designer: 'Vernon Adams' },
  { name: 'Archivo Black', weight: 400, category: 'Bold Fonts', sample: 'HEAVY GEOMETRIC BLOCK', designer: 'Omnibus-Type' },
  { name: 'Black Ops One', weight: 400, category: 'Bold Fonts', sample: 'STENCIL ACTION TITLE', designer: 'James Grieshaber' },
  { name: 'Rubik Mono One', weight: 400, category: 'Bold Fonts', sample: 'WIDE MONO STATEMENT', designer: 'Hubert & Fischer' },
  { name: 'Titan One', weight: 400, category: 'Bold Fonts', sample: 'HEAVY ROUNDED DISPLAY', designer: 'Rodrigo Fuenzalida' },
  { name: 'Bungee', weight: 400, category: 'Bold Fonts', sample: 'URBAN SIGNAGE TYPE', designer: 'David Jonathan Ross' },
  { name: 'Passion One', weight: 700, category: 'Bold Fonts', sample: 'EXPRESSIVE POSTER BOLD', designer: 'LatinoType' },

  // 8. Luxury Fonts (9)
  { name: 'Cinzel', weight: 600, category: 'Luxury Fonts', sample: 'IMPERIAL ROMAN ENGRAVING', designer: 'Natanael Gama' },
  { name: 'Marcellus', weight: 400, category: 'Luxury Fonts', sample: 'INSCRIPTIONAL SERIF GRACE', designer: 'Astigmatic' },
  { name: 'Forum', weight: 400, category: 'Luxury Fonts', sample: 'ARCHITECTURAL CLASSICAL TYPE', designer: 'Denis Masharov' },
  { name: 'Cormorant SC', weight: 600, category: 'Luxury Fonts', sample: 'PRESTIGE SMALL CAPS', designer: 'Christian Thalmann' },
  { name: 'Gilda Display', weight: 400, category: 'Luxury Fonts', sample: 'Fine Jewelry Monogram', designer: 'Eduardo Tunni' },
  { name: 'Tenor Sans', weight: 400, category: 'Luxury Fonts', sample: 'Refined Editorial Sans', designer: 'Denis Masharov' },
  { name: 'Cormorant Infant', weight: 500, category: 'Luxury Fonts', sample: 'Boutique Atelier Type', designer: 'Christian Thalmann' },
  { name: 'Viaoda Libre', weight: 400, category: 'Luxury Fonts', sample: 'Sculpted High-Contrast Hairline', designer: 'Gayaneh Bagdasaryan' },
  { name: 'Bellefair', weight: 400, category: 'Luxury Fonts', sample: 'Gallery Monograph Serif', designer: 'Nick Shinn' },

  // 9. Gaming Fonts (9)
  { name: 'Orbitron', weight: 700, category: 'Gaming Fonts', sample: 'CYBER HUD TELEMETRY', designer: 'Matt McInerney' },
  { name: 'Press Start 2P', weight: 400, category: 'Gaming Fonts', sample: '8-BIT ARCADE PIXEL', designer: 'CodeMan38' },
  { name: 'Audiowide', weight: 400, category: 'Gaming Fonts', sample: 'ESPORTS STREAM OVERLAY', designer: 'Astigmatic' },
  { name: 'Chakra Petch', weight: 600, category: 'Gaming Fonts', sample: 'CHAMFERED MECH INTERFACE', designer: 'Cadson Demak' },
  { name: 'Silkscreen', weight: 400, category: 'Gaming Fonts', sample: 'CRISP PIXEL UI', designer: 'Jason Kottke' },
  { name: 'Russo One', weight: 400, category: 'Gaming Fonts', sample: 'TOURNAMENT TEAM BANNER', designer: 'Jovanny Lemonad' },
  { name: 'Michroma', weight: 400, category: 'Gaming Fonts', sample: 'WIDE SCI-FI CONSOLE', designer: 'Vernon Adams' },
  { name: 'Share Tech Mono', weight: 400, category: 'Gaming Fonts', sample: 'TACTICAL TERMINAL CODE', designer: 'Carrois Apostrophe' },
  { name: 'Syncopate', weight: 700, category: 'Gaming Fonts', sample: 'EXTENDED ARENA DISPLAY', designer: 'Astigmatic' },

  // 10. Vintage Fonts (9)
  { name: 'Lobster', weight: 400, category: 'Vintage Fonts', sample: 'Classic Diner Brush Script', designer: 'Impallari Type' },
  { name: 'Rye', weight: 400, category: 'Vintage Fonts', sample: 'WOODCUT CIRCUS POSTER', designer: 'Nicole Fally' },
  { name: 'Alfa Slab One', weight: 400, category: 'Vintage Fonts', sample: 'HEAVY SLAB BROADSHEET', designer: 'JM Solé' },
  { name: 'Ultra', weight: 400, category: 'Vintage Fonts', sample: 'WOODTYPE CLARENDON', designer: 'Astigmatic' },
  { name: 'Special Elite', weight: 400, category: 'Vintage Fonts', sample: 'Analog Typewriter Ink', designer: 'Astigmatic' },
  { name: 'UnifrakturMaguntia', weight: 400, category: 'Vintage Fonts', sample: 'Gothic Blackletter Press', designer: 'j. \'mach\' wust' },
  { name: 'Limelight', weight: 400, category: 'Vintage Fonts', sample: '1920s CINEMA MARQUEE', designer: 'Sorkin Type' },
  { name: 'Vast Shadow', weight: 400, category: 'Vintage Fonts', sample: 'ENGRAVED SLAB SHADOW', designer: 'Nicole Fally' },
  { name: 'Smokum', weight: 400, category: 'Vintage Fonts', sample: 'WESTERN SLAB SERIF', designer: 'Astigmatic' },

  // 11. Cinematic Fonts (9)
  { name: 'Big Shoulders Display', weight: 700, category: 'Cinematic Fonts', sample: 'THEATRICAL TRAILER TITLE', designer: 'Patric King' },
  { name: 'Antonio', weight: 600, category: 'Cinematic Fonts', sample: 'TALL END-CREDIT BILLING', designer: 'Vernon Adams' },
  { name: 'League Gothic', weight: 400, category: 'Cinematic Fonts', sample: 'CLASSIC FILM POSTER SANS', designer: 'The League of Moveable Type' },
  { name: 'Barlow Condensed', weight: 600, category: 'Cinematic Fonts', sample: 'DOCUMENTARY LOWER THIRD', designer: 'Jeremy Tribby' },
  { name: 'Teko', weight: 600, category: 'Cinematic Fonts', sample: 'CLEAN ANAMORPHIC HEADLINE', designer: 'Indian Type Foundry' },
  { name: 'Rajdhani', weight: 600, category: 'Cinematic Fonts', sample: 'PRECISION MOTION GRAPHICS', designer: 'Indian Type Foundry' },
  { name: 'Jura', weight: 600, category: 'Cinematic Fonts', sample: 'ARCHITECTURAL FILM OPENING', designer: 'Daniel Johnson' },
  { name: 'Saira Condensed', weight: 700, category: 'Cinematic Fonts', sample: 'ATHLETIC TRAILER CUT', designer: 'Omnibus-Type' },
  { name: 'Fjalla One', weight: 400, category: 'Cinematic Fonts', sample: 'STRONG CINEMA DISPLAY', designer: 'Sorkin Type' },

  // 12. Modern Fonts (9)
  { name: 'Outfit', weight: 600, category: 'Modern Fonts', sample: 'Geometric Brand Precision', designer: 'Rodrigo Fuenzalida' },
  { name: 'Plus Jakarta Sans', weight: 600, category: 'Modern Fonts', sample: 'Contemporary UI Clarity', designer: 'Tokotype' },
  { name: 'Manrope', weight: 600, category: 'Modern Fonts', sample: 'Balanced Neo-Grotesque', designer: 'Mikhail Sharanda' },
  { name: 'Urbanist', weight: 600, category: 'Modern Fonts', sample: 'Low-Contrast Minimal Sans', designer: 'Corey Hu' },
  { name: 'DM Sans', weight: 500, category: 'Modern Fonts', sample: 'Clean Interface Readability', designer: 'Colophon Foundry' },
  { name: 'Bricolage Grotesque', weight: 600, category: 'Modern Fonts', sample: 'Expressive Modern Character', designer: 'Mathieu Triay' },
  { name: 'Sora', weight: 600, category: 'Modern Fonts', sample: 'Technical Product Design', designer: 'Jonathan Barnbrook' },
  { name: 'Epilogue', weight: 600, category: 'Modern Fonts', sample: 'Sharp Editorial Hierarchy', designer: 'Etcetera Type Co' },
  { name: 'Lexend', weight: 500, category: 'Modern Fonts', sample: 'Optimized Reading Rhythm', designer: 'Bonnie Shaver-Troup' },
];

export const ENGLISH_FONTS: FontItem[] = ENGLISH_SPECS.map((spec, idx) => {
  const googleFamily = spec.name.replace(/\s+/g, '+');
  const slug = spec.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return {
    id: `en-${slug}-${idx}`,
    name: spec.name,
    family: spec.name,
    googleFamily,
    weight: spec.weight ?? 400,
    language: 'english' as const,
    category: spec.category,
    sampleText: spec.sample,
    alphabetPreview: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789',
    format: 'WOFF2 / TTF' as const,
    license: spec.license ?? 'SIL Open Font License 1.1',
    designer: spec.designer,
    officialUrl: `https://fonts.google.com/specimen/${googleFamily}`,
  };
});
