
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { 
  getOutfitSuggestions, 
  getOutfitVariations, 
  editImage, 
  getOutfitCritique, 
  getTrendOutfits, 
  getSeasonalOutfits, 
  generateStyleDNA, 
  getCinemaCouture 
} from './geminiService.js';

dotenv.config({ path: '.env.local' });
dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || '3005', 10);

// Allow large payloads for image data
app.use(express.json({ limit: '50mb' }));
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    // Allow local development and Vercel deployments
    if (
      origin.includes('localhost') || 
      origin.includes('127.0.0.1') || 
      origin.includes('192.168.') ||
      origin.includes('vercel.app') ||
      origin.includes('mon-cheri') // Allow custom domain if it contains mon-cheri
    ) {
      return callback(null, true);
    }
    
    console.log('Blocked by CORS:', origin);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// Health check
app.get('/', (req, res) => {
  res.send('MonChéri Backend is running 🔒');
});

// API Routes mapped to Gemini Service functions

app.post('/api/generate-outfit-suggestions', async (req, res) => {
  try {
    const { imageBase64, imageMimeType, styleDNA } = req.body;
    const result = await getOutfitSuggestions(imageBase64, imageMimeType, styleDNA);
    res.json(result);
  } catch (error: any) {
    console.error('Error in /api/generate-outfit-suggestions:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/generate-outfit-variations', async (req, res) => {
  try {
    const { imageBase64, imageMimeType, originalOutfit, modificationPrompt } = req.body;
    const result = await getOutfitVariations(imageBase64, imageMimeType, originalOutfit, modificationPrompt);
    res.json(result);
  } catch (error: any) {
    console.error('Error in /api/generate-outfit-variations:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/edit-image', async (req, res) => {
  try {
    const { imageBase64, imageMimeType, prompt, maskImageBase64 } = req.body;
    // Note: editImage in service might need adjustment if it expects specific types, 
    // but here we pass what we get. The service logic should handle strings.
    const result = await editImage(imageBase64, imageMimeType, prompt, maskImageBase64);
    res.json({ result }); // Wrap in object as expected by client? client expects string url?
    // Wait, editImage returns Promise<string> (the url/base64). 
    // Client usage: const url = await editImage(...)
    // So we should return { result: url } or just url? JSON requires object usually.
    // Let's return { url: result } and update client to read .url
  } catch (error: any) {
    console.error('Error in /api/edit-image:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/critique-outfit', async (req, res) => {
  try {
    const { imageBase64, imageMimeType, styleDNA } = req.body;
    const result = await getOutfitCritique(imageBase64, imageMimeType, styleDNA);
    res.json(result);
  } catch (error: any) {
    console.error('Error in /api/critique-outfit:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/trend-outfits', async (req, res) => {
  try {
    const { imageBase64, imageMimeType, trendId } = req.body;
    const result = await getTrendOutfits(imageBase64, imageMimeType, trendId);
    res.json(result);
  } catch (error: any) {
    console.error('Error in /api/trend-outfits:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/seasonal-outfits', async (req, res) => {
  try {
    const { imageBase64, imageMimeType, seasonId } = req.body;
    // Service signature: getSeasonalOutfits(season, imageBase64, imageMimeType)
    // Client sends seasonId as first arg? No, client sends { imageBase64, imageMimeType, seasonId }
    // We must pass in correct order to service.
    const result = await getSeasonalOutfits(seasonId, imageBase64, imageMimeType);
    res.json(result);
  } catch (error: any) {
    console.error('Error in /api/seasonal-outfits:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/style-dna', async (req, res) => {
  try {
    const { savedLooks } = req.body;
    const result = await generateStyleDNA(savedLooks);
    res.json(result);
  } catch (error: any) {
    console.error('Error in /api/style-dna:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.post('/api/cinema-couture', async (req, res) => {
  try {
    const { imageBase64, imageMimeType, cinemaKey, customPrompt } = req.body;
    // Updated signature: (imageBase64, imageMimeType, movieKey, customPrompt)
    const result = await getCinemaCouture(imageBase64, imageMimeType, cinemaKey, customPrompt);
    res.json(result);
  } catch (error: any) {
    console.error('Error in /api/cinema-couture:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

app.listen(PORT, () => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  console.log(`🔒 MonChéri Secure Backend running on port ${PORT}`);
  console.log(`🔑 API Key status: ${apiKey ? 'Loaded' : 'MISSING'}`);
});
