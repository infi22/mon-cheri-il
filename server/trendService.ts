// MonChéri Fashion Trends 2025-2026
// Curated trend data with original fictional designer houses

export interface TrendInfo {
  name: string;
  description: string;
  designers: string[];
  colors: string[];
  season: 'SS25' | 'FW25' | 'SS26' | 'FW26' | 'all';
}

// Key color trends for 2025-2026
export const TRENDING_COLORS_2025_2026 = [
  { name: 'Chocolate Brown', hex: '#3D2314', season: 'FW25', designers: ['Maison Maren', 'Maison Elsa', 'Casa Toscana'] },
  { name: 'Burgundy', hex: '#800020', season: 'FW25', designers: ['Rosso V', 'Casa Luro', 'Tessuto'] },
  { name: 'Mocha Mousse', hex: '#A47149', season: 'SS25', designers: ['Fiorello', 'La Ligne'] },
  { name: 'Cardinal Red', hex: '#C41E3A', season: 'FW25', designers: ['Casa Luro', 'Aurélie', 'Maison Laurent'] },
  { name: 'Tangerine', hex: '#FF9966', season: 'SS25', designers: ['Sellier Paris', 'Rosso V'] },
  { name: 'Powder Blue', hex: '#B0E0E6', season: 'SS25', designers: ['Priya Atelier', 'Maison Fleur'] },
  { name: 'Frog Green', hex: '#4F7942', season: 'SS26', designers: ['Suki Liang', 'Viktorine'] },
  { name: 'Marigold', hex: '#EAA221', season: 'SS25', designers: ['Maison Nero', 'Casa Aurelia'] },
  { name: 'Amethyst Violet', hex: '#9966CC', season: 'FW25', designers: ['Casa Medusa', 'Estructura'] },
  { name: 'Winter White', hex: '#F5F5F5', season: 'FW25', designers: ['La Ligne', 'Jil Reinhardt'] },
  { name: '24K Gold', hex: '#FFD700', season: 'all', designers: ['Tessuto', 'Maison Laurent', 'Gabriela Sol'] },
  { name: 'Periwinkle', hex: '#CCCCFF', season: 'SS26', designers: ['Stella Vert', 'Casa Toscana'] },
];

// Key silhouette and style trends
export const TRENDING_SILHOUETTES_2025_2026: TrendInfo[] = [
  {
    name: 'Bubble Silhouettes',
    description: 'Voluminous bubble hems, balloon pants, and sculptural poof dresses',
    designers: ['JW Andrez', 'Simone Fleur', 'Vicera'],
    colors: ['Powder Blue', 'Winter White', 'Marigold'],
    season: 'SS25',
  },
  {
    name: 'Romantic Ruffles',
    description: 'Cascading ruffles on blouses, skirts, and dresses with soft movement',
    designers: ['Zia Laurent', 'Erden', 'Maison Fleur'],
    colors: ['Powder Blue', 'Tea Rose', 'Winter White'],
    season: 'SS25',
  },
  {
    name: 'Gothic Romance',
    description: 'Dark lace, dramatic velvet, and moody Victorian-inspired pieces',
    designers: ['Rosaire', 'Kael Savage', 'Anné Demeure'],
    colors: ['Burgundy', 'Amethyst Violet', 'Chocolate Brown'],
    season: 'FW25',
  },
  {
    name: 'Elevated Athleisure',
    description: 'Sporty sophistication with tank tops, windbreakers, and polo dresses',
    designers: ['Raleigh Park', 'Casa Aurelia', 'LaCôtie', 'Giselle Nord'],
    colors: ['Winter White', 'Tangerine', 'Cardinal Red'],
    season: 'SS25',
  },
  {
    name: 'Quiet Luxury',
    description: 'Understated elegance with refined fabrics and minimal branding',
    designers: ['La Ligne', 'Fiorello', 'Bruno Kashmere', 'Vanità'],
    colors: ['Mocha Mousse', 'Chocolate Brown', 'Winter White'],
    season: 'all',
  },
  {
    name: 'Power Tailoring',
    description: 'Sculpted shoulders, nipped waists, and structured blazers',
    designers: ['Maison Laurent', 'Estructura', 'Tessuto', 'Oro Serpente'],
    colors: ['Cardinal Red', 'Burgundy', 'Chocolate Brown'],
    season: 'FW25',
  },
  {
    name: 'Sheer Layers',
    description: 'Transparent organza, mesh tops, and naked dressing in wearable forms',
    designers: ['Aurélie', 'Rosso V', 'Mugloire'],
    colors: ['Powder Blue', 'Winter White', 'Periwinkle'],
    season: 'SS26',
  },
  {
    name: 'Leopard Everything',
    description: 'Animal prints from outerwear to accessories, especially leopard',
    designers: ['Alaïra', 'Dolce & Banana', 'Caviale'],
    colors: ['Chocolate Brown', 'Mocha Mousse', 'Marigold'],
    season: 'FW25',
  },
  {
    name: 'Low-Rise Revival',
    description: 'Low-slung pants, bumster jeans, and hip-hugging silhouettes',
    designers: ['Miu Luna', 'Blumara', 'Alex Wren'],
    colors: ['Frog Green', 'Tangerine', 'Cardinal Red'],
    season: 'FW25',
  },
  {
    name: 'Coquette Core',
    description: 'Feminine bows, lace details, and playful girlish accents',
    designers: ['Simone Fleur', 'Suki Liang', 'Shu Tong'],
    colors: ['Powder Blue', 'Tea Rose', 'Periwinkle'],
    season: 'SS25',
  },
  {
    name: 'Safari Chic',
    description: 'Khaki tones, utility pockets, and expedition-inspired styling',
    designers: ['Isabelle Mars', 'Burford', 'Maison Maren'],
    colors: ['Mocha Mousse', 'Frog Green', 'Winter White'],
    season: 'SS26',
  },
  {
    name: 'Velvet Luxe',
    description: 'Sumptuous velvet in blazers, trousers, and evening gowns',
    designers: ['Arden Steele', 'Sessanta Nove', 'Etruria'],
    colors: ['Burgundy', 'Amethyst Violet', 'Chocolate Brown'],
    season: 'FW25',
  },
];

// Key accessory trends
export const TRENDING_ACCESSORIES_2025_2026 = [
  { name: 'Chunky Boots', description: 'Platform soles and rugged details', season: 'FW25' },
  { name: 'Squishy Bags', description: 'Soft, oversized totes and pouches', season: 'FW25' },
  { name: 'Furry Everything', description: 'Faux fur trims on bags, shoes, and coats', season: 'FW25' },
  { name: 'Statement Belts', description: 'Wide belts and multi-belt styling', season: 'all' },
  { name: 'Bow Shoes', description: 'Feminine bows on heels and flats', season: 'SS25' },
  { name: 'Beaded Accessories', description: 'Beaded bags, jewelry, and trim details', season: 'SS26' },
  { name: 'Oversized Sunglasses', description: 'Big frames for dramatic effect', season: 'SS26' },
  { name: 'Woven Accessories', description: 'Artisanal woven bags and sandals', season: 'SS26' },
];

// Get current season based on date
export const getCurrentSeason = (): 'SS25' | 'FW25' | 'SS26' | 'FW26' => {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  // Fashion shows are ahead of actual seasons
  if (year >= 2026) {
    return month >= 3 && month <= 8 ? 'SS26' : 'FW26';
  }
  return month >= 3 && month <= 8 ? 'SS25' : 'FW25';
};

// Get relevant trends for the current period
export const getCurrentTrends = (): TrendInfo[] => {
  const season = getCurrentSeason();
  return TRENDING_SILHOUETTES_2025_2026.filter(
    t => t.season === season || t.season === 'all'
  );
};

// Get a curated trend brief for AI prompts
export const getTrendBrief = (): string => {
  const season = getCurrentSeason();
  const relevantTrends = TRENDING_SILHOUETTES_2025_2026
    .filter(t => t.season === season || t.season === 'all')
    .slice(0, 5);

  const relevantColors = TRENDING_COLORS_2025_2026
    .filter(c => c.season === season || c.season === 'all')
    .slice(0, 6);

  const accessories = TRENDING_ACCESSORIES_2025_2026
    .filter(a => a.season === season || a.season === 'all')
    .slice(0, 4);

  let brief = `**CURRENT RUNWAY TRENDS (${season}):**\n\n`;

  brief += `**KEY SILHOUETTES:**\n`;
  relevantTrends.forEach(t => {
    brief += `- ${t.name}: ${t.description} (seen at ${t.designers.slice(0, 2).join(', ')})\n`;
  });

  brief += `\n**TRENDING COLORS:**\n`;
  relevantColors.forEach(c => {
    brief += `- ${c.name} (${c.designers.slice(0, 2).join(', ')})\n`;
  });

  brief += `\n**HOT ACCESSORIES:**\n`;
  accessories.forEach(a => {
    brief += `- ${a.name}: ${a.description}\n`;
  });

  return brief;
};

// Get random featured trend for display
export const getRandomFeaturedTrend = (): TrendInfo | undefined => {
  const trends = getCurrentTrends();
  if (trends.length === 0) return undefined;
  return trends[Math.floor(Math.random() * trends.length)];
};
