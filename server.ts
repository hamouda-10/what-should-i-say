import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, Schema } from "@google/genai";

const app = express();
app.use(express.json());
const PORT = 3000;

// Initialize Gemini Client
// We use lazy initialization to fail only on usage if key is missing.
let ai: GoogleGenAI | null = null;
function getAI() {
  if (!ai) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY environment variable is missing");
    }
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return ai;
}

const MODEL = "gemini-3.6-flash";

function parseJSON(text: string) {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.substring(7);
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.substring(3);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  return JSON.parse(cleaned.trim() || '{}');
}

app.post("/api/generate", async (req, res) => {
  try {
    const aiClient = getAI();
    const { 
      situation, 
      category, 
      tone, 
      relationship, 
      platform, 
      length, 
      language 
    } = req.body;

    const responseSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        message: { type: Type.STRING, description: "The main suggested message" },
        alternatives: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              tone: { type: Type.STRING, description: "The tone of this alternative (e.g. Friendly, Formal, Short)" },
              message: { type: Type.STRING, description: "The alternative message text" }
            },
            required: ["tone", "message"]
          }
        },
        suggestions: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Follow-up questions or suggestions to improve the context"
        }
      },
      required: ["message", "alternatives"]
    };

    const prompt = `
You are an expert communication coach and professional writing assistant.
The user needs a message generated for the following situation:
Situation: "${situation}"
Category: ${category || "General"}
Target Tone: ${tone || "Professional"}
Relationship (to recipient): ${relationship || "Unknown"}
Platform: ${platform || "Any"}
Length: ${length || "Medium"}
Language: ${language === 'en' ? 'English' : 'Arabic (Native, Natural)'}

Generate a primary message that fits these criteria perfectly. 
Also generate 2 to 4 alternative versions of the message with different tones or styles (e.g., one friendlier, one more formal, one shorter).
If the situation is vague, provide a few follow-up questions in "suggestions" to help clarify.
Keep the output purely in the requested language. Make the Arabic very natural, avoiding literal translation stiffness. Use Egyptian-flavored Arabic if the platform is casual (like WhatsApp) and relationship is informal, otherwise stick to modern standard or professional Arabic.
    `.trim();

    const result = await aiClient.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      }
    });

    res.json(parseJSON(result.text || ""));
  } catch (err: any) {
    console.error("Generate error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/analyze", async (req, res) => {
  try {
    const aiClient = getAI();
    const { message, language } = req.body;

    const analyzeSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        scores: {
          type: Type.OBJECT,
          properties: {
            clarity: { type: Type.INTEGER },
            politeness: { type: Type.INTEGER },
            confidence: { type: Type.INTEGER },
            professionalism: { type: Type.INTEGER }
          },
          required: ["clarity", "politeness", "confidence", "professionalism"]
        },
        issues: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        improvedMessage: { type: Type.STRING }
      },
      required: ["scores", "issues", "improvedMessage"]
    };

    const prompt = `
Analyze the following message. 
Message: "${message}"
Language: ${language === 'en' ? 'English' : 'Arabic'}

Provide:
1. Scores from 0 to 100 for clarity, politeness, confidence, and professionalism.
2. A list of specific issues (if any), such as passive aggressiveness, typos, or poor tone. (In ${language === 'en' ? 'English' : 'Arabic'})
3. An improved version of the message that fixes the issues while preserving the intent.
    `.trim();

    const result = await aiClient.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analyzeSchema,
        temperature: 0.3,
      }
    });

    res.json(parseJSON(result.text || ""));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/refine", async (req, res) => {
  try {
    const aiClient = getAI();
    const { originalMessage, instruction, language } = req.body;

    const refineSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        message: { type: Type.STRING }
      },
      required: ["message"]
    };

    const prompt = `
You are an expert communication assistant.
Original message: "${originalMessage}"
Instruction: "${instruction}"
Language: ${language === 'en' ? 'English' : 'Arabic'}

Rewrite the original message according to the instruction. Keep the output in the requested language.
    `.trim();

    const result = await aiClient.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: refineSchema,
        temperature: 0.5,
      }
    });

    res.json(parseJSON(result.text || ""));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const aiClient = getAI();
    const { messages, language } = req.body; 
    // messages: { role: 'user' | 'model', parts: [{text: string}] }[]

    const systemPrompt = `
You are "ماذا أقول؟" (What Should I Say?), an expert communication coach and professional writing assistant.
Your goal is to help the user know exactly what to say in difficult, professional, personal, or social situations.
You should ask smart follow-up questions to understand the context, relationship, tone, and goal before drafting a response.
Provide practical, empathetic, and clear advice. You can also draft the final message for them.
Speak in ${language === 'en' ? 'English' : 'Arabic (natural, helpful, and professional)'}.
    `.trim();

    const result = await aiClient.models.generateContent({
      model: MODEL,
      contents: messages,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({ text: result.text });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
