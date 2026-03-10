/**
 * Terminal X Brand Registry — Curated for Mon Cheri Israeli Branch
 *
 * Source: https://www.terminalx.com/
 * Last updated: 2026-03-10
 *
 * NOTE: This is a curated subset (~50 brands) from Terminal X's 300+ brands.
 * Focused on kids/teens (ages 4-17) and young fashion.
 * Update manually when Terminal X adds major new brands.
 */

export interface TerminalXBrand {
  name: string;
  nameHe: string;
  slug: string;             // for URL: terminalx.com/brands/{slug}
  categories: string[];
  priceRange: 'budget' | 'mid' | 'premium' | 'luxury';
  gender: ('men' | 'women' | 'kids')[];
  styleDNA: string;         // short description for AI prompt context
}

export const TERMINAL_X_BRANDS: TerminalXBrand[] = [
  // ── Sportswear & Sneakers ──
  { name: 'Nike', nameHe: 'נייקי', slug: 'nike', categories: ['shoes', 'sportswear', 'tops', 'bottoms'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'athletic performance meets street style' },
  { name: 'Adidas', nameHe: 'אדידס', slug: 'adidas', categories: ['shoes', 'sportswear', 'tops', 'bottoms'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'classic three-stripe sporty aesthetic' },
  { name: 'New Balance', nameHe: 'ניו באלאנס', slug: 'new-balance', categories: ['shoes', 'sportswear'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'dad-core retro running heritage' },
  { name: 'Puma', nameHe: 'פומה', slug: 'puma', categories: ['shoes', 'sportswear'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'sporty casual with bold graphics' },
  { name: 'Under Armour', nameHe: 'אנדר ארמור', slug: 'under-armour', categories: ['sportswear', 'tops'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'performance-driven athletic gear' },
  { name: 'Converse', nameHe: 'קונברס', slug: 'converse', categories: ['shoes'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'iconic Chuck Taylor casual cool' },

  // ── Streetwear ──
  { name: 'Champion', nameHe: 'צ׳מפיון', slug: 'champion', categories: ['tops', 'bottoms', 'sportswear'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'heritage streetwear with logo hoodies' },
  { name: 'Fila', nameHe: 'פילה', slug: 'fila', categories: ['shoes', 'sportswear', 'tops'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'retro Italian sport brand revival' },
  { name: 'Levi\'s', nameHe: 'ליוויס', slug: 'levis', categories: ['bottoms', 'tops', 'accessory'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'iconic denim heritage, 501 jeans culture' },

  // ── Fast Fashion ──
  { name: 'Mango', nameHe: 'מנגו', slug: 'mango', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'mid', gender: ['women', 'men', 'kids'], styleDNA: 'Mediterranean chic, polished casual' },
  { name: 'American Eagle', nameHe: 'אמריקן איגל', slug: 'american-eagle', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'relaxed American campus style, great denim' },
  { name: 'Pull & Bear', nameHe: 'פול אנד בר', slug: 'pull-and-bear', categories: ['tops', 'bottoms'], priceRange: 'budget', gender: ['men', 'women'], styleDNA: 'youthful casual with graphic tees' },
  { name: 'Bershka', nameHe: 'ברשקה', slug: 'bershka', categories: ['tops', 'bottoms', 'dresses', 'shoes'], priceRange: 'budget', gender: ['women', 'men'], styleDNA: 'trend-forward fast fashion for Gen Z' },
  { name: 'ONLY', nameHe: 'אונלי', slug: 'only', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['women'], styleDNA: 'Scandinavian everyday basics' },

  // ── Premium / Contemporary ──
  { name: 'Calvin Klein', nameHe: 'קלווין קליין', slug: 'calvin-klein', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'minimalist American luxury, clean lines' },
  { name: 'Tommy Hilfiger', nameHe: 'טומי הילפיגר', slug: 'tommy-hilfiger', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'premium', gender: ['men', 'women', 'kids'], styleDNA: 'preppy Americana, red-white-blue heritage' },
  { name: 'Lacoste', nameHe: 'לקוסט', slug: 'lacoste', categories: ['tops', 'shoes', 'accessory'], priceRange: 'premium', gender: ['men', 'women', 'kids'], styleDNA: 'French sport-chic, polo shirt elegance' },
  { name: 'Guess', nameHe: 'גס', slug: 'guess', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'glamorous American lifestyle brand' },
  { name: 'DKNY', nameHe: 'דיקייאנוואי', slug: 'dkny', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'premium', gender: ['women', 'men'], styleDNA: 'New York urban sophistication' },
  { name: 'Ted Baker', nameHe: 'טד בייקר', slug: 'ted-baker', categories: ['tops', 'dresses', 'accessory'], priceRange: 'premium', gender: ['women', 'men'], styleDNA: 'British quirky elegance, print-heavy' },

  // ── Israeli Local Brands ──
  { name: 'FOX', nameHe: 'פוקס', slug: 'fox', categories: ['tops', 'bottoms', 'dresses', 'kids'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'Israeli everyday fashion staple, great basics' },
  { name: 'Castro', nameHe: 'קסטרו', slug: 'castro', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'Israeli mainstream fashion, trend-accessible' },
  { name: 'Renuar', nameHe: 'רנואר', slug: 'renuar', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'mid', gender: ['women'], styleDNA: 'Israeli workwear chic, office to evening' },
  { name: 'Honigman', nameHe: 'הוניגמן', slug: 'honigman', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'mid', gender: ['women'], styleDNA: 'feminine Israeli fashion, romantic prints' },
  { name: 'Golf', nameHe: 'גולף', slug: 'golf', categories: ['tops', 'bottoms', 'kids'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'Israeli basics and casualwear' },
  { name: 'Comme Il Faut', nameHe: 'קום איל פו', slug: 'comme-il-faut', categories: ['tops', 'dresses', 'bottoms'], priceRange: 'mid', gender: ['women'], styleDNA: 'Israeli bohemian-chic with artistic prints' },
  { name: 'Kiwi', nameHe: 'קיווי', slug: 'kiwi', categories: ['tops', 'bottoms', 'kids'], priceRange: 'budget', gender: ['kids'], styleDNA: 'Israeli kids fashion, fun and colorful' },

  // ── Denim & Casual ──
  { name: 'Wrangler', nameHe: 'רנגלר', slug: 'wrangler', categories: ['bottoms', 'tops'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'Western denim heritage, rugged casual' },
  { name: 'Lee', nameHe: 'לי', slug: 'lee', categories: ['bottoms', 'tops'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'classic American denim workwear' },
  { name: 'Diesel', nameHe: 'דיזל', slug: 'diesel', categories: ['bottoms', 'tops', 'accessory'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'premium Italian denim, edgy and bold' },

  // ── Surf & Youth ──
  { name: 'Billabong', nameHe: 'בילבונג', slug: 'billabong', categories: ['tops', 'bottoms', 'swimwear'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'Australian surf culture, beach lifestyle' },
  { name: 'Roxy', nameHe: 'רוקסי', slug: 'roxy', categories: ['tops', 'bottoms', 'swimwear'], priceRange: 'mid', gender: ['women', 'kids'], styleDNA: 'surf-girl aesthetic, active beach wear' },
  { name: 'Quiksilver', nameHe: 'קוויקסילבר', slug: 'quiksilver', categories: ['tops', 'bottoms', 'swimwear'], priceRange: 'mid', gender: ['men', 'kids'], styleDNA: 'surf and skate culture' },
  { name: 'Vans', nameHe: 'ואנס', slug: 'vans', categories: ['shoes', 'tops'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'skate culture iconic, Off The Wall' },

  // ── Swimwear (Israel = beach culture) ──
  { name: 'Gottex', nameHe: 'גוטקס', slug: 'gottex', categories: ['swimwear'], priceRange: 'premium', gender: ['women'], styleDNA: 'Israeli luxury swimwear, iconic prints' },
  { name: 'Pilpel', nameHe: 'פלפל', slug: 'pilpel', categories: ['swimwear', 'tops'], priceRange: 'mid', gender: ['women', 'kids'], styleDNA: 'Israeli beachwear, fun and trendy' },

  // ── Accessories ──
  { name: 'Ray-Ban', nameHe: 'ריי באן', slug: 'ray-ban', categories: ['accessory'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'iconic sunglasses, Aviator and Wayfarer' },
  { name: 'Havaianas', nameHe: 'הוואיאנס', slug: 'havaianas', categories: ['shoes'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'Brazilian flip-flops, summer essential' },
  { name: 'The North Face', nameHe: 'דה נורת׳ פייס', slug: 'the-north-face', categories: ['tops', 'accessory'], priceRange: 'premium', gender: ['men', 'women', 'kids'], styleDNA: 'outdoor performance turned street flex' },
  { name: 'Crocs', nameHe: 'קרוקס', slug: 'crocs', categories: ['shoes'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'comfort-first iconic clogs with Jibbitz' },

  // ── Sport-Luxe ──
  { name: 'BOSS', nameHe: 'בוס', slug: 'boss', categories: ['tops', 'bottoms', 'accessory'], priceRange: 'luxury', gender: ['men', 'women'], styleDNA: 'German precision tailoring meets sportswear' },
  { name: 'Polo Ralph Lauren', nameHe: 'פולו ראלף לורן', slug: 'polo-ralph-lauren', categories: ['tops', 'bottoms', 'accessory'], priceRange: 'luxury', gender: ['men', 'women', 'kids'], styleDNA: 'preppy American luxury, equestrian heritage' },
];

/**
 * Get Terminal X search URL for an item
 */
export function getTerminalXSearchUrl(query: string): string {
  return `https://www.terminalx.com/search?q=${encodeURIComponent(query)}`;
}

/**
 * Get Terminal X brand page URL
 */
export function getTerminalXBrandUrl(slug: string): string {
  return `https://www.terminalx.com/brands/${slug}`;
}

/**
 * Build brand list string for AI prompts
 */
export function getBrandPromptList(
  filter?: { gender?: string; priceRange?: string; category?: string }
): string {
  let brands = TERMINAL_X_BRANDS;

  if (filter?.gender) {
    brands = brands.filter(b => b.gender.includes(filter.gender as any));
  }
  if (filter?.priceRange) {
    brands = brands.filter(b => b.priceRange === filter.priceRange);
  }
  if (filter?.category) {
    brands = brands.filter(b => b.categories.includes(filter.category!));
  }

  return brands.map(b => `${b.name} (${b.styleDNA})`).join(', ');
}
