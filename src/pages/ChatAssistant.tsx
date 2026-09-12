import { useState, useRef, useEffect } from 'react';
import { Send, Mic, Square, Volume2, VolumeX, Sparkles, ShieldCheck, ChevronDown, ChevronUp, FileText, BookOpen } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { processMessage } from '@/services/aiService';
import { startSpeechRecognition, speakText, stopSpeaking, isSpeechRecognitionSupported, isSpeechSynthesisSupported } from '@/services/voiceService';
import { saveConversation } from '@/services/dbService';
import type { ChatMessage, PipelineStep } from '@/types';

const QUICK_QUESTIONS = [
  'How can I start saving?',
  'Which schemes may help me?',
  'What is an emergency fund?',
  'How should I plan my monthly budget?',
];

const HINDI_QUESTIONS = [
  'मैं पैसे कैसे बचाऊँ?',
  'आपातकालीन निधि क्या है?',
  'बजट कैसे बनाऊँ?',
  'कौन सी सरकारी योजना मेरे लिए है?',
];

export function ChatAssistant() {
  const { profile, judgeView } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState<string | false>(false);
  const [expandedPipeline, setExpandedPipeline] = useState<string | null>(null);
  const [expandedIntent, setExpandedIntent] = useState<string | null>(null);
  const [showSources, setShowSources] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const language = profile?.language || 'english';
  const literacy = profile?.literacy_level || 'beginner';

  useEffect(() => {
    if (!profile) return;
    const greeting =
      language === 'hindi'
        ? 'नमस्ते! मैं SakshamAI हूँ। मैं आपको बचत, बजट, सरकारी योजनाओं और basic financial concepts समझने में मदद कर सकता हूँ।'
        : language === 'marathi'
        ? 'नमस्कार! मी SakshamAI आहे. मी तुम्हाला बचत, बजेट, सरकारी योजना आणि आर्थिक संकल्पना समजण्यात मदत करू शकतो.'
        : 'Hello! I am SakshamAI. I can help you understand savings, budgeting, government schemes, and basic financial concepts.';
    setMessages([
      {
        id: 'greeting',
        role: 'assistant',
        content: greeting,
        timestamp: Date.now(),
      },
    ]);
  }, [profile, language]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!profile) return null;

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isProcessing) return;

    setInput('');
    setIsProcessing(true);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: messageText,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const response = await processMessage(messageText, profile);

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.content,
        timestamp: Date.now(),
        intent: response.intent,
        language: response.language,
        sources: response.sources,
        recommendation: response.recommendation,
        pipelineSteps: response.pipelineSteps,
      };
      setMessages((prev) => [...prev, assistantMsg]);

      saveConversation({
        user_id: profile.id,
        user_message: messageText,
        intent: response.intent,
        ai_response: response.content,
        language: response.language,
      });
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: 'AI service is temporarily unavailable. You can still explore the financial learning section.',
          timestamp: Date.now(),
        },
      ]);
    }

    setIsProcessing(false);
  };

  const handleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    const recognition = startSpeechRecognition(
      language,
      (text) => {
        setInput(text);
        setIsListening(false);
      },
      (error) => {
        setMessages((prev) => [
          ...prev,
          {
            id: `voice-error-${Date.now()}`,
            role: 'assistant',
            content: `Voice recognition error: ${error}`,
            timestamp: Date.now(),
          },
        ]);
        setIsListening(false);
      },
      () => setIsListening(false)
    );
    recognitionRef.current = recognition;
  };

  const handleSpeak = (text: string, msgId: string) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(msgId);
    speakText(text, language);
    setTimeout(() => setIsSpeaking(false), text.length * 60);
  };

  const quickQuestions = language === 'hindi' ? HINDI_QUESTIONS : QUICK_QUESTIONS;
  const languageLabel = language === 'hindi' ? 'हिन्दी' : language === 'marathi' ? 'मराठी' : 'English';
  const literacyLabel = literacy.charAt(0).toUpperCase() + literacy.slice(1);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-gray-200 bg-white px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-1.5">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900">SakshamAI</h1>
              <p className="text-xs text-gray-500">AI Financial Companion</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">{languageLabel}</span>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">{literacyLabel}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="mx-auto max-w-3xl space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
              <div className={msg.role === 'user' ? 'max-w-[85%]' : 'w-full max-w-[85%]'}>
                <div
                  className={
                    msg.role === 'user'
                      ? 'rounded-2xl rounded-tr-sm bg-emerald-600 px-4 py-3 text-sm text-white shadow-sm'
                      : 'rounded-2xl rounded-tl-sm bg-white border border-gray-200 px-4 py-3 text-sm text-gray-800 shadow-sm'
                  }
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>

                  {msg.role === 'assistant' && isSpeechSynthesisSupported() && msg.id !== 'greeting' && (
                    <button
                      onClick={() => handleSpeak(msg.content, msg.id)}
                      className="mt-2 flex items-center gap-1 text-xs text-gray-400 hover:text-emerald-600"
                    >
                      {isSpeaking === msg.id ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                      {isSpeaking === msg.id ? 'Stop' : 'Listen'}
                    </button>
                  )}
                </div>

                {msg.role === 'assistant' && msg.intent && (
                  <div className="mt-2">
                    <button
                      onClick={() => setExpandedIntent(expandedIntent === msg.id ? null : msg.id)}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                      AI understood
                      {expandedIntent === msg.id ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>
                    {expandedIntent === msg.id && (
                      <div className="mt-2 rounded-xl border border-gray-200 bg-gray-50 p-3">
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>
                            <p className="font-medium text-gray-400">Intent</p>
                            <p className="font-semibold text-gray-700">{msg.intent.replace(/_/g, ' ').toLowerCase()}</p>
                          </div>
                          <div>
                            <p className="font-medium text-gray-400">Language</p>
                            <p className="font-semibold text-gray-700">{msg.language}</p>
                          </div>
                          <div>
                            <p className="font-medium text-gray-400">Level</p>
                            <p className="font-semibold text-gray-700">{literacyLabel}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {msg.role === 'assistant' && msg.recommendation && (
                  <div className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                    <p className="text-xs font-semibold text-emerald-900">Recommendation</p>
                    <p className="mt-0.5 text-sm font-medium text-emerald-800">{msg.recommendation.text}</p>
                    <details className="mt-2">
                      <summary className="cursor-pointer text-xs font-medium text-emerald-700 hover:text-emerald-800">
                        Why am I seeing this recommendation?
                      </summary>
                      <ul className="mt-1 space-y-0.5">
                        {msg.recommendation.reasons.map((r, i) => (
                          <li key={i} className="flex items-start gap-1.5 text-xs text-emerald-700">
                            <span className="text-emerald-500">✓</span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </div>
                )}

                {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                  <div className="mt-2">
                    <button
                      onClick={() => setShowSources(showSources === msg.id ? null : msg.id)}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Sources ({msg.sources.length})
                      {showSources === msg.id ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>
                    {showSources === msg.id && (
                      <div className="mt-2 space-y-1.5">
                        {msg.sources.map((src, i) => (
                          <div key={i} className="rounded-lg border border-gray-200 bg-white p-2.5">
                            <p className="text-xs font-medium text-gray-900">{src.title}</p>
                            <p className="text-xs text-gray-500">{src.source}</p>
                            {src.source_url ? (
                              <a href={src.source_url} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-blue-600 hover:underline">
                                View source
                              </a>
                            ) : (
                              <p className="text-xs text-gray-400">Official source link will be connected in production.</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {msg.role === 'assistant' && msg.pipelineSteps && judgeView && (
                  <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3">
                    <p className="text-xs font-semibold text-amber-900">AI Pipeline</p>
                    <div className="mt-2 space-y-1">
                      {msg.pipelineSteps.map((step, i) => (
                        <PipelineStepRow key={i} step={step} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-tl-sm border border-gray-200 bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-400" style={{ animationDelay: '0ms' }} />
                  <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-400" style={{ animationDelay: '150ms' }} />
                  <div className="h-2 w-2 animate-bounce rounded-full bg-emerald-400" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {messages.length <= 1 && !isProcessing && (
        <div className="px-4 pb-2 md:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="mb-2 text-xs font-medium text-gray-400">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-gray-200 bg-white px-4 py-3 md:px-6">
        <div className="mx-auto flex max-w-3xl items-end gap-2">
          <div className="flex-1">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? 'Listening...' : 'Type your question...'}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              disabled={isProcessing || isListening}
            />
          </div>
          {isSpeechRecognitionSupported() && (
            <button
              onClick={handleVoice}
              className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'border border-gray-300 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {isListening ? <Square className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
          )}
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isProcessing}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white transition-colors hover:bg-emerald-700 disabled:opacity-40"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
        <div className="mx-auto mt-2 flex max-w-3xl items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
          <p className="text-xs text-gray-400">Recommendations are checked by SakshamAI's safety layer.</p>
        </div>
      </div>
    </div>
  );
}

function PipelineStepRow({ step }: { step: PipelineStep }) {
  const statusIcon =
    step.status === 'done' ? '✓' : step.status === 'processing' ? '⋯' : '○';
  const statusColor =
    step.status === 'done' ? 'text-emerald-600' : step.status === 'processing' ? 'text-amber-500' : 'text-gray-400';
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className={`font-mono ${statusColor}`}>{statusIcon}</span>
      <span className="text-gray-700">{step.label}</span>
      {step.detail && <span className="text-gray-400">— {step.detail}</span>}
    </div>
  );
}
