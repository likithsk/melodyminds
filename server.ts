import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;
  const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;

  // API routes
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "MelodyMind API is running" });
  });

  // Mock database
  let userProgress = {
    stars: 1250,
    streak: 12,
    accuracy: 92,
    history: [
      { name: 'Mon', progress: 40, accuracy: 65 },
      { name: 'Tue', progress: 45, accuracy: 68 },
      { name: 'Wed', progress: 60, accuracy: 75 },
      { name: 'Thu', progress: 55, accuracy: 72 },
      { name: 'Fri', progress: 75, accuracy: 85 },
      { name: 'Sat', progress: 85, accuracy: 90 },
      { name: 'Sun', progress: 90, accuracy: 95 },
    ]
  };

  app.get("/api/user/progress", (req, res) => {
    res.json(userProgress);
  });

  app.post("/api/user/progress", (req, res) => {
    const { stars } = req.body;
    if (stars) userProgress.stars += stars;
    res.json(userProgress);
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body as { message?: string };
      if (!message || !message.trim()) {
        return res.status(400).json({ error: "Message is required." });
      }

      if (!ai) {
        return res.status(500).json({ error: "AI is not configured. Add GEMINI_API_KEY." });
      }

      const prompt = `
You are MelodyBot, a kind assistant for children practicing speech and rhythm.
Rules:
- Keep replies short (1-2 sentences).
- Use simple words and positive tone.
- Offer playful speech, rhythm, or sound activities.
- Never provide unsafe or scary content.

Child message: "${message.trim()}"
      `.trim();

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const text = response.text?.trim() || "Let's clap a happy rhythm together! 👏";
      return res.json({ reply: text });
    } catch (error) {
      console.error("Chat API error:", error);
      return res.status(500).json({ error: "Failed to get chat response." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
