export interface ChatSession {
  id: string;
  title: string;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  messages: SmartAIChatMessage[];
}

export interface SmartAIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  liked?: boolean | null;
  responseTimeMs?: number;
  tokensUsed?: number;
  // Dynamic UI widget payloads inside AI responses
  widget?: {
    type: 'chart' | 'table' | 'recommendation' | 'alert_card' | 'progress';
    title: string;
    data: any;
  };
  attachedFile?: {
    name: string;
    size: string;
    type: string;
  };
}

export interface AIInsightsStats {
  modelName: string;
  status: 'ONLINE' | 'STREAMING' | 'OPTIMIZING';
  lastResponseTimeMs: number;
  totalQueriesToday: number;
  tokensUsedToday: number;
  cityHealthScore: number;
}
