import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import 'dotenv/config';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.use(express.json({ limit: '10mb' }));

// Helper function to extract UPI IDs and Phone numbers
function extractEntities(text: string) {
  const upiRegex = /[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}/gi;
  const phoneRegex = /(?:\+?91[\s-]?)?[6789]\d{9}\b/g;
  const amountRegex = /(?:₹|rs\.?|inr|rupees)\s*(\d+(?:,\d+)*(?:\.\d+)?)/gi;

  const upi_ids = Array.from(new Set(text.match(upiRegex) || []));
  const phone_numbers = Array.from(new Set(text.match(phoneRegex) || []));
  
  let demanded_amount = '';
  const amtMatch = text.match(amountRegex);
  if (amtMatch && amtMatch.length > 0) {
    demanded_amount = amtMatch[0];
  }

  const authorities_claimed: string[] = [];
  const lower = text.toLowerCase();
  if (lower.includes('cbi')) authorities_claimed.push('CBI (Central Bureau of Investigation)');
  if (lower.includes('police') || lower.includes('cyber crime cell') || lower.includes('cop') || lower.includes('inspector')) authorities_claimed.push('Police / Cyber Crime Cell');
  if (lower.includes('rbi')) authorities_claimed.push('RBI (Reserve Bank of India)');
  if (lower.includes('fedex') || lower.includes('customs') || lower.includes('parcel')) authorities_claimed.push('Customs / FedEx Parcel Narcotics');
  if (lower.includes('court') || lower.includes('judge') || lower.includes('warrant')) authorities_claimed.push('Supreme / High Court');
  if (lower.includes('hospital') || lower.includes('doctor') || lower.includes('accident')) authorities_claimed.push('Hospital / Emergency Medical Officer');

  return { upi_ids, phone_numbers, demanded_amount, authorities_claimed };
}

// Local rule-based analyzer fallback
function analyzeLocally(transcript: string) {
  const text = transcript.toLowerCase();
  const entities = extractEntities(transcript);
  
  let riskScore = 15;
  const redFlags: string[] = [];
  let scamType = 'Safe / Low Suspicion';
  let advice = 'The conversation does not appear to show immediate signs of fraud. However, never share passwords or OTPs.';
  let decoyReply = "Thank you for the information. I will verify this with my family and call back on the official bank telephone.";

  const isDigitalArrest = 
    (text.includes('digital arrest') || text.includes('cbi') || text.includes('police') || text.includes('customs') || text.includes('narcotics') || text.includes('fedex') || text.includes('parcel') || text.includes('aadhaar')) &&
    (text.includes('warrant') || text.includes('arrest') || text.includes('skype') || text.includes('drugs') || text.includes('illegal') || text.includes('mdma') || text.includes('passport') || text.includes('verification account'));

  const isFamilyVoiceClone = 
    (text.includes('dad') || text.includes('mom') || text.includes('accident') || text.includes('hospital') || text.includes('crying') || text.includes('bail') || text.includes('arrested') || text.includes('police station') || text.includes('urgent') || text.includes('injured')) &&
    (text.includes('upi') || text.includes('transfer') || text.includes('rupees') || text.includes('money') || text.includes('pay') || text.includes('lost my phone') || text.includes("don't tell") || text.includes('emergency'));

  const isBankFraud = 
    (text.includes('otp') || text.includes('cvv') || text.includes('pin') || text.includes('kyc') || text.includes('account blocked') || text.includes('lottery') || text.includes('electricity bill'));

  if (isDigitalArrest) {
    riskScore = 95;
    scamType = 'Digital Arrest (Fake Police / CBI Extortion)';
    redFlags.push('Legal Impossibility: "Digital Arrest" does not exist under Indian or international law.');
    redFlags.push('Extreme Coercion: Threatens immediate arrest, police raid, or Skype confinement.');
    redFlags.push('Aadhaar / Parcel Fabrication: Claims your ID was found on illegal FedEx contraband.');
    redFlags.push('Illegal Money Demand: Demands transfer to a supposed "government audit" account.');
    advice = 'HANG UP IMMEDIATELY. Real police, CBI, and courts NEVER arrest anyone over video or phone calls. Do NOT transfer any money.';
    decoyReply = "Sir, my hearing aid battery is dying and my spectacles are in the other room. Can you give me your police station landline and officer badge ID so my son can come visit you there right now?";
  } else if (isFamilyVoiceClone) {
    riskScore = 92;
    scamType = 'Cloned Voice Relative Emergency (Impersonation)';
    redFlags.push('High-Stress Urgency: Crying voice claiming severe accident or police arrest.');
    redFlags.push('Secrecy Trap: Specifically demands you do not contact parents, spouse, or real phone number.');
    redFlags.push('Last-Mile UPI Push: Demands immediate online payment or bail to a stranger’s UPI ID.');
    advice = 'STOP AND BREATHE. AI voice cloning mimics your loved one’s voice. Hang up and dial their real saved contact number directly, or ask for your family safe-word.';
    decoyReply = "Wait, beta, my phone screen is flickering and my banking app is asking for your childhood nickname and our secret family password. What was it again?";
  } else if (isBankFraud) {
    riskScore = 80;
    scamType = 'Bank KYC / Financial Impersonation';
    redFlags.push('Demands confidential authentication codes (OTP/PIN/CVV).');
    redFlags.push('Creates artificial panic of account suspension or bill disconnection.');
    advice = 'Do NOT read out any OTP or click payment links. Legitimate bank employees never ask for OTP or remote screen-sharing apps.';
    decoyReply = "I am visiting the local bank branch right now with my passbook. I will ask the manager to handle this in person.";
  } else if (text.length > 20) {
    // General check for urgency and money
    if (text.includes('urgent') || text.includes('immediate') || text.includes('transfer') || text.includes('police')) {
      riskScore = 68;
      scamType = 'Suspicious Urgent Solicitation';
      redFlags.push('High urgency detected in caller phrasing.');
      redFlags.push('Unverified pressure to take quick action.');
      advice = 'Exercise caution. Ask verifying questions and never send money under pressure.';
      decoyReply = "Please hold on, my daughter is an advocate and is listening on the extension line.";
    }
  }

  return {
    risk_score: riskScore,
    scam_type: scamType,
    red_flags: redFlags.length > 0 ? redFlags : ['No overt high-risk scam patterns detected.'],
    plain_english_advice: advice,
    decoy_reply: decoyReply,
    extracted_entities: entities,
    source: 'local_heuristic'
  };
}

// API endpoint for scam call analysis
app.post('/api/analyze', async (req, res) => {
  try {
    const { transcript } = req.body;
    if (!transcript || typeof transcript !== 'string' || transcript.trim().length === 0) {
      return res.status(400).json({ error: 'Transcript is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      console.log('No GEMINI_API_KEY found, using local fallback brain');
      const fallback = analyzeLocally(transcript);
      return res.json(fallback);
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const prompt = `You are TrustGuard, an expert anti-fraud guardian protecting elderly parents and students from Stage 2 ("The Hook") scams, especially Digital Arrest (fake police/CBI/Customs video call extortion), AI Voice Clones (crying relative in accident/jail), and high-pressure financial coercion.
Analyze the following call transcript or message in 100% English:

"""
${transcript}
"""

Evaluate the risk score (0 to 100), identify the specific scam type, list the psychological manipulation red flags, provide 1-2 sentences of ultra-clear calm plain-English advice for a scared elderly person, and provide a polite, confused elderly decoy stalling reply that wastes the scammer's time without provoking them. Also extract any UPI IDs, phone numbers, or claimed authorities.`;

      let response;
      let usedModel = 'gemini-3.5-flash-lite';
      try {
        response = await ai.models.generateContent({
          model: 'gemini-3.5-flash-lite',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                risk_score: {
                  type: Type.INTEGER,
                  description: 'Risk score from 0 (completely safe) to 100 (lethal/urgent scam)',
                },
                scam_type: {
                  type: Type.STRING,
                  description: 'Precise scam category, e.g. Digital Arrest (Fake Police/CBI), Cloned Voice Relative Emergency, KYC Bank Fraud, or Legitimate Call',
                },
                red_flags: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'List of specific psychological or operational red flags detected',
                },
                plain_english_advice: {
                  type: Type.STRING,
                  description: 'Calm, high-contrast, panic-proof advice suitable for an elderly person under extreme stress',
                },
                decoy_reply: {
                  type: Type.STRING,
                  description: 'A polite, confused elderly decoy sentence to stall the scammer while breaking the urgency hook',
                },
              },
              required: ['risk_score', 'scam_type', 'red_flags', 'plain_english_advice', 'decoy_reply'],
            },
          },
        });
      } catch (err1) {
        console.warn('gemini-3.5-flash-lite attempt failed, trying gemini-4-hydrogen:', err1);
        usedModel = 'gemini-4-hydrogen';
        response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                risk_score: { type: Type.INTEGER },
                scam_type: { type: Type.STRING },
                red_flags: { type: Type.ARRAY, items: { type: Type.STRING } },
                plain_english_advice: { type: Type.STRING },
                decoy_reply: { type: Type.STRING },
              },
              required: ['risk_score', 'scam_type', 'red_flags', 'plain_english_advice', 'decoy_reply'],
            },
          },
        });
      }

      const text = response.text;
      if (text) {
        const parsed = JSON.parse(text);
        const entities = extractEntities(transcript);
        return res.json({
          ...parsed,
          extracted_entities: entities,
          source: usedModel,
        });
      }

      // If text empty, fall back
      return res.json(analyzeLocally(transcript));
    } catch (aiError) {
      console.warn('Gemini API call failed, safely falling back to local brain:', aiError);
      return res.json(analyzeLocally(transcript));
    }
  } catch (error) {
    console.error('Server error in /api/analyze:', error);
    return res.status(500).json({ error: 'Internal server error analyzing text' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'TrustGuard',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY),
  });
});

async function startServer() {
  if (!isProduction) {
    // In dev mode, mount Vite middleware
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve dist folder
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TrustGuard server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
