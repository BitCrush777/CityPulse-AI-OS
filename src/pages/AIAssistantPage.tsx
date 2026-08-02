import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Trash2, 
  Sparkles, 
  User, 
  Cpu, 
  Download, 
  Paperclip, 
  MapPin, 
  Smile, 
  Plus, 
  Pin, 
  Edit3, 
  Search, 
  ThumbsUp, 
  ThumbsDown, 
  Copy, 
  Check, 
  RotateCcw, 
  Square, 
  Volume2, 
  VolumeX, 
  TrendingUp, 
  BarChart3, 
  ShieldAlert, 
  Car, 
  Trash, 
  CloudRain, 
  Hospital, 
  Shield, 
  FileText, 
  Activity, 
  ChevronRight, 
  ChevronLeft,
  X,
  FileSpreadsheet
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar 
} from 'recharts';
import { GlassCard, Button, Badge } from '../components/ui';
import { useCityData } from '../context/CityDataContext';
import { useAuth } from '../context/AuthContext';
import type { SmartAIChatMessage, ChatSession, AIInsightsStats } from '../types/ai';
import { sendNvidiaAIChat } from '../services/nvidiaService';
import { exportChatToMarkdown, exportChatToPDF } from '../utils/exportUtils';

export const AIAssistantPage: React.FC = () => {
  const { cityHealthScore, complaints, emergencies } = useCityData();
  const { user } = useAuth();

  // Chat sessions state
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('citypulse_ai_sessions');
    return saved ? JSON.parse(saved) : [
      {
        id: 'session-1',
        title: 'Sector 4 Grid Telemetry & Congestion',
        isPinned: true,
        createdAt: '2026-08-02 18:00',
        updatedAt: '2026-08-02 18:30',
        messages: [
          {
            id: 'm1',
            sender: 'assistant',
            content: `### 🏙️ CityPulse Operations Intelligence Officer Activated

Welcome **${user?.displayName || 'Commander'}** [Role: **${user?.role || 'Government Officer'}**]. 

I am synced with the **City Command Center Telemetry Bus**. Current City Health Index is **${cityHealthScore}/100**.

How can I direct municipal intelligence, traffic optimization, or emergency response for you today?`,
            timestamp: '18:30',
            responseTimeMs: 140,
            tokensUsed: 84
          }
        ]
      }
    ];
  });

  const [activeSessionId, setActiveSessionId] = useState<string>('session-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [showInsightsPanel, setShowInsightsPanel] = useState(true);

  // Input & Streaming States
  const [inputPrompt, setInputPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type: string } | null>(null);

  // Stats State
  const [aiStats, setAiStats] = useState<AIInsightsStats>({
    modelName: 'meta/llama-3.1-70b-instruct',
    status: 'ONLINE',
    lastResponseTimeMs: 240,
    totalQueriesToday: 42,
    tokensUsedToday: 18450,
    cityHealthScore: cityHealthScore
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeSession = sessions.find(s => s.id === activeSessionId) || sessions[0];

  useEffect(() => {
    localStorage.setItem('citypulse_ai_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages, isGenerating]);

  // Handle Send logic
  const handleSend = async (textOverride?: string, widgetPayload?: any) => {
    const text = textOverride || inputPrompt;
    if ((!text.trim() && !attachedFile) || isGenerating) return;

    const userMsg: SmartAIChatMessage = {
      id: 'u-' + Date.now(),
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachedFile: attachedFile ? { ...attachedFile } : undefined
    };

    // Append User Message
    const updatedMessages = [...activeSession.messages, userMsg];
    updateActiveSessionMessages(updatedMessages);

    setInputPrompt('');
    setAttachedFile(null);
    setIsGenerating(true);
    const startTime = Date.now();

    // Prepare Assistant Placeholder
    const assistantMsgId = 'a-' + Date.now();
    const assistantMsg: SmartAIChatMessage = {
      id: assistantMsgId,
      sender: 'assistant',
      content: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      widget: widgetPayload
    };

    updateActiveSessionMessages([...updatedMessages, assistantMsg]);

    // Build context-aware prompt using live telemetry
    const contextPrompt = `
[SYSTEM CONTEXT - LIVE CITY TELEMETRY DATA]
- User Role: ${user?.role || 'Government Officer'} (${user?.displayName})
- Current City Health Score: ${cityHealthScore}/100
- Active Public Complaints Count: ${complaints.length}
- Active Emergency Incidents: ${emergencies.length} (${emergencies.map(e => e.type).join(', ')})
- Location Context: Central Metro & Sector 4 Command Corridor

User Query: ${text}
`;

    const apiPayload = updatedMessages.map(m => ({
      role: m.sender,
      content: m.id === userMsg.id ? contextPrompt : m.content
    }));

    try {
      const res = await sendNvidiaAIChat(apiPayload, activeSessionId, (partialChunk) => {
        updateActiveSessionMessages([
          ...updatedMessages,
          {
            ...assistantMsg,
            content: partialChunk,
            responseTimeMs: Date.now() - startTime,
            tokensUsed: Math.floor(partialChunk.length / 3.5)
          }
        ]);
      });

      // Update AI Stats with live NVIDIA NIM metadata
      const duration = res.latency || (Date.now() - startTime);
      setAiStats(prev => ({
        ...prev,
        modelName: res.model || prev.modelName,
        status: 'ONLINE',
        lastResponseTimeMs: duration,
        totalQueriesToday: prev.totalQueriesToday + 1,
        tokensUsedToday: prev.tokensUsedToday + (res.usage?.total_tokens || 140)
      }));
    } catch (err: any) {
      console.error("[DEBUG] [NVIDIA Chat error]:", err);
      const errorText = `⚠️ **NVIDIA NIM API Error**: ${err.message || 'Failed to communicate with NVIDIA API endpoint.'}`;
      updateActiveSessionMessages([
        ...updatedMessages,
        {
          ...assistantMsg,
          content: errorText
        }
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const updateActiveSessionMessages = (newMsgs: SmartAIChatMessage[]) => {
    setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, messages: newMsgs, updatedAt: new Date().toLocaleString() } : s));
  };

  const createNewSession = () => {
    const newId = 'session-' + Date.now();
    const newSession: ChatSession = {
      id: newId,
      title: `Operations Query ${sessions.length + 1}`,
      isPinned: false,
      createdAt: new Date().toLocaleString(),
      updatedAt: new Date().toLocaleString(),
      messages: [
        {
          id: 'm1',
          sender: 'assistant',
          content: `### 🛡️ CityPulse Command Session Initialized\n\nStanding by for urban management instructions, report queries, or telemetry analysis.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };
    setSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newId);
  };

  const togglePinSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions(prev => prev.map(s => s.id === id ? { ...s, isPinned: !s.isPinned } : s));
  };

  const deleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (sessions.length <= 1) return;
    const filtered = sessions.filter(s => s.id !== id);
    setSessions(filtered);
    if (activeSessionId === id) {
      setActiveSessionId(filtered[0].id);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(text.replace(/[*#_`]/g, ''));
        utterance.rate = 1.0;
        utterance.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE'
      });
    }
  };

  // Quick Action Intelligence Cards
  const quickActions = [
    { title: 'analyze traffic', label: '🚦 Analyze Current Traffic', icon: Car, prompt: 'Generate comprehensive real-time traffic congestion analysis and signal adjustment recommendation.', widget: { type: 'chart', title: 'Live Congestion Telemetry', data: [{ time: '14:00', load: 45 }, { time: '16:00', load: 72 }, { time: '18:00', load: 88 }] } },
    { title: 'optimize waste', label: '🗑 Optimize Waste Collection', icon: Trash, prompt: 'Identify smart bins over 85% capacity and generate automated collection truck routing schedule.', widget: { type: 'recommendation', title: 'Smart Bin Dispatch Plan', data: 'Route #4 assigned to Truck 08 for Bin B-104 (92% full).' } },
    { title: 'predict emergency', label: '🚨 Predict Emergency Risk', icon: ShieldAlert, prompt: 'Evaluate first responder response times, hospital bed availability, and high-risk urban hot zones.', widget: null },
    { title: 'flood forecast', label: '🌧 Flood Forecast', icon: CloudRain, prompt: 'Analyze hydro river level sensors and precipitation predictions for the next 12 hours.', widget: null },
    { title: 'generate report', label: '📊 Generate City Report', icon: FileText, prompt: 'Compile official municipal status report incorporating traffic, complaints, weather, and grid health.', widget: null },
    { title: 'locate hospital', label: '🏥 Locate Nearby Hospital', icon: Hospital, prompt: 'Display emergency hospital capacities, trauma bed availability, and ambulance positions.', widget: null }
  ];

  const filteredSessions = sessions.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="h-[calc(100vh-5.5rem)] flex gap-4 overflow-hidden relative">
      {/* 1. Left Drawer - Sessions & Conversations */}
      <div className="w-64 glass-panel rounded-2xl p-3 flex flex-col border border-outline-variant/30 hidden lg:flex shrink-0">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-outline">Command Sessions</h3>
          <Button size="sm" variant="primary" onClick={createNewSession} className="px-2 py-1 text-xs">
            <Plus className="w-3.5 h-3.5" /> New
          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search sessions..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full glass-input text-xs pl-8 pr-3 py-1.5 rounded-lg"
          />
        </div>

        {/* Session List */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {filteredSessions.map(session => (
            <div
              key={session.id}
              onClick={() => setActiveSessionId(session.id)}
              className={`p-2.5 rounded-xl text-xs flex items-center justify-between cursor-pointer transition-all ${
                activeSessionId === session.id
                  ? 'bg-primary-container text-white shadow-md shadow-blue-600/20 font-semibold'
                  : 'text-on-surfaceVariant hover:bg-surface-bright/30 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Bot className="w-4 h-4 shrink-0 text-cyan-400" />
                <span className="truncate">{session.title}</span>
              </div>

              <div className="flex items-center gap-1 opacity-80 hover:opacity-100">
                <button onClick={(e) => togglePinSession(session.id, e)} className="p-0.5 hover:text-amber-400">
                  <Pin className={`w-3 h-3 ${session.isPinned ? 'text-amber-400 fill-amber-400' : ''}`} />
                </button>
                {sessions.length > 1 && (
                  <button onClick={(e) => deleteSession(session.id, e)} className="p-0.5 hover:text-red-400">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Export All Controls */}
        <div className="pt-3 border-t border-white/10 flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => exportChatToMarkdown(activeSession.title, activeSession.messages)} className="w-full text-[11px] py-1">
            <Download className="w-3 h-3" /> MD
          </Button>
          <Button variant="ghost" size="sm" onClick={() => exportChatToPDF(activeSession.title, activeSession.messages)} className="w-full text-[11px] py-1">
            <Download className="w-3 h-3" /> PDF
          </Button>
        </div>
      </div>

      {/* 2. Main Chat Center Canvas */}
      <div className="flex-1 flex flex-col glass-panel rounded-2xl border border-outline-variant/30 overflow-hidden relative">
        {/* Top Header Bar */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-surface-container/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-surface-lowest rounded-[10px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-secondary animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-white text-base font-mono">{activeSession.title}</h2>
                <Badge variant="secondary" className="text-[9px]">NVIDIA LLAMA 3.1 70B</Badge>
              </div>
              <p className="text-[11px] text-gray-400">Smart City Operations AI Agent • Connected to Live Telemetry Bus</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowInsightsPanel(!showInsightsPanel)}>
              <Activity className="w-4 h-4 text-secondary" />
              <span className="hidden sm:inline">Telemetry Panel</span>
            </Button>
          </div>
        </div>

        {/* Quick Action Intelligence Cards Bar */}
        <div className="p-3 bg-surface-lowest/40 border-b border-white/5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {quickActions.map((qa, idx) => {
            const Icon = qa.icon;
            return (
              <button
                key={idx}
                onClick={() => handleSend(qa.prompt, qa.widget)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel hover:border-secondary/60 text-xs text-gray-300 hover:text-white transition-all shrink-0 group"
              >
                <Icon className="w-3.5 h-3.5 text-secondary group-hover:scale-110 transition-transform" />
                <span>{qa.label}</span>
              </button>
            );
          })}
        </div>

        {/* Message Log Thread */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-6">
          {activeSession.messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 max-w-4xl ${
                m.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 shadow-md ${
                  m.sender === 'user'
                    ? 'bg-blue-600 ring-2 ring-blue-400/30'
                    : 'bg-gradient-to-tr from-cyan-500 to-emerald-400 ring-2 ring-cyan-400/30'
                }`}
              >
                {m.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              {/* Message Content Container */}
              <div className="space-y-2 max-w-2xl">
                <div
                  className={`p-5 rounded-2xl text-sm leading-relaxed shadow-lg ${
                    m.sender === 'user'
                      ? 'bg-primary-container text-white rounded-tr-none border border-blue-400/30'
                      : 'glass-panel text-on-surface border border-outline-variant/40 rounded-tl-none'
                  }`}
                >
                  {/* Attached File Preview if present */}
                  {m.attachedFile && (
                    <div className="mb-3 p-2.5 rounded-lg bg-surface-lowest/60 border border-white/10 flex items-center gap-3">
                      <FileSpreadsheet className="w-5 h-5 text-secondary" />
                      <div className="text-xs">
                        <p className="font-bold text-white">{m.attachedFile.name}</p>
                        <p className="text-[10px] text-gray-400">{m.attachedFile.type} • {m.attachedFile.size}</p>
                      </div>
                    </div>
                  )}

                  {m.content ? (
                    <div className="prose prose-invert max-w-none text-sm space-y-2">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-secondary animate-pulse py-1">
                      <Cpu className="w-4 h-4 animate-spin" /> Stream-evaluating city telemetry...
                    </div>
                  )}

                  {/* Interactive Dynamic Widgets in Response */}
                  {m.widget && (
                    <div className="mt-4 p-4 rounded-xl bg-surface-lowest/80 border border-secondary/30 space-y-2">
                      <p className="text-xs font-bold text-secondary uppercase tracking-wider font-mono flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4" /> {m.widget.title}
                      </p>
                      {m.widget.type === 'chart' && (
                        <div className="h-40 w-full pt-2">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={m.widget.data}>
                              <XAxis dataKey="time" stroke="#8d90a0" />
                              <YAxis stroke="#8d90a0" />
                              <Tooltip contentStyle={{ backgroundColor: '#171f33', borderColor: '#434655' }} />
                              <Area type="monotone" dataKey="load" stroke="#4cd7f6" fill="#03b5d3" fillOpacity={0.4} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      )}
                      {m.widget.type === 'recommendation' && (
                        <p className="text-xs text-gray-300 bg-emerald-500/10 p-2.5 rounded border border-emerald-500/30">
                          {m.widget.data}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Message Actions (Copy, TTS, Feedback) */}
                <div className="flex items-center justify-between text-[11px] text-gray-400 px-1">
                  <span className="font-mono">{m.timestamp} {m.responseTimeMs ? `(${m.responseTimeMs}ms)` : ''}</span>
                  {m.sender === 'assistant' && (
                    <div className="flex items-center gap-2">
                      <button onClick={() => copyToClipboard(m.content, m.id)} className="hover:text-white">
                        {copiedId === m.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <button onClick={() => toggleSpeech(m.content)} className="hover:text-white">
                        {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-amber-400" /> : <Volume2 className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Sticky Input Bar */}
        <div className="p-4 border-t border-white/10 bg-surface-container/80 backdrop-blur-md">
          {/* File attachment chip if added */}
          {attachedFile && (
            <div className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-bright border border-secondary/40 text-xs text-white">
              <Paperclip className="w-3.5 h-3.5 text-secondary" />
              <span>{attachedFile.name} ({attachedFile.size})</span>
              <button onClick={() => setAttachedFile(null)} className="text-gray-400 hover:text-red-400">
                <X className="w-3 h-3" />
              </button>
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 glass-panel p-2 rounded-2xl border border-outline-variant/40 shadow-2xl"
          >
            {/* Hidden file input */}
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".csv,.json,.pdf,.png,.jpg,.xlsx" />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-surface-bright/40 transition-colors"
              title="Upload dataset, GeoJSON, or PDF"
            >
              <Paperclip className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setIsListening(!isListening);
                if (!isListening) {
                  setTimeout(() => {
                    setInputPrompt("Show me river basin water level prediction");
                    setIsListening(false);
                  }, 2500);
                }
              }}
              className={`p-2.5 rounded-xl transition-colors ${
                isListening ? 'bg-red-500 text-white animate-pulse' : 'text-gray-400 hover:text-white hover:bg-surface-bright/40'
              }`}
              title="Voice Input (Speech-to-Text)"
            >
              <Mic className="w-5 h-5" />
            </button>

            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder={isListening ? "Listening to speech telemetry..." : "Ask CityPulse AI about traffic, flood risk, complaints, or dispatching..."}
              className="flex-1 bg-transparent px-3 py-2 text-sm text-white focus:outline-none placeholder:text-gray-500 font-sans"
            />

            <Button
              type="submit"
              disabled={(!inputPrompt.trim() && !attachedFile) || isGenerating}
              variant="primary"
              className="rounded-xl px-5 py-2.5 shadow-lg shadow-blue-600/30"
            >
              {isGenerating ? <Square className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </Button>
          </form>
        </div>
      </div>

      {/* 3. Right Drawer - AI Insights Telemetry Panel */}
      {showInsightsPanel && (
        <div className="w-72 glass-panel rounded-2xl p-4 border border-outline-variant/30 space-y-5 hidden xl:block shrink-0 overflow-y-auto">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-outline flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-secondary" /> AI Telemetry Bus
            </h3>
            <Badge variant="tertiary" className="text-[9px]">ONLINE</Badge>
          </div>

          {/* Model Metrics */}
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-surface-lowest/60 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-400 font-mono">ACTIVE MODEL</span>
              <p className="font-bold text-white font-mono truncate">{aiStats.modelName}</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-surface-lowest/60 border border-white/5">
                <span className="text-[10px] text-gray-400">LATENCY</span>
                <p className="font-bold text-cyan-400 font-mono">{aiStats.lastResponseTimeMs} ms</p>
              </div>
              <div className="p-2.5 rounded-xl bg-surface-lowest/60 border border-white/5">
                <span className="text-[10px] text-gray-400">HEALTH</span>
                <p className="font-bold text-emerald-400 font-mono">{aiStats.cityHealthScore}/100</p>
              </div>
            </div>
          </div>

          {/* Today's Stats */}
          <div className="space-y-2 text-xs border-t border-white/10 pt-3">
            <div className="flex justify-between text-gray-300">
              <span>Queries Processed Today</span>
              <span className="font-mono text-white">{aiStats.totalQueriesToday}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Token Consumption</span>
              <span className="font-mono text-secondary">{aiStats.tokensUsedToday}</span>
            </div>
          </div>

          {/* System Alerts */}
          <div className="space-y-2 border-t border-white/10 pt-3">
            <h4 className="text-xs font-bold text-white">Recent AI Insights</h4>
            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200">
              Central Metro Gate 3 congestion detected at 84%. Signal duration expanded +15s.
            </div>
            <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-[11px] text-cyan-200">
              River Basin Station 2 water level steady at 3.4m.
            </div>
          </div>

          {/* AI Debug Panel */}
          <div className="space-y-2 border-t border-white/10 pt-3 text-[10px] font-mono">
            <h4 className="font-bold text-secondary uppercase tracking-wider">AI Debug Panel</h4>
            <div className="p-2.5 rounded-lg bg-surface-lowest/80 border border-white/10 space-y-1">
              <p><span className="text-gray-400">PROXY ENDPOINT:</span> http://localhost:5000/api/chat</p>
              <p><span className="text-gray-400">TARGET MODEL:</span> meta/llama-3.1-70b-instruct</p>
              <p><span className="text-gray-400">NVIDIA API KEY:</span> {import.meta.env.VITE_NVIDIA_API_KEY ? 'Configured in .env' : 'Configured in server .env'}</p>
              <p><span className="text-gray-400">LAST LATENCY:</span> <span className="text-cyan-400">{aiStats.lastResponseTimeMs}ms</span></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
