import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Root Route
app.get('/', (req, res) => {
  res.json({
    name: 'CityPulse AI Express Backend Server',
    status: 'ONLINE',
    version: '3.8',
    nvidiaKeyConfigured: !!(process.env.NVIDIA_API_KEY || process.env.VITE_NVIDIA_API_KEY)
  });
});

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'CityPulse AI Server',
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
    console.log(`[DEBUG] [NVIDIA API] User Prompt: "${message ? message.slice(0, 60) : ''}..."`);

    if (!apiKey || apiKey === 'nvapi-your-nvidia-api-key-here' || apiKey.trim() === '') {
      console.error("[DEBUG] [NVIDIA API Error] NVIDIA_API_KEY is missing in .env environment file.");
      return res.status(401).json({
        error: "NVIDIA_API_KEY missing",
        message: "NVIDIA API Key is missing or unconfigured. Please add `NVIDIA_API_KEY=nvapi-...` into your project `.env` file to connect to live NVIDIA NIM endpoints."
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

    console.log(`[DEBUG] [NVIDIA API] Outbound Request -> Endpoint: ${endpointUrl} | Model: ${modelName}`);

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
    console.log(`[DEBUG] [NVIDIA API] Response Received -> Status: ${response.status} (${latency}ms)`);

    if (!response.ok) {
      const errText = await response.text();
      console.error(`[DEBUG] [NVIDIA API HTTP Error] Status ${response.status}:`, errText);

      let userError = `NVIDIA API Error (${response.status})`;
      if (response.status === 401) userError = "Invalid or Unauthorized NVIDIA API Key. Please check your key in `.env`.";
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

app.listen(PORT, () => {
  console.log(`CityPulse AI Express Backend running on port ${PORT}`);
});
