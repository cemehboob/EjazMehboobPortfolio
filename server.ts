import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // API endpoint for AI assistant about Ejaz's CV and EduBridge
  app.post('/api/chat', async (req, res) => {
    try {
      const { prompt, history } = req.body;
      if (!ai) {
        return res.status(500).json({ error: 'Gemini API key not configured. Please check AI Studio Secrets.' });
      }

      const systemInstruction = `You are an AI assistant representing Ejaz Mehboob's professional portfolio website. 
Ejaz is a Data Science & Analytics Professional with 27 years of IT experience (20 in telecommunications designing and delivering BSS systems like Billing, CRM, contact centre, Business Intelligence, and ETL across Asia, Middle East, and Africa). 
He is currently based in Manama, Bahrain (+973 3778 4334, cemehboob@gmail.com, LinkedIn: www.linkedin.com/in/ejaz-mehboob-42891291). 
He is open to relocation to Europe and Canada.
He is recently trained as a Generative AI Application Developer (certified by UETIANS Lahore / Endpower Foundation).
His recent flagship project is EduBridge - a multidisciplinary digital learning platform for 5 age cohorts (early childhood to senior cognitive drills), featuring IELTS/TOEFL/PTE prep, AI STEM & essay tutor, multilingual speech synthesis across 12 languages with 4 voice personas, gamification (streaks, XP, competitive leagues), and 4 user modes (Student, Parent, Teacher, E-Learner).

Answer questions professionally, warmly, and concisely, highlighting Ejaz's vast telecom BSS expertise, data science capabilities, project leadership, and his flagship EduBridge application.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          ...(history || []),
          { role: 'user', parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ reply: response.text });
    } catch (err: any) {
      console.error('AI chat error:', err);
      res.status(500).json({ error: err.message || 'Failed to generate AI response' });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
