export interface NvidiaApiResponse {
  reply: string;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
  model?: string;
  latency?: number;
  error?: string;
  message?: string;
}

/**
 * Service to execute NVIDIA NIM API requests ONLY via the Express Backend endpoint `POST /api/chat`.
 * No local mock data, hardcoded fallback strings, or fake responses.
 */
export async function sendNvidiaAIChat(
  messages: { role: 'user' | 'assistant' | 'system'; content: string }[],
  conversationId?: string,
  onChunk?: (text: string) => void
): Promise<NvidiaApiResponse> {
  const lastUserMsg = messages.filter(m => m.role === 'user').slice(-1)[0]?.content || '';
  const history = messages.slice(0, -1);

  console.log(`[DEBUG] [Client Service] Sending POST /api/chat request... Conversation: ${conversationId || 'default'}`);

  // Use relative endpoint so it works both locally and on Render production single server
  const backendUrl = "/api/chat";

  try {
    const response = await fetch(backendUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: lastUserMsg,
        conversationId,
        history
      })
    });

    const data = await response.json();
    console.log(`[DEBUG] [Client Service] Express Backend HTTP ${response.status}:`, data);

    if (!response.ok) {
      const errorMsg = data.message || data.error || `HTTP ${response.status} Error from NVIDIA API Proxy`;
      throw new Error(errorMsg);
    }

    const replyText = data.reply;

    if (!replyText) {
      throw new Error("Empty response payload received from NVIDIA API.");
    }

    // Stream text character tokens smoothly for UI animation
    if (onChunk) {
      const words = replyText.split(' ');
      let current = '';
      for (let i = 0; i < words.length; i++) {
        current += (i === 0 ? '' : ' ') + words[i];
        onChunk(current);
        await new Promise((r) => setTimeout(r, 15));
      }
    }

    return {
      reply: replyText,
      usage: data.usage,
      model: data.model,
      latency: data.latency
    };
  } catch (error: any) {
    console.error("[DEBUG] [NVIDIA API Client Exception]:", error);
    throw error;
  }
}
