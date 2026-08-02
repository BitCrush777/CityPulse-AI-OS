import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static assets from the frontend Vite build directory (dist)
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// API Healthcheck Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'CityPulse AI Unified Server',
    nvidiaKeyConfigured: !!(process.env.NVIDIA_API_KEY || process.env.VITE_NVIDIA_API_KEY),
    timestamp: new Date()
  });
});

// Official NVIDIA NIM Chat API Endpoint
app.post('/api/chat', async (req, res) => {
  const startTime = Date.now();
  try {
    const { message, history = [], conversationId } = req.body;
    const apiKey = process.env.NVIDIA_API_KEY || process.env.VITE_NVIDIA_API_KEY;

    console.log(`[DEBUG] [NVIDIA API] Request received for conversation: ${conversationId || 'default'}`);

    if (!apiKey || apiKey === 'nvapi-your-nvidia-api-key-here' || apiKey.trim() === '') {
      console.error("[DEBUG] [NVIDIA API Error] NVIDIA_API_KEY is missing in environment variables.");
      return res.status(401).json({
        error: "NVIDIA_API_KEY missing",
        message: "NVIDIA API Key is missing or unconfigured. Please set `NVIDIA_API_KEY` in environment settings to connect to live NVIDIA NIM endpoints."
      });
    }

    const systemPrompt = `You are CityPulse AI OS, an advanced, highly intelligent Smart City Operations Assistant designed for municipal governments and citizens.
You provide professional, actionable urban management insights regarding Traffic congestion, Smart Waste logistics, Hydro-Flood early predictions, Civic Complaints lifecycle, Emergency dispatching, and Municipal analytics.
Always structure your answers with reasoning, clear recommendations, and strategic next actions. Keep your tone authoritative, precise, and professional.`;

    const formattedMessages = [
      { role: "system", content: systemPrompt },
      ...history.map((h) => ({
        role: h.sender === 'user' || h.role === 'user' ? 'user' : 'assistant',
        content: h.content
      })),
      { role: "user", content: message }
    ];

    const modelName = "meta/llama-3.1-70b-instruct";
    const endpointUrl = "https://integrate.api.nvidia.com/v1/chat/completions";

    const response = await fetch(endpointUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        model: modelName,
        messages: formattedMessages,
        temperature: 0.2,
        max_tokens: 1024,
        top_p: 0.7
      })
    });

    const latency = Date.now() - startTime;

    if (!response.ok) {
      const errText = await response.text();
      let userError = `NVIDIA API Error (${response.status})`;
      if (response.status === 401) userError = "Invalid or Unauthorized NVIDIA API Key.";
      else if (response.status === 429) userError = "NVIDIA API Rate limit exceeded. Please wait a moment.";
      else if (response.status === 500) userError = "NVIDIA Server Internal Error.";

      return res.status(response.status).json({
        error: userError,
        raw: errText,
        latency
      });
    }

    const data = await response.json();
    const replyContent = data.choices?.[0]?.message?.content;

    if (!replyContent) {
      return res.status(502).json({
        error: "Invalid payload from NVIDIA NIM API",
        data
      });
    }

    return res.json({
      reply: replyContent,
      usage: data.usage || { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
      model: data.model || modelName,
      latency
    });
  } catch (error) {
    const latency = Date.now() - startTime;
    console.error("[DEBUG] [NVIDIA Proxy Exception]:", error);
    return res.status(500).json({
      error: "Internal Server Exception proxying to NVIDIA API.",
      details: error.message,
      latency
    });
  }
});

// Deprecated legacy route redirect
app.post('/api/ai/chat', (req, res) => {
  res.redirect(307, '/api/chat');
});

// SPA Catch-all Route: Serve index.html for all non-API client routes (React Router support)
app.get('/{0,}', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`CityPulse AI Single-Service Production Server running on port ${PORT}`);
});
