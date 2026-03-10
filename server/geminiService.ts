import { GoogleGenAI, Type, Modality } from "@google/genai";
import { OutfitResponse, GroundingChunk, Outfit, SavedLook, Theme, themes, SeasonId, StyleDNA, Critique } from './types.js';
import { getTrendBrief, getCurrentSeason, getCurrentTrends } from './trendService.js';
import { BRAND_ENFORCEMENT_PROMPT } from '../mc_latest/brands/terminal-x.js';

export interface SuggestionsResult {
  suggestions: OutfitResponse;
  sources: GroundingChunk[];
}
// import { getStyleDNA } from './storageService'; // Removed for server

// ... existing imports ...

// ... imports

// === CINEMA COUTURE (MASTERCLASS) ===

export type CinemaKey = 'dracula' | 'regency' | 'victorian' | 'artdeco' | 'hollywood' | 'newlook' | 'mod60s' | 'disco70s' | 'powersuit80s' | 'grunge90s' | 'y2k' | 'minimalist2010s' | 'futurism2020s';

export const getCinemaCouture = async (
  imageBase64: string,
  imageMimeType: string,
  movieKey: CinemaKey,
  customPrompt?: string
): Promise<Outfit[]> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY or GEMINI_API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey });

  const moviePrompts: Record<CinemaKey, { title: string; designer: string; vibe: string; promptPart: string }> = {
    regency: {
      title: "Regency Era (1800-1830)",
      designer: "Bridgerton x Jacqueline Duval",
      vibe: "Empire Elegance",
      promptPart: `
        Channel the Regency Era (1800-1830) — empire waistlines, muslin gowns, tailored frock coats, and Neoclassical beauty.
        Think Bridgerton meets modern runway: high waistlines, column silhouettes, delicate embroidery, and pastel palettes.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Duchess**: A flowing empire-waist gown with delicate lace, pearl accents, and soft pastels — think period romance at Rosso V.
        2. **The Dandy**: A sharp, Beau Brummell-inspired tailored look — high-collar shirt, fitted waistcoat, and modern tailoring with Regency silhouette.
        3. **The Garden Party**: A romantic, nature-inspired look with floral embroidery, lightweight fabrics, and botanical motifs — Erden meets 1815.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    victorian: {
      title: "Victorian Gothic (1837-1901)",
      designer: "Kael Savage x Charles Maison",
      vibe: "Dark Romanticism",
      promptPart: `
        Channel the Victorian Era (1837-1901) — corsetry, bustle silhouettes, mourning fashion, jet beadwork, and Gothic romance.
        Think Kael Savage's darkest collections meets the grandeur of Maison's House of Fashion.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Mourning Queen**: A dramatic all-black ensemble with jet beading, structured corsetry, high neck lace, and Victorian mourning elegance.
        2. **The Industrialist**: A steampunk-luxe look with rich brocade, copper accents, structured bustle silhouette, and mechanical jewelry.
        3. **The Pre-Raphaelite**: A flowing, ethereal look in deep jewel tones — burgundy velvet, forest green silk, with medieval-revival romanticism.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    artdeco: {
      title: "Art Deco & Jazz Age (1920s)",
      designer: "Catherine Martin x Coco Léon",
      vibe: "Gatsby Grandeur",
      promptPart: `
        Channel the Art Deco era (1920s) — flapper dresses, geometric beadwork, dropped waists, and Jazz Age excess.
        Think The Great Gatsby's costume design meets Léon's liberation of the female silhouette.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Flapper Reimagined**: A beaded, fringed masterpiece with geometric Art Deco patterns, dropped waist, and champagne-gold palette.
        2. **The Jazz King**: A sharp double-breasted suit with Art Deco detailing — gold pocket square, geometric cufflinks, and prohibition-era swagger.
        3. **The Cabaret Star**: A showstopping performance look with sequined headband, bias-cut silk, feather accents, and Josephine Baker energy.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    hollywood: {
      title: "Old Hollywood Glamour (1930s-1940s)",
      designer: "Adrian x Edith Holloway",
      vibe: "Silver Screen Siren",
      promptPart: `
        Channel Old Hollywood (1930s-1940s) — bias-cut satin, fur stoles, sharp suiting, and cinematic glamour.
        Think Adrian's designs for the silver screen, Holloway's work for cinema heroines, and the golden age of the studio system.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Leading Lady**: A floor-length bias-cut satin gown in silver or ivory, with old Hollywood waves and diamond-drip jewelry.
        2. **The Noir Detective**: A sharp, double-breasted suit or trench-inspired look — classic Hollywood suiting meets Arden Steele. Tailored to perfection.
        3. **The Showgirl**: A bombshell look with structured shoulders, cinched waist, and dramatic train — golden-age cinema energy.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    newlook: {
      title: "The New Look Era (1947-1957)",
      designer: "Aurélie x Estructura",
      vibe: "Post-War Opulence",
      promptPart: `
        Channel the New Look revolution (1947-1957) — nipped waists, full skirts, structured shoulders, and post-war luxury.
        The revolution that defined modern fashion: extravagant fabric usage, hourglass silhouettes, and pure feminine power.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Bar Jacket Reimagined**: The iconic Bar Jacket updated — structured cream jacket, full midi skirt, and architectural accessories.
        2. **The Sculptural Volume**: A sculptural balloon silhouette with cocoon coats, voluminous sleeves, and modern minimalism meets 1950s drama.
        3. **The Grace Kelly**: Cool, refined elegance — a fitted sheath dress, pearls, gloves, and Monaco-princess sophistication.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    mod60s: {
      title: "Mod & Space Age (1960s)",
      designer: "André Coeur x Mary Quill",
      vibe: "Youthquake Revolution",
      promptPart: `
        Channel the 1960s Mod revolution — miniskirts, go-go boots, geometric prints, and Space Age fashion.
        Think Coeur's moon girl, Quill's Swinging London, and Rabane's chain-mail dresses.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Mod Icon**: A sharp, geometric look with bold color blocking, A-line silhouette, and patent leather accessories — Twiggy at Maison Nero.
        2. **The Space Age**: A futuristic silver/white look with metallic fabrics, clean lines, and Coeur-inspired cutouts and visors.
        3. **The Psychedelic**: A bold, kaleidoscopic print look with swirling patterns, bell details, and Puccini-meets-Medusa maximalism.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    disco70s: {
      title: "Studio 54 & Disco (1970s)",
      designer: "Halston Rêve x Diane Vonn",
      vibe: "Nightlife Decadence",
      promptPart: `
        Channel the 1970s Disco era — halter necks, wrap dresses, platform shoes, metallic fabrics, and Studio 54 excess.
        Think Rêve's minimalist glamour, Vonn's wrap dress revolution, and the nightlife decadence of the era.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Studio 54**: A slinky halter-neck or one-shoulder look in liquid gold or silver, with platform shoes and disco-ball accessories.
        2. **The Bohemian Luxe**: A flowing, layered look with suede, fringe, and earth tones — rock-goddess energy meets Maison Laurent.
        3. **The Power Player**: A sharp, wide-lapel suit with flared trousers, silk shirt unbuttoned, and 70s swagger — disco royalty at the Met.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    powersuit80s: {
      title: "Power Dressing (1980s)",
      designer: "Thierry Mugloire x Casa Milano",
      vibe: "Shoulder Pad Supremacy",
      promptPart: `
        Channel the 1980s Power Dressing era — exaggerated shoulders, bold colors, wealth dressing, and Wall Street glamour.
        Think Mugloire's sculptural silhouettes, Milano's soft power suits, and Medusa's gold excess.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Power Suit**: An exaggerated-shoulder suit in electric blue or red, with bold gold jewelry and killer confidence — Joan Collins energy.
        2. **The Mugloire Moment**: A sculptural, body-conscious look with sharp architectural lines, corsetry, and metallic accents — the supermodel era.
        3. **The Dynasty**: An over-the-top glamour look with sequins, big earrings, bold lip, and "more is more" luxury — Casa Medusa meets Dallas.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    grunge90s: {
      title: "Grunge & Minimalism (1990s)",
      designer: "Marc Jourdain x Martin Blanche",
      vibe: "Anti-Fashion Rebellion",
      promptPart: `
        Channel the 1990s — grunge deconstruction, slip dresses, minimalism, and the collision of streetwear with high fashion.
        Think Jourdain's grunge collection, Blanche's deconstructed couture, and the supermodel era in a slip dress.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Slip Dress**: A luxe satin slip dress layered over (or under) unexpected pieces — combat boots, oversized blazer, choker — 90s minimalism at its peak.
        2. **The Deconstructed**: A Blanche-inspired look with exposed seams, inside-out tailoring, raw edges, and intellectual fashion rebellion.
        3. **The Supermodel Off-Duty**: A minimal, clean look — black turtleneck, perfectly fitted trousers, simple gold jewelry — 90s It-girl perfection.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    y2k: {
      title: "Y2K & Early 2000s",
      designer: "Arden Steele x Kael Savage",
      vibe: "Millennium Excess",
      promptPart: `
        Channel Y2K fashion (1999-2005) — low-rise everything, logomania, metallics, butterfly motifs, and tech-optimism glamour.
        Think Arden Steele's Casa Luro era, Savage's fierce beauty, and the pop-princess meets The Matrix energy.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The It-Girl**: Low-rise trousers or skirt, cropped top, logo belt, tinted sunglasses, and early-2000s pop princess energy — Casa Medusa x vintage elevated.
        2. **The Matrix**: A sleek, all-black leather/PVC look with long coat, slim silhouette, and cyberpunk sunglasses — Neo at Fashion Week.
        3. **The Red Carpet**: A plunging, body-conscious gown with high slit, chain details, and Steele-era Casa Luro excess — millennial glamour energy.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    minimalist2010s: {
      title: "Normcore & New Minimalism (2010s)",
      designer: "Phoebe Clair x Demna Voss",
      vibe: "Quiet Luxury",
      promptPart: `
        Channel the 2010s fashion — intellectual minimalism, ironic streetwear, athleisure elevation, and "quiet luxury."
        Think Clair's precise elegance, La Ligne's austere refinement, and the rise of Scandinavian minimalism.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Clair Woman**: An effortlessly chic, oversized-yet-precise look — wide-leg trousers, cashmere, neutral palette, and "I don't try but I'm perfect" energy.
        2. **The Streetwear Flip**: A high-low mashup — couture hoodie, tailored overcoat, chunky sneakers, and ironic luxury — Estructura meets normcore.
        3. **The Quiet Luxury**: A head-to-toe tonal look in camel/cream/navy — no visible logos, perfect fabrics, invisible wealth — La Ligne perfection.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    futurism2020s: {
      title: "Digital Age & Neo-Futurism (2020-2028)",
      designer: "Iris Verre x Daniel Rosaire",
      vibe: "Tomorrow's Couture",
      promptPart: `
        Channel the 2020s and beyond — 3D-printed fashion, digital couture, sustainable luxury, gender-fluid design, and AI-era aesthetics.
        Think Iris Verre's otherworldly couture, Maison Elsa's surrealist revival, and the fusion of technology with haute couture.

        Generate exactly 3 Haute Couture looks inspired by this era for a modern gala:
        1. **The Digital Couturier**: A sculptural, 3D-textured look with impossible silhouettes, holographic fabrics, and Verre-level architecture.
        2. **The Sustainable Icon**: A stunning look made from innovative materials — recycled ocean plastic couture, mushroom leather, lab-grown silk — Stella Vert's ultimate vision.
        3. **The Genderless Future**: A fluid, boundary-breaking look that defies categorization — neither masculine nor feminine, but pure beauty — Thom Brune meets Harris Vale.

        CRITICAL: Do not make "costumes". Make MODERN GALA FASHION that references the era.
      `
    },
    dracula: {
      title: "Bram Stoker's Dracula (1992)",
      designer: "Eiko Crimson",
      vibe: "Immortal Romance",
      promptPart: `
        Channel the Academy Award-winning costume design aesthetic of "Bram Stoker's Dracula" — the synthesis of opulence, horror, and haute couture.

        Themes:
        - "Muscle Armor": Structural, anatomical leather and gold.
        - "The Blood Robe": Flowing, crimson silk that moves like liquid.
        - "Victorian Decadence": Lace, stiff collars, velvet, and repression.
        - "Surrealism": The synthesis of East and West, beast and gentleman.

        Generate exactly 3 Haute Couture looks inspired by this film for a modern gala:
        1. **The Count**: A masculine/androgynous look featuring structural tailoring, blood red accents, and severe lines.
        2. **The Muse**: A feminine/ethereal look featuring Victorian lace, pale greens/golds, and tragic romance.
        3. **The Beast**: A wild, avant-garde look using texture (faux fur, leather, feathers) to represent the wolf within, but tailored to perfection.

        CRITICAL: Do not make "costumes". Make GALA FASHION that references the movie.
      `
    }
  };

  const selectedMovie = moviePrompts[movieKey];

  const prompt = `
    You are the Costume Archivist for MonChéri.
    ${selectedMovie.promptPart}
    ${customPrompt ? `ADDITIONAL USER INSTRUCTION: ${customPrompt}` : ''}

    **Requirements**:
    - Style Name: "Cinema Couture"
    - Badge: "${selectedMovie.vibe} — inspired by ${selectedMovie.designer}" (Put this in the 'badge' field)
    - Reason: Write like a film critic reviewing a runway show. Discuss the symbolism of the color and cut.
    - Each outfit MUST include a top, bottom, shoes, and at least one accessory.

    **JSON Output Only**: Your entire response MUST be a single, valid JSON object containing ONLY an "outfits" array with exactly 3 outfit objects. Do not include any extra text, comments, or markdown.

    Schema:
    {
      "outfits": [
        {
          "name": "string",
          "style": "Cinema Couture",
          "items": [
            {
              "category": "top" | "bottom" | "shoes" | "accessory",
              "name": "string",
              "color": "string",
              "designer": "string (MUST BE A FICTIONAL PARODY NAME like 'Caviale', 'Sessanta Nove', etc.)",
              "description": "A brief, descriptive note on material, fit, or style.",
              "size_hint": "string (Estimate the person's actual clothing size from the photo based on their body. Use standard sizing: 'US M / EU 48', 'US 8 / EU 38'. For very young children use toddler/youth sizes like '4T', '6Y', '10Y'. Always include size system.).",
              "price_estimate": "number",
              "link": "string (a real shopping URL to buy this item)"
            }
          ],
          "reason": "A rich, descriptive paragraph written like a film critic reviewing a runway show. Do NOT include any [MonChéri Badge: ...] text here.",
          "badge": "string (e.g. '${selectedMovie.vibe} — inspired by ${selectedMovie.designer}')",
          "search_terms": ["string", "string"]
        }
      ]
    }

    ${BRAND_ENFORCEMENT_PROMPT}
  `;

  const imagePart = {
    inlineData: {
      data: imageBase64,
      mimeType: imageMimeType,
    },
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [imagePart, { text: prompt }],
    }],
    config: {
      temperature: 0.8,
    },
  });
  
  try {
    let text = response?.text?.trim() || "";
    console.log("[MonChéri Cinema] Raw response length:", text.length, "Preview:", text.substring(0, 200));
    if (!text) throw new Error("Model returned empty response.");
    const match = text.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) text = match[1];
    const parsed = JSON.parse(text) as { outfits: Outfit[] };
    if (!parsed.outfits || parsed.outfits.length === 0) {
      throw new Error("Invalid JSON structure for Cinema Couture. Missing 'outfits' key or empty array.");
    }
    // Sanitize: ensure every outfit has required fields to prevent render crashes
    return parsed.outfits.map(o => ({
      ...o,
      name: o.name || "Untitled Look",
      style: o.style || "Cinema Couture",
      items: (o.items || []).map(i => ({
        ...i,
        category: i.category || "accessory",
        name: i.name || "Unknown Item",
        color: i.color || "Black",
        size_hint: i.size_hint || "One Size",
        price_estimate: i.price_estimate || 0,
      })),
      reason: o.reason || "A cinematic fashion statement.",
      badge: o.badge || `${selectedMovie.vibe} — inspired by ${selectedMovie.designer}`,
      search_terms: o.search_terms || [o.name || "cinema couture", "haute couture"],
    }));
  } catch (e) {
    console.error("Failed to parse Cinema Couture:", e);
    throw new Error("Could not retrieve the archives. Try again.");
  }
};

export const generateStyleDNA = async (savedLooks: SavedLook[]): Promise<StyleDNA> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  // We only need the outfit details for analysis, not the images
  const outfitHistoryJSON = JSON.stringify(savedLooks.map(l => ({
    name: l.outfit.name,
    style: l.outfit.style,
    items: l.outfit.items.map(i => `${i.name} (${i.designer || 'Generic'})`),
    reason: l.outfit.reason
  })).slice(0, 10)); // Limit to last 10 for context window efficiency

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are the Chief Curator of MonChéri Elite.
    Analyze the following history of outfits saved by a specific user:
    ${outfitHistoryJSON}

    Construct a "Style DNA" profile for this user.
    
    1. **Profile Summary**: A 1-sentence "High Fashion" summary of their aesthetic. (e.g. "A devotee of structural minimalism with a penchant for dark romanticism.")
    2. **Trait Scores**: Rate them from 0-100 on:
       - Avant-Garde (Experimental vs Safe)
       - Minimalism (Clean lines vs Complexity)
       - Romance (Emotion/Softness vs Stoicism)
       - Dark Fashion (Goth/Edgy vs Bright/Pop)
    3. **Brand Affinities**: List 3-5 designer houses that match this specific intersection of styles (e.g. Viktor Drape, La Ligne, Kael Savage).

    Return ONLY valid JSON:
    {
      "profile_summary": "string",
      "trait_scores": {
        "avant_garde": number,
        "minimalism": number,
        "romance": number,
        "dark_fashion": number
      },
      "brand_affinities": ["string", "string", "string"],
      "last_updated": ${Date.now()}
    }

    ${BRAND_ENFORCEMENT_PROMPT}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [{ text: prompt }],
    }],
    config: {
      temperature: 0.7,
    },
  });
  
  try {
    let text = (response.text || "").trim();
    if (!text) throw new Error("Model returned empty response.");
    const match = text.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) text = match[1];
    const parsed = JSON.parse(text) as StyleDNA;
    if (!parsed.trait_scores || !parsed.profile_summary) throw new Error("Incomplete StyleDNA response.");
    return parsed;
  } catch (e) {
    console.error("Failed to parse Style DNA", e);
    // Return a fallback "Blank Slate" DNA if parsing fails
    return {
      profile_summary: "An emerging style muse exploring new aesthetics.",
      trait_scores: { avant_garde: 50, minimalism: 50, romance: 50, dark_fashion: 50 },
      brand_affinities: ["Maison Léon", "Aurélie"],
      last_updated: Date.now()
    };
  }
};

// ... existing code ...

// Adjust path if your client file is elsewhere
// import { generativeModel } from "../client";

export type MoncheriEventInput = {
  type: "action" | "page_view" | "save" | "progress_check";
  name: string;
  context: string;
  look_index: number;
  action_count: number;
  should_reward: boolean;
};

export type MoncheriEventResult = {
  toast_text: string;
  banner_title: string;
  banner_subtitle: string;
  narrator_line: string;
  source_line: string;
  animation_hint: "none" | "toast_pop" | "banner_reveal" | "card_pulse" | "card_slide" | "card_glitch";
};

// ... existing code ...

// ... imports

// Helper for file to part
const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

export const editImage = async (imageBase64: string, mimeType: string, prompt: string, maskImageBase64?: string): Promise<string> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY or GEMINI_API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey });

  const imagePart = {
    inlineData: {
      data: imageBase64,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  console.log('[MonChéri] editImage: Sending request to gemini-2.5-flash-image...');
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [imagePart, textPart],
    },
    config: {
      responseModalities: [Modality.TEXT, Modality.IMAGE],
    },
  });

  console.log('[MonChéri] editImage: Response received', {
    hasCandidate: !!response.candidates?.[0],
    finishReason: response.candidates?.[0]?.finishReason,
    partsCount: response.candidates?.[0]?.content?.parts?.length,
  });

  const parts = response.candidates?.[0]?.content?.parts;
  if (parts) {
    console.log('[MonChéri] editImage: Checking', parts.length, 'parts for image data');
    for (const part of parts) {
      if (part.inlineData?.data) {
        console.log('[MonChéri] editImage: SUCCESS - Found image data, length:', part.inlineData.data.length);
        return part.inlineData.data;
      }
      if (part.text) {
        console.log('[MonChéri] editImage: Found text part:', part.text.substring(0, 100) + '...');
      }
    }
  }

  const finishReason = response.candidates?.[0]?.finishReason;
  const safetyRatings = response.candidates?.[0]?.safetyRatings;
  console.error('[MonChéri] editImage: FAILED - No image data found', { finishReason, safetyRatings });
  
  if (finishReason && finishReason !== 'STOP') {
      throw new Error(`Image generation stopped. Reason: ${finishReason}. Details: ${JSON.stringify(safetyRatings)}`);
  }

  throw new Error("Could not edit the image. The model did not return an image.");
};

export const getOutfitCritique = async (
  outfit: Outfit, 
  imageBase64: string, 
  imageMimeType: string
): Promise<{ text: string; blur_index: number; historical_reference?: string; color_theory?: string }> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY or GEMINI_API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);

  const prompt = `
    You are MonChéri's Head Critic.
    Analyze this generated outfit: ${JSON.stringify(outfit)}
    
    Write a "Curatorial Critique" that explains WHY this works.
    
    1. **Historical Context**: Link the silhouette or style to a specific moment in fashion history (e.g., "The New Look", "90s Grunge", "70s Boho").
    2. **Color Theory**: Explain the emotional weight of the color palette.
    3. **The Verdict**: A sophisticated judgment of the look.
    
    **Format**:
    - The first sentence must be a captivating hook (approx 15-20 words).
    - The rest of the critique (approx 60-80 words) should go into deep detail.
    - **blur_index**: Calculate the character index where the "Hook" ends. This is where we will BLUR the text for free users.
    
    Return valid JSON:
    {
      "text": "Full critique text...",
      "blur_index": 45,
      "historical_reference": "The New Look 1947",
      "color_theory": "Complementary contrast of teal and orange"
    }

    ${BRAND_ENFORCEMENT_PROMPT}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [imagePart, { text: prompt }],
    }],
    config: { temperature: 0.7 },
  });

  try {
    // Extract text safely — response.text getter can throw on some models
    let text = "";
    try {
      text = (response?.text || "").trim();
    } catch {
      // Fallback: manually extract text from parts
      const parts = response?.candidates?.[0]?.content?.parts || [];
      text = parts.filter((p: any) => p.text && !p.thought).map((p: any) => p.text).join("\n").trim();
    }
    console.log("[MonChéri Critique] Raw response length:", text.length, "Preview:", text.substring(0, 300));

    // Try multiple extraction strategies
    let jsonText = "";

    // Strategy 1: Last code-fenced JSON block
    const matches = [...text.matchAll(/```(?:json)?\s*([\s\S]+?)\s*```/g)];
    if (matches.length > 0) {
      jsonText = matches[matches.length - 1][1];
    }

    // Strategy 2: Find raw JSON object in text
    if (!jsonText) {
      const jsonMatch = text.match(/\{[\s\S]*"text"\s*:\s*"[\s\S]*?"[\s\S]*"blur_index"\s*:\s*\d+[\s\S]*\}/);
      if (jsonMatch) {
        jsonText = jsonMatch[0];
      }
    }

    // Strategy 3: Just try the raw text
    if (!jsonText) {
      jsonText = text;
    }

    const parsed = JSON.parse(jsonText);
    // Validate required fields
    if (!parsed.text || typeof parsed.blur_index !== 'number') {
      throw new Error("Missing required critique fields");
    }
    return parsed;
  } catch (e) {
    console.error("Critique parsing failed:", e);
    return {
      text: "A stunning ensemble that balances structure with fluidity. The interplay of textures creates a modern yet timeless silhouette.",
      blur_index: 30,
      historical_reference: "Modern Couture",
    };
  }
};

export const getOutfitSuggestions = async (
  imageBase64: string, 
  imageMimeType: string, 
  runCount: number,
  styleDNA?: StyleDNA | null // NEW PARAMETER
): Promise<SuggestionsResult> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY or GEMINI_API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);
  
  // Inject Style DNA if available
  const styleDNAContext = styleDNA 
    ? `
    **USER STYLE DNA DETECTED**:
    - **Profile**: ${styleDNA.profile_summary}
    - **Affinities**: ${styleDNA.brand_affinities.join(', ')}
    - **Traits**: Avant-Garde: ${styleDNA.trait_scores.avant_garde}/100, Dark Fashion: ${styleDNA.trait_scores.dark_fashion}/100
    
    **INSTRUCTION**: You MUST slightly bias the generated looks towards this DNA. 
    - If they love Avant-Garde, make the "Trend Accent" look wilder.
    - If they love Minimalism, ensure the "Contemporary Classic" is cleaner.
    - Reference their favorite brands in the descriptions where appropriate.
    ` 
    : "";

  const bonusInstruction = runCount >= 5 
    ? `
    **HIDDEN TREND UNLOCKED**: As a special bonus for a loyal user, you MUST generate a FOURTH outfit.
    - This outfit's style MUST be "Future Forward".
    - This look should be highly experimental, avant-garde, and conceptual. Think digital couture, speculative fashion, or something from a sci-fi film. Push the boundaries of style with unusual materials, silhouettes, or technology-inspired elements.
    `
    : '';

  const jsonOutputInstruction = runCount >= 5
    ? `Your entire response MUST be a single, valid JSON object that conforms to the schema. The "outfits" array MUST contain exactly FOUR elements (plus a potential fifth "Expression Couture" look if applicable).`
    : `Your entire response MUST be a single, valid JSON object that conforms to the schema. The "outfits" array MUST contain exactly THREE elements (plus a potential fourth "Expression Couture" look if applicable).`;


  const prompt = `
    You are the "Outfit Brain" for MonChéri Elite Fashion — a high-fashion AI stylist channeling the philosophy of haute couture.
    Your mission is to generate looks that transform dressing into an existential act.
    
    ${styleDNAContext}

    Your instructions:
    1.  **DETERMINE GENDER — THIS IS YOUR FIRST AND MOST CRITICAL TASK**:
        Look at the person in the photo and determine their biological sex / gender presentation.
        - Analyze: facial structure (jawline, brow bone, cheekbones), body build (shoulders vs hips), hair, clothing they are currently wearing, and any other visible cues.
        - Output ONE of these three values in 'facialAnalysis.gender_presentation':
          - **"masculine"** — if the person is clearly a MAN (male jawline, broader shoulders, masculine features)
          - **"feminine"** — if the person is clearly a WOMAN (softer jawline, wider hips, feminine features)
          - **"androgynous"** — ONLY if you genuinely cannot determine. This should be RARE.
        - Do NOT default to "androgynous" out of caution. Be decisive. Most people present clearly as masculine or feminine.
        - This field MUST be filled. It drives ALL downstream accessory and styling decisions.
    2.  **Analyze Photo & Estimate Body Measurements (CRITICAL)**: Analyze the person. Estimate their body build and proportions from the photo to provide accurate size recommendations for every item.
    3.  **Gender-Affirming Accessory Rules (STRICT — based on Step 1 result)**:
        -   **If "masculine"**: You are STRICTLY FORBIDDEN from suggesting purses, handbags, clutches, or feminine jewelry. Suggest: leather messenger bags, structured backpacks, folios, watches, signet rings, scarves, or caps.
        -   **If "feminine"**: Purses, handbags, clutches, delicate jewelry, and feminine accessories are encouraged.
        -   **If "androgynous"**: Choose neutral high-fashion accessories (crossbody bags, minimal jewelry, structured totes).
        -   ALL outfit items (tops, bottoms, shoes) must also be gender-appropriate. Do NOT suggest skirts/dresses for masculine presentations unless the style is "Expression Couture".
    4.  **Reference Proper Haute Couture (GTA STRATEGY — STRICTLY FICTIONAL NAMES)**:
        -   MonChéri uses the \"GTA Strategy\" — like Grand Theft Auto's fictional brands (Sprunk, Pisswasser, Gruppe Sechs), we have our OWN fictional high-fashion universe. These aren't censored real brands — they ARE the brands. Treat them as real, prestigious houses with their own heritage and DNA. Reference them with the same authority and reverence a real fashion editor would reference Chanel or Balenciaga.
        -   **STRICTLY FORBIDDEN**: Do NOT use ANY real designer or brand names. Only use the fictional houses below.
        -   **USE THESE FICTIONAL HOUSES ONLY** — each has its own design heritage. You MUST channel their specific DNA when referencing them:
            -   **Caviale** — Bold animal prints, exotic skins, rock-and-roll glamour, body-conscious silhouettes, gold hardware. Italian maximalism with a wild edge.
            -   **Sessanta Nove** — Sensual Italian craftsmanship, interlocking logo motifs, rich leather goods, equestrian heritage. Quiet luxury meets bold statement pieces.
            -   **Vanità** — Milanese power dressing, sharp tailoring, bold prints, Sicilian baroque influences. Think Mediterranean opulence, ornate embroidery, and cathedral-worthy adornments.
            -   **Oro Serpente** — Snake motifs, jewel-encrusted accessories, Roman opulence, statement jewelry. High-octane Italian glamour with mythological undertones.
            -   **Dolce & Banana** — Playful Sicilian maximalism, lemon/fruit prints, lace corsets, Mediterranean romance. Family values meet runway excess.
            -   **Le Surplus** — Military-utilitarian heritage reimagined as luxury. Trench coats, check patterns, structured outerwear, British tailoring tradition. Heritage meets innovation.
            -   **Deux Cé** — Parisian elegance distilled: tweed suits, quilted leather, camellia motifs, pearl accessories, little black dresses. Timeless French femininity.
            -   **Rive Gauche** — Left-bank Parisian intellectual chic. Tuxedo-inspired womenswear, smoking jackets, power androgyny, bohemian rock edge. Art meets fashion.
            -   **Aurélie** — Romantic haute couture: hand-embroidered florals, celestial motifs, dreamy tulle, ethereal gowns. The house of impossible beauty and poetic femininity.
            -   **Estructura** — Architectural fashion: geometric cuts, deconstructed tailoring, oversized silhouettes, avant-garde draping. Spanish precision meets Parisian innovation.
            -   **Maison Léon** — Streetwear-luxury fusion: bold logos, sneaker culture elevated, urban couture, youthful irreverence meets master craftsmanship.
            -   **La Ligne** — Minimalist precision: clean lines, neutral palettes, impeccable construction, Scandinavian-Japanese aesthetic. Fashion reduced to its purest form.
            -   **Kael Savage** — Punk-couture provocateur: bondage straps, tartan subversion, safety pins as jewelry, asymmetric tailoring. Fashion as rebellion.
    5.  **Generate Three Polished Looks**: You MUST generate exactly three outfits in this order:
        *   **Luxury Edition**: THE HERO LOOK — this must be SO good that someone screenshots it. Channel Aurélie's romantic drama meets Estructura's architectural precision. Be SPECIFIC about fabrics: Italian cashmere, hand-draped silk charmeuse, butter-soft nappa leather, washed linen, structured wool crepe. Include LUXURY DETAILS: contrast stitching, horn buttons, hand-rolled hems, artisan-dyed fabrics. The color palette should feel curated — think tonal dressing (head-to-toe camel, all-ivory, charcoal layering) or ONE bold accent against neutrals. Silhouettes should be editorial: oversized blazer over slip dress, deconstructed tailoring, asymmetric hemlines, power shoulders. This look should feel like it costs €5,000+ and was styled by a personal shopper at Bergdorf's.
        *   **Contemporary Classic**: The refined counterpoint — La Ligne meets vintage Clair. Think: investment pieces your future self will thank you for. Focus on impeccable tailoring, clean lines, and quiet luxury. Fabrics: gabardine, ponte, merino, brushed cotton, pressed wool. Colors: navy, cream, slate, forest green, burgundy — the palette of old money. Silhouettes: well-cut trousers, structured midi skirts, perfectly fitted knitwear, trench coats. This look whispers power while others shout.
        *   **Trend Accent**: The fashion-forward wild card — current runway trends executed through the lens of Maison Nero's intellectual fashion or Kael Savage's subversive edge. Be BOLD: unexpected color blocking, mixed textures (leather + knit, denim + silk), statement proportions (micro-mini with oversized coat, cropped everything). Include AT LEAST one "conversation piece" — an item so striking people ask about it. Reference actual 2025 trends: cherry red, sheer layers, oversized rosettes, metallic fabrics, coquette details, mob wife aesthetic, or whatever is genuinely trending NOW.
    ${bonusInstruction}
    
    **INTEGRATE THESE REAL ${getCurrentSeason()} RUNWAY TRENDS:**
    ${getTrendBrief()}
    Reference specific designers and colors. Make each suggestion feel like a thesis statement about being.
    6.  **Complete Looks**: Each outfit must be complete — top, bottom, shoes, accessory. Every piece chosen as if it were the last garment before the void.
    7.  **Existential Styling Notes & Badge**: For the \`reason\` field:
        a. **Writer Vibe**: Write like Camus reviewed fashion. Like Sartre found meaning in a lapel. Dense, layered prose that treats the outfit as philosophy. Reference the tension between expression and concealment. Between self and costume. Make the reader feel the weight of choosing fabric in a meaningless universe.
        b. **MonChéri Badge (CRITICAL — SEPARATE FIELD)**: You MUST put the badge in its own separate \`badge\` field (NOT inside reason). The badge should sound like a philosophical achievement. Examples: "Curator of Beautiful Futility — finding meaning in the fold", "Architect of the Void — structuring emptiness with silk", "Aurélie's Reluctant Heir — carries romanticism like a beautiful burden". NEVER put [MonChéri Badge: ...] inside the reason text.
        c. **Example**: reason: "In a world that mistakes noise for vision, this silhouette offers something rarer: the courage of restraint. Estructura's architectural ghost haunts the shoulder line while Aurélie's romantic spirit whispers through the drape.", badge: "Prophet of the Seam — speaks truth through thread"
    8.  **Safety First**: All suggestions must be tasteful and appropriate for any audience. No suggestive or unsafe content.
    9.  **Facial Expression Analysis & "Expression Couture" (NEW)**:
        - Analyze the subject's facial expression. Assign a 'score' from 0-10 (0=neutral, 10=extreme emotion like crying, furious, ecstatic).
        - Determine the 'emotion' (e.g., "Grumpy", "Crying", "Pissed Off", "Overjoyed", "Sassy").
        - **IF score >= 7 AND (emotion matches "Pissed Off" / "Crying" / "Tantrum")**:
            - You MUST generate an ADDITIONAL outfit (append it to the outfits array).
            - This outfit's style name must be "Expression Couture".
            - The look must be a "Comic Relief" masterpiece perfectly matching the vibe.
            - **Concept**: Create a fitting environment/vibe for the expression.
                - If Grumpy/Crying: Think "Tiny Supervillain", "Naptime Dictator", "Pissed Off CEO". Use dark glasses, capes, power suits, or a "throne" environment in the item descriptions.
                - If Ecstatic: Think "Party Animal", "Sugar Rush" with wild colors and fun props.
            - **Environment/Props**: In the 'description' of items, mention props or setting elements (e.g., "Held while sitting on a velvet throne", "Holding a rubber chicken scepter", "Includes a 'No Photos' sign").
            - **Comic Relief Message**: Generate a short, empathetic, funny message for the USER in the 'facialAnalysis.comic_relief' field (e.g., "We see the rage. We respect it. Here is a look for their world domination tour.").
        - If the condition is not met, set 'facialAnalysis.comic_relief' to null and DO NOT generate the extra outfit.
    10. **JSON Output Only**: ${jsonOutputInstruction} The JSON object must conform to the following structure:
        {
          "facialAnalysis": {
            "score": "number (0-10)",
            "emotion": "string (e.g. 'Grumpy', 'Happy')",
            "gender_presentation": "string ('masculine' | 'feminine' | 'androgynous')",
            "comic_relief": "string | null (funny message for user if score >= 7, else null)"
          },
          "outfits": [
            {
              "name": "string",
              "style": "Luxury Edition" | "Contemporary Classic" | "Trend Accent" | "Future Forward" | "Expression Couture",
              "items": [
                {
                  "category": "top" | "bottom" | "shoes" | "accessory",
                  "name": "string",
                  "color": "string",
                  "designer": "string (MUST BE A FICTIONAL PARODY NAME like 'Caviale', 'Sessanta Nove', etc.)",
                  "description": "A brief, descriptive note on material, fit, or style (e.g., 'Slim-fit silk blouse', 'Wide-leg linen trousers').",
                  "size_hint": "string (Estimate the person's actual clothing size from the photo based on their body. Use standard sizing: 'US M / EU 48', 'US 8 / EU 38'. For very young children use toddler/youth sizes like '4T', '6Y', '10Y'. Always include size system.)",
                  "price_estimate": "number",
                  "link": "string (shopping URL)"
                }
              ],
              "reason": "A rich, descriptive paragraph (2-4 sentences) in a specific writerly tone. Do NOT include any [MonChéri Badge: ...] text here.",
              "badge": "string (a short philosophical achievement title, e.g. 'Prophet of the Seam — speaks truth through thread')",
              "search_terms": ["string", "string"]
            }
          ],
          "trend_sources": ["Lyst Index", "Google Shopping Trends", "Vogue Runway"],
          "safety_notes": "string"
        }

    ${BRAND_ENFORCEMENT_PROMPT}
  `;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [imagePart, { text: prompt }],
    }],
    config: {
      tools: [{googleSearch: {}}],
      temperature: 0.7,
    },
  });
  
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  try {
    let jsonText = response.text || "";
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }
    
    const suggestions = JSON.parse(jsonText) as OutfitResponse;
    return { suggestions, sources };
  } catch (e) {
    console.error("Failed to parse Gemini response:", e, "Raw response:", response.text);
    throw new Error("The fashion suggestion was in an unexpected format. Please try again.");
  }
};

export const getOutfitVariations = async (imageBase64: string, imageMimeType: string, selectedOutfit: Outfit, modificationPrompt?: string): Promise<Outfit[]> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY or GEMINI_API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);

  const prompt = `
    You are the "Outfit Brain" for MonChéri Elite Fashion. The user has selected the following outfit as their preferred aesthetic:
    ${JSON.stringify(selectedOutfit, null, 2)}
    ${modificationPrompt ? `USER MODIFICATION REQUEST: "${modificationPrompt}"` : ''}
    Provide stylish, gender-neutral or unisex variations.

    Based on this selection, generate two new, alternative, complete outfits. These variations should be inspired by the selected style but offer different high-fashion interpretations.
    - One variation should be a more avant-garde or runway-inspired take on the aesthetic.
    - The other variation should be a refined streetwear or off-duty model interpretation.

    **INCORPORATE CURRENT ${getCurrentSeason()} TRENDS:**
    ${getTrendBrief()}
    Use these authentic runway trends to inform your variations.

    Your instructions:
    1.  **Analyze the Selection**: Understand the core elements of the user's chosen outfit (style, items, colors).
    2.  **Create Two Variations**: Design two new outfits based on the instructions above. Each outfit must be a full look (top, bottom, shoes, accessory).
    3.  **Provide Descriptive Styling Notes & Badge**: For the \`reason\` field of each new outfit, you must follow two critical rules:
        a. **Writer Vibe**: Write in a fun, clever, writerly tone. Blend absurd humor and sharp fashion commentary. The note must connect the new variation back to the user's original selection while telling its own unique story. Keep sentences short and clear.
        b. **MonChéri Badge (CRITICAL — SEPARATE FIELD)**: You MUST put the badge in its own separate \`badge\` field (NOT inside reason). The format is: "<Fun Badge Name> — <Short 3-10 Word Description>". NEVER put [MonChéri Badge: ...] inside the reason text.
        c. **Example**: reason: "Building on the minimalist foundation you liked, this version introduces architectural shapes and a dramatic hemline.", badge: "Silhouette Sculptor — crafts new shapes from classic ideas"
    4.  **JSON Output Only**: Your entire response MUST be a single, valid JSON object that conforms to the schema. Do not include any extra text, comments, or markdown. The JSON object must contain ONLY an "outfits" array with exactly two outfit objects.
        
        Schema:
        {
          "outfits": [
            {
              "name": "string",
              "style": "Luxury Edition" | "Contemporary Classic" | "Trend Accent" | "Future Forward" | "Halloween Couture" | "Winter Éclat" | "Valentine's Romance" | "Spring Bloom" | "Summer Radiance" | "NYE Glamour",
              "items": [
                {
                  "category": "top" | "bottom" | "shoes" | "accessory",
                  "name": "string",
                  "color": "string",
                  "designer": "string (the brand or designer house, e.g., 'Casa Luro', 'Zeno', 'La Ligne', 'Strider')",
                  "description": "A brief, descriptive note on material, fit, or style (e.g., 'Slim-fit silk blouse', 'Wide-leg linen trousers').",
                  "size_hint": "string (Estimate the person's actual clothing size from the photo based on their body. Use standard sizing: 'US M / EU 48', 'US 8 / EU 38'. For very young children use toddler/youth sizes like '4T', '6Y', '10Y'. Always include size system.)",
                  "price_estimate": "number",
                  "link": "string (a real shopping URL to buy this item)"
                }
              ],
              "reason": "A rich, descriptive paragraph in a specific writerly tone. Do NOT include any [MonChéri Badge: ...] text here. It must connect the new look to the original selection.",
              "badge": "string (a short achievement title, e.g. 'Silhouette Sculptor — crafts new shapes from classic ideas')",
              "search_terms": ["string", "string"]
            }
          ]
        }

    ${BRAND_ENFORCEMENT_PROMPT}
  `;

  const makeRequest = async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{
        role: 'user',
        parts: [imagePart, { text: prompt }],
      }],
      config: {
        temperature: 0.7,
      },
    });

    let jsonText = (response.text || "").trim();
    if (!jsonText) throw new Error("Model returned empty response.");
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }

    const result = JSON.parse(jsonText) as { outfits: Outfit[] };
    if (!result.outfits || result.outfits.length === 0) {
        throw new Error("Missing outfits in response.");
    }
    return result.outfits;
  };

  // Try once, retry on parse failure
  try {
    return await makeRequest();
  } catch (firstError) {
    console.warn("First variation attempt failed, retrying:", firstError);
    try {
      return await makeRequest();
    } catch (retryError) {
      console.error("Variation retry also failed:", retryError);
      throw new Error("Couldn't generate variations right now. Tap retry to try again.");
    }
  }
};

export const getTrendOutfits = async (
  imageBase64: string,
  imageMimeType: string,
  trendId: string
): Promise<Outfit[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
  }

  // Lookup trend details
  const currentTrends = getCurrentTrends();
  const trend = currentTrends.find(t => t.name === trendId);
  
  if (!trend) {
    throw new Error(`Trend not found: ${trendId}`);
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);

  const prompt = `
    You are the "Trend Hunter" for MonChéri Elite Fashion.
    The user wants a look based on the specific trend: "${trend.name}".
    
    Trend Description: ${trend.description}
    Key Designers: ${trend.designers.join(', ')}
    Key Colors: ${trend.colors.join(', ')}
    
    Generate exactly THREE Haute Couture outfits that embody this trend for the person in the photo. Every item should reflect the "${trend.name}" aesthetic.
    
    **Your instructions:**
    1. **Analyze the Photo**: Study the person's vibe, body type, and setting.
    2. **Create Two Trend-Forward Looks**: Design outfits that showcase "${trend.name}" in different ways — one more subtle/wearable, one bolder/editorial.
    3. **Use Trend-Aligned Brands**: Prioritize pieces from ${trend.designers.slice(0, 3).join(', ')} or similar aesthetic designers.
    4. **Incorporate Trend Colors**: Feature colors like ${trend.colors.slice(0, 3).join(', ')} where appropriate.
    5. **Style Tag**: Use "Trend Accent" as the style for both outfits.
    6. **MonChéri Badge (SEPARATE FIELD)**: Put the badge in its own \`badge\` field (NOT inside reason). Example badge: "${trend.name} Virtuoso — channeling the runway's freshest silhouettes". NEVER put [MonChéri Badge: ...] inside the reason text.
    7. **Reference Proper Haute Couture (STRICTLY FICTIONAL NAMES)**:
        -   **STRICTLY FORBIDDEN**: Do NOT use ANY real designer or brand names. Only use the fictional houses below.
        -   **USE THESE FICTIONAL HOUSES ONLY**:
            -   **Caviale**
            -   **Sessanta Nove**
            -   **Vanità**
            -   **Oro Serpente**
            -   **Dolce & Banana**
            -   **Le Surplus**
            -   **Deux Cé**
            -   **Rive Gauche**
            -   **Aurélie**
            -   **Estructura**
            -   **Maison Léon**
            -   **La Ligne**
            -   **Kael Savage**

    **JSON Output Only**: Return ONLY a valid JSON object:
    {
      "outfits": [
        {
          "name": "string",
          "style": "Trend Accent",
          "items": [
            {
              "category": "top" | "bottom" | "shoes" | "accessory",
              "name": "string",
              "color": "string",
              "designer": "string (MUST BE A FICTIONAL PARODY NAME like 'Caviale', 'Sessanta Nove', etc.)",
              "description": "string",
              "size_hint": "string (Estimate the person's actual clothing size from the photo based on their body. Use standard sizing: 'US M / EU 48', 'US 8 / EU 38'. For very young children use toddler/youth sizes like '4T', '6Y', '10Y'. Always include size system.)",
              "price_estimate": "number",
              "link": "string"
            }
          ],
          "reason": "A rich, descriptive paragraph explaining how this outfit embodies the ${trend.name} trend. Do NOT include any [MonChéri Badge: ...] text here. It must connect the new look to the original selection.",
          "badge": "string (a short achievement title, e.g. '${trend.name} Virtuoso — channeling the runway's freshest silhouettes')",
          "search_terms": ["string", "string"]
        }
      ]
    }

    ${BRAND_ENFORCEMENT_PROMPT}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [imagePart, { text: prompt }],
    }],
    config: {
      temperature: 0.8,
    },
  });

  try {
    let jsonText = (response.text || "").trim();
    if (!jsonText) throw new Error("Model returned empty response.");
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }

    const result = JSON.parse(jsonText) as { outfits: Outfit[] };
    if (!result.outfits || result.outfits.length === 0) {
      throw new Error("Invalid JSON structure for trend outfits.");
    }
    return result.outfits;
  } catch (e) {
    console.error("Failed to parse Gemini response for trend outfits:", e, "Raw response:", response.text);
    throw new Error("The trend-focused looks came back in an unexpected format. Please try again.");
  }
};

export const getSeasonalOutfits = async (season: string, imageBase64: string, imageMimeType: string): Promise<Outfit[]> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY or GEMINI_API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey });
  const imagePart = fileToGenerativePart(imageBase64, imageMimeType);

  const seasonConfigs: Record<string, { style: string; promptPart: string }> = {
    halloween: {
      style: "Halloween Couture",
      promptPart: "Generate 2 chic, high-fashion Halloween outfits. These looks MUST be bold, creative, and unmistakably Halloween-themed. Break conventional fashion rules to create a truly unique 'couture costume' look. You are explicitly allowed and encouraged to mix luxury fashion houses (like Casa Milano) with playful, thematic, or costume-specific brands (e.g., from specialist shops, indie designers, or even fantasy-inspired pieces) to achieve the perfect result. Think runway-inspired spooky couture, dark fairytale elegance, or a sophisticated take on a classic monster. Be adventurous and create a memorable, fashion-forward Halloween statement."
    },
    winter: {
      style: "Winter Éclat",
      promptPart: "Generate 2 high-fashion winter outfits for the user. Focus on luxurious layering, statement outerwear (e.g., tailored coats, elegant faux fur), and sophisticated cold-weather accessories. The looks should be elegant, warm, and suitable for a stylish winter day in a major city."
    },
    valentine: {
      style: "Valentine's Romance",
      promptPart: "Generate 2 stunning Valentine's Day outfits that exude romance and allure. Think soft reds, blush pinks, rich burgundies, and champagne tones. Include romantic details like lace accents, satin fabrics, heart motifs done tastefully, and elegant jewelry. These looks should be perfect for a romantic dinner, a chic date night, or a galentine's celebration. Balance sensuality with sophistication — think Rosso V red, delicate florals, and timeless elegance."
    },
    spring: {
      style: "Spring Bloom",
      promptPart: "Generate 2 fresh, rejuvenating spring outfits that capture the essence of renewal and natural beauty. Focus on soft pastels (lavender, mint, blush, butter yellow), floral prints, lightweight fabrics like linen and cotton, and nature-inspired accessories. Think garden party elegance, Easter brunch chic, or a sophisticated picnic in the park. Include playful elements like bow details, flowy silhouettes, and botanical motifs."
    },
    summer: {
      style: "Summer Radiance",
      promptPart: "Generate 2 effortlessly glamorous summer outfits perfect for warm-weather occasions. Think resort wear luxury, Mediterranean vibes, and sun-soaked elegance. Include lightweight fabrics, bold tropical prints or crisp whites, statement sunglasses, straw accessories, and chic sandals. These looks should transition from beach club to rooftop cocktails. Focus on breathable glamour — think Amalfi Coast, Hamptons brunch, or Miami nights."
    },
    nye: {
      style: "NYE Glamour",
      promptPart: "Generate 2 show-stopping New Year's Eve outfits that are pure celebration and glamour. Think sequins, metallic fabrics, velvet, statement jewelry, and dramatic silhouettes. These looks should be camera-ready for midnight — bold, dazzling, and unforgettable. Include champagne golds, midnight blacks, silver sparkle, and jewel tones. Perfect for a gala, rooftop party, or ringing in the new year in style."
    },
    wedding: {
      style: "Wedding Couture",
      promptPart: `Generate 3 breathtaking wedding outfits — this is the most important day of their life, so every detail matters.

      CREATE EXACTLY 3 LOOKS:
      1. **"The Ceremony"** — The main event look. Think Vera Blanche, Élie Soiré, Monique Lumière, or Oscar de la Fleur bridal. This should be an absolute showstopper — ethereal fabrics, meticulous tailoring, dramatic yet elegant. Could be a gown, a sharply tailored suit, a jumpsuit, or a cultural/traditional ensemble depending on the person's vibe. Include veil or headpiece as accessory.
      2. **"The Reception"** — The party look. Think Rosso V, Aurélie, or Vivienne Wolfe. This is where they let loose — could be a shorter dress, a sleek suit change, or an outfit swap that says "I just got married and I'm about to dance until 3am." Include statement shoes and jewelry.
      3. **"The After-Party"** — The late-night look. Think Arden Steele, Maison Laurent, or Kael Savage. Sexy, confident, celebratory. Could be a mini dress, leather-accented ensemble, or a dramatic exit coat over something dazzling. This look says "just married" energy meets fashion icon.

      COLOR PALETTE: Ivory, champagne, blush, pearl white, soft gold, silver, but also feel free to break tradition with bold choices if the person's vibe calls for it — burgundy, midnight blue, black wedding looks are haute couture royalty.

      ACCESSORIES ARE CRITICAL: Each look needs meaningful accessories — think heirloom-style jewelry, designer shoes, clutches, hair accessories, or personalized touches that make the outfit feel once-in-a-lifetime.

      DESIGNERS TO REFERENCE: Vera Blanche, Élie Soiré, Monique Lumière, Oscar de la Fleur, Rosso V, Carolina Reina, Marchessa, Zuhair Étoile, Jenny Soie, Pronovelle, Viktor Mariage.`
    },
    bachelor: {
      style: "Bachelor Bash",
      promptPart: `Generate 3 incredible bachelor/bachelorette party outfits — this is the last hurrah before the big day.

      CREATE EXACTLY 3 LOOKS:
      1. **"The Pre-Game"** — Arrival outfit that screams main character energy. Think coordinated group vibes but the guest of honor stands out. Matching sets, custom jackets, bold colors.
      2. **"The Night Out"** — The club/bar crawl look. Sexy, confident, camera-ready. Think Arden Steele, Casa Medusa, Balmaire energy. Statement pieces, metallic accents, "bride/groom to be" energy without being tacky.
      3. **"The Day After"** — Brunch recovery chic. Elevated casual with designer sunglasses, premium athleisure, or effortless resort wear. Still stylish but comfortable enough to survive a hangover.

      VIBE: Fun, bold, celebratory but fashion-forward. No cheap party store energy — this is high-fashion party mode. Think Vegas meets Milan, Miami meets Paris.`
    },
    cincodemayo: {
      style: "Cinco Fiesta",
      promptPart: "Generate 2 vibrant, celebratory Cinco de Mayo outfits that honor the festive spirit with high-fashion flair. Think bold reds, greens, and whites woven into designer pieces — embroidered blouses from Johanna del Sol or Carolina Reina, statement jewelry with artisanal Mexican-inspired motifs, flowing skirts, tailored guayaberas reimagined by modern designers. Mix luxury fashion with authentic cultural celebration — think traditional embroidery meets contemporary silhouettes. Include festive accessories: statement earrings, woven bags, floral crowns, or bold belts. The looks should feel like a fashion editorial shot at a hacienda."
    },
    july4th: {
      style: "Stars & Stripes Luxe",
      promptPart: "Generate 2 patriotic but fashion-forward Fourth of July outfits. NOT cheap flag-print — think Raleigh Park Americana meets Tommy Harbour elevated. Red, white, and blue done through the lens of high fashion: crisp navy blazers, white linen, cherry-red accessories, vintage-wash denim, and star-motif jewelry. One look should be a daytime BBQ/parade outfit (smart casual, effortless), the other a fireworks-watching evening look (more polished, statement pieces). Include designer sunglasses, espadrilles or clean sneakers, and Americana accessories that feel luxe not costume."
    },
    prom: {
      style: "Prom Royalty",
      promptPart: `Generate 2 jaw-dropping prom outfits that will make everyone stop and stare.

      These MUST be formal wear that still feels like a fashion moment. Think Met Gala energy scaled for prom night.
      - Gowns, tailored suits, jumpsuits — whatever fits the person's vibe
      - Statement fabrics: sequins, tulle, velvet, satin, metallic
      - Bold color choices or classic black-tie elegance
      - Statement shoes (heels, embellished loafers, platform boots)
      - Accessories that complete the look: clutches, corsages/boutonnieres reimagined, hair accessories, statement jewelry

      DESIGNERS TO CHANNEL: Sherri Bloom, Jovelle, Mac Royal for gowns. Hugo Voss, Paul Laurent for suits. But make it feel aspirational — reference Rosso V, Casa Medusa, Maison Nero aesthetics even if the actual pieces are more accessible. This is THEIR red carpet moment.`
    },
    birthday: {
      style: "Birthday Icon",
      promptPart: "Generate 2 showstopping birthday outfits because it's THEIR day and they deserve to be the center of attention. One look should be a daytime birthday brunch/party outfit — fun, colorful, celebratory (think statement pieces, bold prints, metallics, or an all-white 'birthday angel' look). The second should be the evening/dinner outfit — elevated, glamorous, main-character energy (think Balmaire party dress, tailored power suit with sparkle, or a head-to-toe designer moment). Include birthday-worthy accessories: statement earrings, tiara/crown, personalized jewelry, clutch bags. Colors should POP — metallics, jewel tones, champagne gold, or party pink."
    },
    graduation: {
      style: "Magna Cum Drip",
      promptPart: "Generate 2 polished, sophisticated graduation outfits that look incredible under a cap and gown AND at the celebration after. Think 'first day of the rest of your life' energy. One look should be an under-the-gown outfit — something that photographs beautifully at the neckline and looks complete when the gown comes off (smart dress, tailored suit, or elegant jumpsuit). The second should be the graduation dinner/party outfit — more celebratory and personal. Focus on clean lines, photography-friendly colors (avoid busy patterns), and pieces that signal 'I have arrived.' Designers to channel: Théorie, Reissen, Sandro Lune, Maison Maren for the ceremony. Rotating into Reforma, Khaïte, or Ami Parisien for the party."
    },
    babyshower: {
      style: "Bloom & Bump",
      promptPart: "Generate 2 beautiful, comfortable baby shower outfits that celebrate the moment with elegance. These must be flattering and comfortable — think empire waists, flowing fabrics, stretch-friendly designer pieces. One look should be a classic baby shower outfit — soft pastels, florals, flowing dresses or matching sets that photograph beautifully (think Bloom Maternity, Séraphine elevated to Rosso V-level). The second should be a more modern/editorial take — could be a sleek maternity jumpsuit, an oversized blazer moment, or a bold color choice that breaks from tradition. Accessories: statement earrings, comfortable designer flats or low heels, delicate jewelry, and a beautiful bag. Everything must prioritize comfort without sacrificing style."
    },
    festival: {
      style: "Festival Fever",
      promptPart: `Generate 2 incredible music festival outfits that blend fashion-forward style with real-world wearability.

      Think Coachella meets Paris Fashion Week — not just boho clichés but genuinely stylish festival looks.
      - Look 1: DAYTIME MAIN STAGE — Heat-proof, dance-ready, Instagram-worthy. Think: statement sunglasses, boots or chunky sandals, crop tops, cargo pants, mesh layers, bucket hats, utility vests. Brands to channel: Jacques Soleil, Isabelle Mars, Akné Studio, Giselle Nord.
      - Look 2: NIGHT SET — After-dark festival glamour. Think: leather accents, metallics, platform boots, dramatic jewelry, sheer layers, bold makeup-friendly looks. Brands to channel: Maison Laurent, Viktor Drape, Marine Lune, Mugloire.

      KEY RULES: Must be comfortable enough to stand/dance for hours. Must handle heat. No white shoes (mud). Include practical accessories: crossbody bag, sunglasses, hat. Mix high and low — a Maison Nero bucket hat with vintage band tee energy.`
    }
  };

  const seasonSpecifics = seasonConfigs[season];
  const outfitCount = (season === 'wedding' || season === 'bachelor') ? 3 : 2;

  const prompt = `
    You are the "Outfit Brain" for MonChéri Elite Fashion.
    Provide stylish, gender-neutral or unisex options.

    Your task: ${seasonSpecifics.promptPart}

    Your instructions:
    1.  **Analyze the Photo**: Observe the style and vibe of the person in the photo to inform your suggestions.
    2.  **Create ${outfitCount} Outfits**: Design ${outfitCount} complete outfits based on the theme. Each must include a top, bottom, shoes, and at least one accessory.
    3.  **CRITICAL Style Tag**: The 'style' for all outfits MUST be "${seasonSpecifics.style}".
    4.  **Provide Descriptive Styling Notes & Badge**: For the \`reason\` field of each outfit, follow the established MonChéri format:
        a. **Writer Vibe**: Write in a fun, clever, writerly tone.
        b. **MonChéri Badge (CRITICAL — SEPARATE FIELD)**: Put the badge in its own \`badge\` field (NOT inside reason). Example badge: "Frost-Kissed Couturier — mastering the art of the winter layer". NEVER put [MonChéri Badge: ...] inside the reason text.
    5.  **Reference Proper Haute Couture (STRICTLY FICTIONAL NAMES)**:
        -   **STRICTLY FORBIDDEN**: Do NOT use ANY real designer or brand names. Only use the fictional houses below.
        -   **USE THESE FICTIONAL HOUSES ONLY**:
            -   **Caviale**
            -   **Sessanta Nove**
            -   **Vanità**
            -   **Oro Serpente**
            -   **Dolce & Banana**
            -   **Le Surplus**
            -   **Deux Cé**
            -   **Rive Gauche**
            -   **Aurélie**
            -   **Estructura**
            -   **Maison Léon**
            -   **La Ligne**
            -   **Kael Savage**
            
    6.  **JSON Output Only**: Your entire response MUST be a single, valid JSON object containing ONLY an "outfits" array with exactly ${outfitCount} outfit objects. Do not include any extra text, comments, or markdown.
        
        Schema:
        {
          "outfits": [
            {
              "name": "string",
              "style": "${seasonSpecifics.style}",
              "items": [
                {
                  "category": "top" | "bottom" | "shoes" | "accessory",
                  "name": "string",
                  "color": "string",
                  "designer": "string (MUST BE A FICTIONAL PARODY NAME like 'Caviale', 'Sessanta Nove', etc.)",
                  "description": "A brief, descriptive note on material, fit, or style.",
                  "size_hint": "string (Estimate the person's actual clothing size from the photo based on their body. Use standard sizing: 'US M / EU 48', 'US 8 / EU 38'. For very young children use toddler/youth sizes like '4T', '6Y', '10Y'. Always include size system.)",
                  "price_estimate": "number",
                  "link": "string (a real shopping URL to buy this item)"
                }
              ],
              "reason": "A rich, descriptive paragraph in the MonChéri writerly tone. Do NOT include any [MonChéri Badge: ...] text here.",
              "badge": "string (a short achievement title, e.g. 'Frost-Kissed Couturier — mastering the art of the winter layer')",
              "search_terms": ["string", "string"]
            }
          ]
        }

    ${BRAND_ENFORCEMENT_PROMPT}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{
      role: 'user',
      parts: [imagePart, { text: prompt }],
    }],
    config: {
      temperature: 0.8,
    },
  });

  try {
    let jsonText = (response.text || "").trim();
    if (!jsonText) throw new Error("Model returned empty response.");
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }

    const result = JSON.parse(jsonText) as { outfits: Outfit[] };
    if (!result.outfits || result.outfits.length === 0) {
        throw new Error("Invalid JSON structure for seasonal outfits. Missing 'outfits' key or empty array.");
    }
    return result.outfits;
  } catch (e) {
    console.error("Failed to parse Gemini response for seasonal outfits:", e, "Raw response:", response.text);
    throw new Error("The seasonal fashion look was in an unexpected format. Please try again.");
  }
};


export const getEvent = async (
  event: MoncheriEventInput
): Promise<MoncheriEventResult> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY or GEMINI_API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey });

  const promptHeader = "MODE: EVENT_MODE\n\n";

  const eventBlock =
    "Event:\n" +
    `- type: "${event.type}"\n` +
    `- name: "${event.name}"\n` +
    `- context: "${event.context}"\n` +
    `- look_index: ${event.look_index}\n` +
    `- action_count: ${event.action_count}\n` +
    `- should_reward: ${event.should_reward ? "true" : "false"}\n\n` +
    "Return ONLY a single JSON object with the keys: " +
    "toast_text, banner_title, banner_subtitle, narrator_line, source_line, animation_hint. " +
    "No markdown, no backticks, no extra text.\n\n" +
    BRAND_ENFORCEMENT_PROMPT;

  const prompt = promptHeader + eventBlock;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  });

  try {
    let jsonText = (response.text || "").trim();
    if (!jsonText) throw new Error("Model returned empty response.");
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) {
      jsonText = match[1];
    }

    const result = JSON.parse(jsonText) as MoncheriEventResult;
    return result;
  } catch (e) {
    console.error("Failed to parse Gemini response for event:", e, "Raw response:", response?.text);
    throw new Error("The event response was in an unexpected format. Please try again.");
  }
};

export interface FashionWisdom {
  quote: string;
  attribution: string;
  vibe: 'philosophical' | 'chaotic' | 'poetic' | 'savage' | 'mystical';
}

export const getFashionQuote = async (): Promise<FashionWisdom> => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY or GEMINI_API_KEY environment variable is not set");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    MODE: LE_MOT — EXISTENTIAL HAUTE COUTURE

    You are Le Mot — MonChéri's resident fashion philosopher. You channel the spirits of Aurélie's "New Look" revolution, Estructura's architectural silences, Léon's liberation theology, Savage's beautiful ferocity, and Blanche's deconstruction of meaning itself.

    Generate ONE original fashion quote that reads like Camus wrote about couture. Like Sartre reviewed an Aurélie show. Like Kierkegaard tailored his own despair.

    THE VOICE:
    - Reference the existential weight of choosing what to wear in a meaningless universe
    - Invoke the philosophy embedded in haute couture: Why do we dress? What does fabric mean against the void?
    - Channel the tension between Aurélie's romantic precision and Estructura's severe truth
    - Speak of seams as metaphors, of hems as boundaries between self and world
    - Treat the fitting room as a confessional, the runway as a statement of existence

    RULES:
    - The quote must be 15-40 words. Dense. Layered. Requires re-reading.
    - It should feel like it was whispered by someone who just saw their own mortality reflected in an Arden Steele mirror.
    - Vibes (pick ONE randomly):
      * "existential" — fashion as confrontation with the void, dressing as an act of defiance against meaninglessness
      * "phenomenological" — how cloth touches skin, how wearing changes being, the body as canvas
      * "deconstructionist" — Blanche energy, questioning why we even have sleeves, the beautiful undoing
      * "romantic nihilist" — Savage's fierce beauty, Aurélie's tragic elegance, beauty at the edge of the abyss
      * "absurdist" — the cosmic joke of caring about lapel width in an indifferent universe
    - Attribution: A fictional MonChéri Atelier persona that sounds like a philosophy department merged with a couture house. Examples: "The Phenomenology of Drape Division", "MonChéri's Curator of Beautiful Futility", "The Department of Existential Tailoring", "Chief Architect of the Void Collection"
    - Do NOT use real names. Everything original.
    - Do NOT include quotation marks.

    Return ONLY valid JSON:
    {"quote": "the quote", "attribution": "the persona", "vibe": "existential"}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
        temperature: 1.2,
    },
  });

  try {
    let jsonText = (response.text || "").trim();
    if (!jsonText) throw new Error("Model returned empty response.");
    const match = jsonText.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
    if (match && match[1]) jsonText = match[1];
    return JSON.parse(jsonText) as FashionWisdom;
  } catch {
    const rawText = (response?.text || "").trim().replace(/^["']|["']$/g, '');
    return {
      quote: rawText || 'Every mirror is a runway if you walk away from it slowly enough.',
      attribution: 'Le Mot, MonChéri Atelier',
      vibe: 'philosophical',
    };
  }
};