/**
 * Terminal X Brand Registry — VERIFIED from terminalx.com/brands-page
 *
 * Source: https://www.terminalx.com/brands-page (scraped 2026-03-10)
 *
 * ⚠️  STRICT RULE: The Israeli clone MUST ONLY suggest brands from this list.
 *     NO outside brands are allowed. If a brand is not on Terminal X, it does
 *     not exist in this app. The AI prompt MUST enforce this constraint.
 *
 * This list is the SINGLE SOURCE OF TRUTH for allowed brands.
 * The AI prompt will receive this list and be instructed:
 *   "You may ONLY use brands from the following list. Do NOT suggest any
 *    brand not on this list. Every item must be purchasable on Terminal X."
 */

export interface TerminalXBrand {
  name: string;
  nameHe: string;
  slug: string;             // URL: terminalx.com/brands/{slug}
  categories: string[];
  priceRange: 'budget' | 'mid' | 'premium' | 'luxury';
  gender: ('men' | 'women' | 'kids')[];
  styleDNA: string;
}

// ════════════════════════════════════════════════════════════════
//  VERIFIED TERMINAL X BRANDS — A to Z
//  Source: terminalx.com/brands-page + site:terminalx.com/brands/
// ════════════════════════════════════════════════════════════════

export const TERMINAL_X_BRANDS: TerminalXBrand[] = [

  // ── A ──
  { name: '47 Brand', nameHe: '47 בראנד', slug: '47-brand', categories: ['accessory', 'tops'], priceRange: 'budget', gender: ['men', 'women'], styleDNA: 'vintage sports caps and headwear' },
  { name: 'Adidas', nameHe: 'אדידס', slug: 'adidas', categories: ['shoes', 'sportswear', 'tops', 'bottoms'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'classic three-stripe sporty aesthetic' },
  { name: 'Aerie', nameHe: 'אירי', slug: 'aerie', categories: ['tops', 'bottoms', 'swimwear'], priceRange: 'budget', gender: ['women'], styleDNA: 'body-positive comfortable loungewear and intimates' },
  { name: 'Aldo', nameHe: 'אלדו', slug: 'aldo', categories: ['shoes', 'accessory'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'trendy affordable footwear and accessories' },
  { name: 'AllSaints', nameHe: 'אולסיינטס', slug: 'allsaints', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'British rock-edge leather and dark modern style' },
  { name: 'Alo Yoga', nameHe: 'אלו יוגה', slug: 'alo-yoga', categories: ['sportswear', 'tops', 'bottoms'], priceRange: 'premium', gender: ['women'], styleDNA: 'luxury athleisure, studio-to-street yoga wear' },
  { name: 'Alpha', nameHe: 'אלפא', slug: 'alpha', categories: ['tops', 'bottoms'], priceRange: 'mid', gender: ['men'], styleDNA: 'military-inspired outerwear' },
  { name: 'Altra', nameHe: 'אלטרה', slug: 'altra', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'zero-drop running shoes' },
  { name: 'American Eagle', nameHe: 'אמריקן איגל', slug: 'american-eagle', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'relaxed American campus style, great denim' },
  { name: 'Asics', nameHe: 'אסיקס', slug: 'asics', categories: ['shoes', 'sportswear'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'Japanese performance running technology' },
  { name: 'Autry', nameHe: 'אוטרי', slug: 'autry', categories: ['shoes'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'retro Italian luxury sneakers' },
  { name: 'Aviator Nation', nameHe: 'אוויאטור ניישן', slug: 'aviator-nation', categories: ['tops', 'bottoms'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'California retro-surf rainbow stripes' },

  // ── B ──
  { name: 'Banana Republic', nameHe: 'בננה ריפבליק', slug: 'banana-republic', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'polished modern workwear and essentials' },
  { name: 'Benetton', nameHe: 'בנטון', slug: 'benetton', categories: ['tops', 'bottoms'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'colorful Italian casual basics' },
  { name: 'Billabong', nameHe: 'בילבונג', slug: 'billabong', categories: ['tops', 'bottoms', 'swimwear'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'Australian surf culture, beach lifestyle' },
  { name: 'Bimba Y Lola', nameHe: 'בימבה אי לולה', slug: 'bimba-y-lola', categories: ['accessory', 'tops', 'dresses'], priceRange: 'premium', gender: ['women'], styleDNA: 'Spanish contemporary fashion and bold bags' },
  { name: 'Birkenstock', nameHe: 'בירקנשטוק', slug: 'birkenstock', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'German comfort sandals, cork footbed icon' },
  { name: 'Blundstone', nameHe: 'בלנסטון', slug: 'blundstone', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'Australian Chelsea boots, rugged and timeless' },
  { name: 'Brooks', nameHe: 'ברוקס', slug: 'brooks', categories: ['shoes', 'sportswear'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'serious running shoes for performance' },
  { name: 'Burberry', nameHe: 'ברברי', slug: 'burberry', categories: ['accessory', 'tops'], priceRange: 'luxury', gender: ['men', 'women'], styleDNA: 'British luxury heritage, iconic check pattern' },

  // ── C ──
  { name: 'Calvin Klein', nameHe: 'קלווין קליין', slug: 'calvin-klein', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'minimalist American luxury, clean lines' },
  { name: 'Carhartt WIP', nameHe: 'קארהארט', slug: 'carhartt-wip', categories: ['tops', 'bottoms'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'workwear heritage turned streetwear' },
  { name: 'Champion', nameHe: 'צ׳מפיון', slug: 'champion', categories: ['tops', 'bottoms', 'sportswear'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'heritage streetwear with logo hoodies' },
  { name: 'Clarks', nameHe: 'קלארקס', slug: 'clarks', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'British heritage comfort shoes, Desert Boot icon' },
  { name: 'Columbia', nameHe: 'קולומביה', slug: 'columbia', categories: ['tops', 'sportswear'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'outdoor sportswear for hiking and adventure' },
  { name: 'Converse', nameHe: 'קונברס', slug: 'converse', categories: ['shoes'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'iconic Chuck Taylor casual cool' },
  { name: 'Crocs', nameHe: 'קרוקס', slug: 'crocs', categories: ['shoes'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'comfort-first iconic clogs with Jibbitz' },
  { name: 'Cruyff', nameHe: 'קרויף', slug: 'cruyff', categories: ['shoes'], priceRange: 'mid', gender: ['men'], styleDNA: 'Dutch football-inspired luxury sneakers' },

  // ── D ──
  { name: 'Desigual', nameHe: 'דסיגואל', slug: 'desigual', categories: ['tops', 'dresses', 'accessory'], priceRange: 'mid', gender: ['women', 'men'], styleDNA: 'Spanish maximalist prints and patchwork' },
  { name: 'Diadora', nameHe: 'דיאדורה', slug: 'diadora', categories: ['shoes', 'sportswear'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'Italian retro sport sneakers' },
  { name: 'Dickies', nameHe: 'דיקיז', slug: 'dickies', categories: ['tops', 'bottoms'], priceRange: 'budget', gender: ['men', 'women'], styleDNA: 'American workwear classics, wide-leg pants' },
  { name: 'Dior', nameHe: 'דיור', slug: 'dior', categories: ['accessory'], priceRange: 'luxury', gender: ['women', 'men'], styleDNA: 'French haute couture house, timeless elegance' },
  { name: 'DKNY', nameHe: 'דיקייאנוואי', slug: 'dkny', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'premium', gender: ['women', 'men'], styleDNA: 'New York urban sophistication' },
  { name: 'Dolce & Gabbana', nameHe: 'דולצ׳ה וגבאנה', slug: 'dolce-gabbana', categories: ['accessory'], priceRange: 'luxury', gender: ['men', 'women'], styleDNA: 'Italian opulence, Sicilian glamour' },
  { name: 'Dr. Martens', nameHe: 'ד״ר מרטינס', slug: 'dr-martens', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'British punk heritage boots, 1460 icon' },

  // ── E ──
  { name: 'Eastpak', nameHe: 'איסטפק', slug: 'eastpak', categories: ['accessory'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'iconic backpacks and bags' },

  // ── F ──
  { name: 'Fendi', nameHe: 'פנדי', slug: 'fendi', categories: ['accessory'], priceRange: 'luxury', gender: ['women', 'men'], styleDNA: 'Italian luxury house, FF logo, fur heritage' },
  { name: 'Fila', nameHe: 'פילה', slug: 'fila', categories: ['shoes', 'sportswear', 'tops'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'retro Italian sport brand revival' },
  { name: 'Fossil', nameHe: 'פוסיל', slug: 'fossil', categories: ['accessory'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'vintage-inspired watches and leather goods' },
  { name: 'FOX', nameHe: 'פוקס', slug: 'fox', categories: ['tops', 'bottoms', 'dresses', 'kids'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'Israeli everyday fashion staple, great basics' },
  { name: 'FOX Home', nameHe: 'פוקס הום', slug: 'fox-home', categories: ['accessory'], priceRange: 'budget', gender: ['men', 'women'], styleDNA: 'Israeli home fashion and lifestyle' },
  { name: 'Fred Perry', nameHe: 'פרד פרי', slug: 'fred-perry', categories: ['tops', 'shoes'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'British mod culture, twin-tipped polo icon' },

  // ── G ──
  { name: 'Gant', nameHe: 'גאנט', slug: 'gant', categories: ['tops', 'bottoms'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'Swedish-American preppy smart casual' },
  { name: 'Gap', nameHe: 'גאפ', slug: 'gap', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'classic American casual basics' },
  { name: 'Goorin Bros', nameHe: 'גורין ברוס', slug: 'goorin-bros', categories: ['accessory'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'iconic animal patch trucker caps' },
  { name: 'Gottex', nameHe: 'גוטקס', slug: 'gottex', categories: ['swimwear'], priceRange: 'premium', gender: ['women'], styleDNA: 'Israeli luxury swimwear, iconic prints' },
  { name: 'Guess', nameHe: 'גס', slug: 'guess', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'glamorous American lifestyle brand' },

  // ── H ──
  { name: 'Hackett London', nameHe: 'האקט לונדון', slug: 'hackett-london', categories: ['tops', 'bottoms'], priceRange: 'premium', gender: ['men'], styleDNA: 'British gentleman tailoring' },
  { name: 'Havaianas', nameHe: 'הוואיאנס', slug: 'havaianas', categories: ['shoes'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'Brazilian flip-flops, summer essential' },
  { name: 'Helly Hansen', nameHe: 'הלי הנסן', slug: 'helly-hansen', categories: ['tops', 'sportswear'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'Norwegian sailing and ski outerwear' },
  { name: 'Herschel', nameHe: 'הרשל', slug: 'herschel', categories: ['accessory'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'Canadian heritage backpacks and travel bags' },
  { name: 'Hey Dude', nameHe: 'היי דוד', slug: 'hey-dude', categories: ['shoes'], priceRange: 'budget', gender: ['men', 'women'], styleDNA: 'ultra-light casual comfort shoes' },
  { name: 'Hoka', nameHe: 'הוקה', slug: 'hoka', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'maximalist cushioned running shoes' },
  { name: 'Hugo', nameHe: 'הוגו', slug: 'hugo', categories: ['tops', 'bottoms', 'accessory'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'Hugo Boss younger line, bold modern fashion' },
  { name: 'Hunter', nameHe: 'האנטר', slug: 'hunter', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'iconic British Wellington rain boots' },

  // ── J ──
  { name: 'Jack & Jones', nameHe: 'ג׳ק אנד ג׳ונס', slug: 'jack-and-jones', categories: ['tops', 'bottoms'], priceRange: 'budget', gender: ['men'], styleDNA: 'Danish casual menswear basics' },
  { name: 'JanSport', nameHe: 'ג׳נספורט', slug: 'jansport', categories: ['accessory'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'classic school and hiking backpacks' },
  { name: 'Jordan', nameHe: 'ג׳ורדן', slug: 'jordan', categories: ['shoes', 'tops', 'bottoms'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'Nike basketball heritage, Air Jordan culture' },

  // ── K ──
  { name: 'Kipling', nameHe: 'קיפלינג', slug: 'kipling', categories: ['accessory'], priceRange: 'mid', gender: ['women', 'kids'], styleDNA: 'colorful lightweight bags with monkey keychain' },

  // ── L ──
  { name: 'Lacoste', nameHe: 'לקוסט', slug: 'lacoste', categories: ['tops', 'shoes', 'accessory'], priceRange: 'premium', gender: ['men', 'women', 'kids'], styleDNA: 'French sport-chic, polo shirt elegance' },
  { name: 'Laline', nameHe: 'ללין', slug: 'laline', categories: ['accessory'], priceRange: 'mid', gender: ['women'], styleDNA: 'Israeli bath and body luxury brand' },
  { name: 'Lee', nameHe: 'לי', slug: 'lee', categories: ['bottoms', 'tops'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'classic American denim workwear' },
  { name: "Levi's", nameHe: 'ליוויס', slug: 'levis', categories: ['bottoms', 'tops', 'accessory'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'iconic denim heritage, 501 jeans culture' },

  // ── M ──
  { name: 'Mango', nameHe: 'מנגו', slug: 'mango', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'mid', gender: ['women', 'men', 'kids'], styleDNA: 'Mediterranean chic, polished casual' },
  { name: 'Michael Kors', nameHe: 'מייקל קורס', slug: 'michael-kors', categories: ['accessory', 'dresses'], priceRange: 'premium', gender: ['women'], styleDNA: 'jet-set American luxury accessories' },
  { name: 'Minene', nameHe: 'מיננה', slug: 'minene', categories: ['kids'], priceRange: 'budget', gender: ['kids'], styleDNA: 'baby and toddler essentials' },

  // ── N ──
  { name: 'Nautica', nameHe: 'נאוטיקה', slug: 'nautica', categories: ['tops', 'bottoms'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'nautical-inspired American sportswear' },
  { name: 'New Balance', nameHe: 'ניו באלאנס', slug: 'new-balance', categories: ['shoes', 'sportswear'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'dad-core retro running heritage' },
  { name: 'New Era', nameHe: 'ניו ארה', slug: 'new-era', categories: ['accessory'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'official fitted caps and snapbacks' },
  { name: 'Nike', nameHe: 'נייקי', slug: 'nike', categories: ['shoes', 'sportswear', 'tops', 'bottoms'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'athletic performance meets street style' },
  { name: 'Noisy May', nameHe: 'נויזי מיי', slug: 'noisy-may', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['women'], styleDNA: 'Danish young fashion, denim-focused' },

  // ── O ──
  { name: 'Oakley', nameHe: 'אוקלי', slug: 'oakley', categories: ['accessory', 'sportswear'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'sport sunglasses and performance eyewear' },
  { name: 'Old Navy', nameHe: 'אולד נייבי', slug: 'old-navy', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'affordable American family casual' },
  { name: 'On Running', nameHe: 'און ראנינג', slug: 'on-running', categories: ['shoes', 'sportswear'], priceRange: 'premium', gender: ['men', 'women'], styleDNA: 'Swiss engineered running shoes, CloudTec' },
  { name: "O'Neill", nameHe: 'אוניל', slug: 'oneill', categories: ['tops', 'swimwear'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'California surf and snow lifestyle' },
  { name: 'ONLY', nameHe: 'אונלי', slug: 'only', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['women'], styleDNA: 'Scandinavian everyday basics' },

  // ── P ──
  { name: 'Palladium', nameHe: 'פלדיום', slug: 'palladium', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'French military heritage boots' },
  { name: 'Pepe Jeans', nameHe: 'פפה ג׳ינס', slug: 'pepe-jeans', categories: ['bottoms', 'tops'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'British denim and casual fashion' },
  { name: 'Prada', nameHe: 'פראדה', slug: 'prada', categories: ['accessory'], priceRange: 'luxury', gender: ['women', 'men'], styleDNA: 'Italian intellectual luxury, minimal chic' },
  { name: 'Puma', nameHe: 'פומה', slug: 'puma', categories: ['shoes', 'sportswear'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'sporty casual with bold graphics' },

  // ── Q ──
  { name: 'Quiksilver', nameHe: 'קוויקסילבר', slug: 'quiksilver', categories: ['tops', 'bottoms', 'swimwear'], priceRange: 'mid', gender: ['men', 'kids'], styleDNA: 'surf and skate culture' },

  // ── R ──
  { name: 'Ralph Lauren', nameHe: 'ראלף לורן', slug: 'ralph-lauren', categories: ['tops', 'bottoms', 'accessory'], priceRange: 'luxury', gender: ['men', 'women', 'kids'], styleDNA: 'preppy American luxury, equestrian heritage' },

  // ── S ──
  { name: 'Saucony', nameHe: 'סאוקוני', slug: 'saucony', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'heritage running sneakers, Jazz icon' },
  { name: 'Shilav', nameHe: 'שילב', slug: 'shilav', categories: ['kids'], priceRange: 'budget', gender: ['kids'], styleDNA: 'Israeli baby and kids clothing chain' },

  // ── T ──
  { name: 'Terminal X', nameHe: 'טרמינל X', slug: 'tx-house', categories: ['tops', 'bottoms', 'dresses', 'swimwear'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'Terminal X house brand, trend-driven basics' },
  { name: 'Terminal X Kids', nameHe: 'טרמינל X קידס', slug: 'terminal-x-kids', categories: ['tops', 'bottoms', 'kids'], priceRange: 'budget', gender: ['kids'], styleDNA: 'Terminal X own kids line' },
  { name: 'The Children\'s Place', nameHe: 'דה צ׳ילדרנס פלייס', slug: 'the-childrens-place', categories: ['kids'], priceRange: 'budget', gender: ['kids'], styleDNA: 'affordable American kids fashion' },
  { name: 'The North Face', nameHe: 'דה נורת׳ פייס', slug: 'the-north-face', categories: ['tops', 'accessory', 'sportswear'], priceRange: 'premium', gender: ['men', 'women', 'kids'], styleDNA: 'outdoor performance turned street flex' },
  { name: 'Timberland', nameHe: 'טימברלנד', slug: 'timberland', categories: ['shoes', 'tops'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'iconic yellow boot, rugged outdoor style' },
  { name: 'Tommy Hilfiger', nameHe: 'טומי הילפיגר', slug: 'tommy-hilfiger', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'premium', gender: ['men', 'women', 'kids'], styleDNA: 'preppy Americana, red-white-blue heritage' },
  { name: 'Tory Burch', nameHe: 'טורי ברץ׳', slug: 'tory-burch', categories: ['shoes', 'accessory'], priceRange: 'luxury', gender: ['women'], styleDNA: 'American bohemian luxury, Reva ballet flat' },

  // ── U ──
  { name: 'UGG', nameHe: 'אג', slug: 'ugg', categories: ['shoes'], priceRange: 'mid', gender: ['women', 'men', 'kids'], styleDNA: 'Australian sheepskin boots, cozy comfort' },
  { name: 'Under Armour', nameHe: 'אנדר ארמור', slug: 'under-armour', categories: ['sportswear', 'shoes', 'tops'], priceRange: 'mid', gender: ['men', 'women', 'kids'], styleDNA: 'performance-driven athletic gear' },
  { name: 'Uniqlo', nameHe: 'יוניקלו', slug: 'uniqlo', categories: ['tops', 'bottoms'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'Japanese minimalist everyday essentials' },

  // ── V ──
  { name: 'Valentino', nameHe: 'ולנטינו', slug: 'valentino', categories: ['accessory'], priceRange: 'luxury', gender: ['women', 'men'], styleDNA: 'Italian haute couture, Rockstud icon' },
  { name: 'Vans', nameHe: 'ואנס', slug: 'vans', categories: ['shoes', 'tops'], priceRange: 'budget', gender: ['men', 'women', 'kids'], styleDNA: 'skate culture iconic, Off The Wall' },
  { name: 'Veja', nameHe: 'ווג׳ה', slug: 'veja', categories: ['shoes'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'French sustainable eco-friendly sneakers' },
  { name: 'Vero Moda', nameHe: 'ורו מודה', slug: 'vero-moda', categories: ['tops', 'bottoms', 'dresses'], priceRange: 'budget', gender: ['women'], styleDNA: 'Danish fast fashion for young women' },
  { name: 'Versace', nameHe: 'ורסאצ׳ה', slug: 'versace', categories: ['accessory'], priceRange: 'luxury', gender: ['men', 'women'], styleDNA: 'Italian bold glamour, Medusa head, baroque' },
  { name: 'Volcom', nameHe: 'וולקום', slug: 'volcom', categories: ['tops', 'bottoms', 'swimwear'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'surf, skate and snow youth culture' },

  // ── W ──
  { name: 'Wrangler', nameHe: 'רנגלר', slug: 'wrangler', categories: ['bottoms', 'tops'], priceRange: 'mid', gender: ['men', 'women'], styleDNA: 'Western denim heritage, rugged casual' },

  // ── Y ──
  { name: 'Yanga', nameHe: 'יאנגה', slug: 'yanga', categories: ['tops', 'bottoms', 'kids'], priceRange: 'budget', gender: ['kids'], styleDNA: 'Fox Group kids brand' },
  { name: 'Yves Saint Laurent', nameHe: 'איב סן לורן', slug: 'yves-saint-laurent', categories: ['accessory'], priceRange: 'luxury', gender: ['women', 'men'], styleDNA: 'French revolutionary luxury, Le Smoking tuxedo' },

  // ── Z ──
  { name: 'Zadig & Voltaire', nameHe: 'זאדיג אנד וולטר', slug: 'zadig-and-voltaire', categories: ['tops', 'bottoms', 'dresses', 'accessory'], priceRange: 'premium', gender: ['women', 'men'], styleDNA: 'Parisian rock-chic with cashmere and skulls' },
];

// ════════════════════════════════════════════════════════════════
//  ENFORCEMENT — No Outside Brands
// ════════════════════════════════════════════════════════════════

/**
 * The set of all allowed brand names (case-insensitive lookup).
 * Used to validate AI output — if the AI suggests a brand not
 * in this set, it MUST be rejected/replaced.
 */
export const ALLOWED_BRAND_NAMES: Set<string> = new Set(
  TERMINAL_X_BRANDS.map(b => b.name.toLowerCase())
);

/**
 * Check if a brand name is sold on Terminal X.
 * Returns false for any brand not in our verified list.
 */
export function isBrandAllowed(brandName: string): boolean {
  return ALLOWED_BRAND_NAMES.has(brandName.toLowerCase());
}

/**
 * AI PROMPT ENFORCEMENT BLOCK — inject this into every Gemini prompt
 * for the Israeli clone to prevent outside brand suggestions.
 *
 * NOTE: Prompt is in ENGLISH so Gemini 2.5 Flash doesn't get confused.
 * Only the AI's OUTPUT text (name, description, reason) should be in Hebrew.
 */
export const BRAND_ENFORCEMENT_PROMPT = `
UNBREAKABLE RULE — BRAND RESTRICTION:
You may ONLY use brands from the approved list below. Do NOT suggest, invent,
or reference ANY brand not on this list. Every single item you suggest MUST be
purchasable on Terminal X Israel (terminalx.com). If you are unsure whether a
brand is on the list — do NOT use it.

APPROVED BRANDS (Terminal X Israel inventory):
${TERMINAL_X_BRANDS.map(b => b.name).join(' · ')}

VIOLATIONS: Do NOT invent brand names. Do NOT suggest brands from outside this
list. Do NOT use fictional designer names. ONLY the brands listed above.

OUTPUT LANGUAGE: Return all user-facing text fields (name, description, reason,
comic_relief) in Hebrew (עברית). But the "designer" field must use the brand's
English name exactly as it appears in the approved list above.

CURRENCY: All price_estimate values must be in ₪ (ILS/NIS). Examples: ₪149, ₪299, ₪549.
`;

// ════════════════════════════════════════════════════════════════
//  URL Helpers
// ════════════════════════════════════════════════════════════════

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
 * Build brand list string for AI prompts, optionally filtered
 */
export function getBrandPromptList(
  filter?: { gender?: string; priceRange?: string; category?: string }
): string {
  let brands: TerminalXBrand[] = [...TERMINAL_X_BRANDS];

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

/**
 * Get brand by slug (for building links from AI output)
 */
export function getBrandByName(name: string): TerminalXBrand | undefined {
  return TERMINAL_X_BRANDS.find(
    b => b.name.toLowerCase() === name.toLowerCase()
  );
}
