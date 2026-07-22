import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to get GoogleGenAI instance safely
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not set. Please configure it in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// AI Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    aiConfigured: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// AI Chat Tutor endpoint
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { messages, subject, language = 'English', mode = 'tutor' } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid messages array provided' });
    }

    const ai = getGenAI();

    let systemInstruction = `You are AI Tutor, an empathetic, highly encouraging, and intelligent educational assistant for K-12 and university students.
Subject context: ${subject || 'General Education'}.
Target response language: ${language}.

Guidelines:
1. Explain complex concepts in clear, simple terms using step-by-step logic, bullet points, and relatable examples.
2. If solving Math or Science problems, break down each step clearly with formulas and logic.
3. Be friendly, motivating, and patient. Praise good questions and encourage curiosity.
4. If asked to generate practice questions or flashcards, provide clear questions with explanations.
5. Support students in multiple languages if requested. Always match the requested language (${language}).`;

    if (mode === 'math') {
      systemInstruction += `\nFocus specifically on clear step-by-step mathematical reasoning, formulas, and visual ascii diagrams or clean formatting.`;
    } else if (mode === 'grammar') {
      systemInstruction += `\nFocus on English grammar, vocabulary, sentence structuring, and writing enhancements with before/after corrections.`;
    } else if (mode === 'summarizer') {
      systemInstruction += `\nProvide concise, high-yield chapter/topic summaries, key definitions, and 3 key takeaways.`;
    }

    // Prepare contents for Gemini chat
    // Format conversation history
    const conversationHistory = messages.map((m: any) => `${m.role === 'user' ? 'Student' : 'AI Tutor'}: ${m.content}`).join('\n\n');
    const fullPrompt = `${conversationHistory}\n\nAI Tutor:`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: fullPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text });
  } catch (err: any) {
    console.error('AI Chat Error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate response from AI Tutor' });
  }
});

// AI Homework Helper & Step-by-Step Solver
app.post('/api/ai/solve-homework', async (req, res) => {
  try {
    const { question, subject, imageBase64 } = req.body;

    if (!question && !imageBase64) {
      return res.status(400).json({ error: 'Please provide a question or image of the homework problem.' });
    }

    const ai = getGenAI();

    const parts: any[] = [];
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: 'image/png',
          data: imageBase64.replace(/^data:image\/\w+;base64,/, ''),
        },
      });
    }

    parts.push({
      text: `Solve and explain this ${subject || 'academic'} problem in detail: ${question || 'Analyze the provided problem image.'}`,
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: {
        systemInstruction: `You are an expert Homework Helper and Problem Solver for students.
Format your solution into clear structured Markdown sections:
1. **Problem Summary**: What is being asked?
2. **Key Concepts & Formulas**: Important principles used.
3. **Step-by-Step Solution**: Numbered step-by-step breakdown with clear explanations for each step.
4. **Final Answer**: Clearly highlighted final result.
5. **Bonus Practice Question**: A similar problem for the student to practice on their own.`,
        temperature: 0.3,
      },
    });

    res.json({ solution: response.text });
  } catch (err: any) {
    console.error('Homework Helper Error:', err);
    res.status(500).json({ error: err.message || 'Failed to solve homework problem.' });
  }
});

// AI Quiz Generator
app.post('/api/ai/generate-quiz', async (req, res) => {
  try {
    const { subject, topic, difficulty = 'Medium', count = 5 } = req.body;

    const ai = getGenAI();

    const prompt = `Generate a ${count}-question multiple choice practice quiz for the subject "${subject}", topic "${topic || 'General Key Concepts'}", at ${difficulty} difficulty level.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
            },
            required: ['id', 'question', 'options', 'correctIndex', 'explanation'],
          },
        },
        systemInstruction: `You are an educational assessment expert. Generate engaging, accurate multiple choice questions with 4 distinct options and helpful step-by-step explanations for why the correct answer is right.`,
      },
    });

    const questions = JSON.parse(response.text || '[]');
    res.json({ questions });
  } catch (err: any) {
    console.error('Quiz Generator Error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate quiz questions.' });
  }
});

// AI Flashcards Generator
app.post('/api/ai/generate-flashcards', async (req, res) => {
  try {
    const { subject, topic, count = 6 } = req.body;

    const ai = getGenAI();

    const prompt = `Create a set of ${count} revision flashcards for ${subject} - ${topic || 'Key Terms and Concepts'}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              front: { type: Type.STRING },
              back: { type: Type.STRING },
              category: { type: Type.STRING },
              difficulty: { type: Type.STRING },
            },
            required: ['id', 'front', 'back', 'category'],
          },
        },
        systemInstruction: `Create memorable, high-yield study flashcards. The 'front' should be a concise question, formula name, or term. The 'back' should be a clear, informative explanation or formula definition.`,
      },
    });

    const flashcards = JSON.parse(response.text || '[]');
    res.json({ flashcards });
  } catch (err: any) {
    console.error('Flashcard Generator Error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate flashcards.' });
  }
});

// AI Study Plan Generator
app.post('/api/ai/generate-study-plan', async (req, res) => {
  try {
    const { goals, targetHoursPerDay = 2, subjects = [], examDaysAway = 14 } = req.body;

    const ai = getGenAI();

    const prompt = `Create a personalized ${examDaysAway}-day study schedule for a student studying ${subjects.join(', ') || 'Math, Science, English'}.
Target daily study time: ${targetHoursPerDay} hours/day.
Student goal/focus: ${goals || 'Excel in upcoming exams and master weak concepts'}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            dailyFocus: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  subject: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  estimatedMinutes: { type: Type.INTEGER },
                  taskType: { type: Type.STRING }, // 'video', 'quiz', 'flashcard', 'practice'
                  milestone: { type: Type.STRING },
                },
                required: ['day', 'subject', 'topic', 'estimatedMinutes', 'taskType', 'milestone'],
              },
            },
            keyTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ['title', 'summary', 'dailyFocus', 'keyTips'],
        },
        systemInstruction: `You are an expert academic advisor. Build actionable, balanced, science-backed study schedules with spaced repetition principles.`,
      },
    });

    const plan = JSON.parse(response.text || '{}');
    res.json({ plan });
  } catch (err: any) {
    console.error('Study Plan Generator Error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate study plan.' });
  }
});

// Mount Vite or static server
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Student Learning Hub Server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
