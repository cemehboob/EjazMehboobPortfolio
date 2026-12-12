import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

async function startServer() {
  const app = express();
  app.use(express.json());

  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', aiConfigured: Boolean(ai) });
  });

  // API endpoint for AI assistant about Ejaz's CV and EduBridge
  app.post('/api/chat', async (req, res) => {
    try {
      const { prompt, history } = req.body ?? {};
      if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
        return res.status(400).json({ error: 'Prompt is required.' });
      }
      if (!ai) {
        return res.status(503).json({
          error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in your hosting environment variables.',
        });
      }

      const systemInstruction = `You are an AI assistant representing Ejaz Mehboob's professional portfolio website. 
Ejaz is a Data Science & Analytics Professional with 27 years of IT experience (20 in telecommunications designing and delivering BSS systems like Billing, CRM, contact centre, Business Intelligence, and ETL across Asia, Middle East, and Africa). 
He is currently based in Manama, Bahrain (+973 3778 4334, cemehboob@gmail.com, LinkedIn: www.linkedin.com/in/ejaz-mehboob-42891291). 
He is open to relocation to Europe and Canada.
He is recently trained as a Generative AI Application Developer (certified by UETIANS Lahore / Endpower Foundation).
His recent flagship project is EduBridge - a multidisciplinary digital learning platform for 5 age cohorts (early childhood to senior cognitive drills), featuring IELTS/TOEFL/PTE prep, AI STEM & essay tutor, multilingual speech synthesis across 12 languages with 4 voice personas, gamification (streaks, XP, competitive leagues), and 4 user modes (Student, Parent, Teacher, E-Learner).

Answer questions professionally, warmly, and concisely, highlighting Ejaz's vast telecom BSS expertise, data science capabilities, project leadership, and his flagship EduBridge application.`;

      const validHistory = Array.isArray(history) ? history : [];
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          ...validHistory,
          { role: 'user', parts: [{ text: prompt }] },
        ],
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text });
    } catch (err: any) {
      console.error('AI chat error:', err);
      res.status(500).json({ error: err.message || 'Failed to generate AI response' });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  const isDevelopment =
    process.env.NODE_ENV === 'development' ||
    (process.env.NODE_ENV !== 'production' && !fs.existsSync(indexHtmlPath));

  if (isDevelopment) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(indexHtmlPath);
    });
  }

  const rawPort = process.env.PORT;
  const numericPort = rawPort ? Number(rawPort) : 3000;

  if (rawPort && Number.isNaN(numericPort)) {
    app.listen(rawPort, () => {
      console.log(`Server listening on socket ${rawPort}`);
    });
  } else {
    const port = numericPort || 3000;
    app.listen(port, '0.0.0.0', () => {
      console.log(`Server running on http://0.0.0.0:${port}`);
    });
  }
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
