import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, AlertCircle, RefreshCw, ChevronDown, ShieldCheck } from 'lucide-react';
import { AssessmentRecord, ChatMessage } from '../types';
import Markdown from 'react-markdown';

interface ChatbotWidgetProps {
  activeAssessment: AssessmentRecord | null;
}

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({ activeAssessment }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize initial greeting message when assessment changes or opened
  useEffect(() => {
    if (messages.length === 0) {
      let greeting = "Hello! I'm your **MediScan AI Assistant**. You can ask me follow-up questions about your health screening, potential conditions, or when to seek care.";
      if (activeAssessment) {
        greeting = `Hello! I see your recent screening flagged **${activeAssessment.topCondition?.conditionName || 'a potential condition'}** with a **${activeAssessment.riskLevel} Risk Level** (${activeAssessment.riskScore}/100).\n\nHow can I help explain your assessment or recommended next steps?`;
      }
      setMessages([
        {
          id: 'init-1',
          sender: 'assistant',
          text: greeting,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [activeAssessment]);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.map(m => ({ sender: m.sender, text: m.text })),
          assessmentContext: activeAssessment
        })
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || "Based on your screening assessment, please consult a healthcare professional for specific clinical advice.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: "I experienced a temporary connection issue. Please check your network and try asking again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = activeAssessment
    ? [
        `What does "${activeAssessment.topCondition?.conditionName}" mean?`,
        "Should I see a doctor for these symptoms?",
        "What are warning signs I should watch out for?",
        "How can I manage symptoms at home?"
      ]
    : [
        "What does a MediScan risk score mean?",
        "What are red-flag emergency symptoms?",
        "How does the AI health screening work?",
        "Should I see a doctor?"
      ];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 font-sans">
      
      {/* FLOATING CHAT BUTTON (COLLAPSED) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          id="open-chatbot-btn"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1769AA] hover:bg-[#145a93] text-white shadow-xl shadow-blue-900/20 hover:scale-105 transition-all duration-200 cursor-pointer border border-blue-400/30"
          aria-label="Open AI Health Assistant"
        >
          <div className="relative flex items-center justify-center">
            <Bot className="w-6 h-6 stroke-[2.2]" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A6A6] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00A6A6] border-2 border-[#1769AA]"></span>
            </span>
          </div>
          <span className="font-bold text-xs tracking-wide pr-1">AI Health Assistant</span>
        </button>
      )}

      {/* EXPANDED CHAT CONTAINER */}
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] sm:w-[380px] h-[520px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          
          {/* HEADER */}
          <div className="bg-[#172B4D] text-white p-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#1769AA] text-white flex items-center justify-center shadow-xs">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-sm text-white leading-none">MediScan AI Assistant</h3>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#00A6A6] text-white font-bold uppercase tracking-wider">
                    Screening
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-0.5 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#00A6A6]" />
                  {activeAssessment ? `Context: ${activeAssessment.topCondition?.conditionName}` : 'General Health Screening'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              id="close-chatbot-btn"
              className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* MESSAGES LIST */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-[#1769AA] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] p-3.5 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-[#1769AA] text-white rounded-br-none shadow-xs'
                      : 'bg-white border border-slate-200/80 text-slate-800 rounded-bl-none shadow-xs'
                  }`}
                >
                  <div className={msg.sender === 'user' ? 'text-white' : 'text-slate-800 leading-relaxed font-normal'}>
                    <Markdown>{msg.text}</Markdown>
                  </div>
                  <span
                    className={`text-[9px] block mt-1 font-medium ${
                      msg.sender === 'user' ? 'text-blue-100 text-right' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* TYPING INDICATOR */}
            {isLoading && (
              <div className="flex gap-2.5 items-center text-slate-500 italic">
                <div className="w-7 h-7 rounded-lg bg-[#1769AA] text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-none flex items-center gap-1.5 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#1769AA] animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-[#00A6A6] animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#1769AA] animate-bounce [animation-delay:0.4s]"></span>
                  <span className="text-[11px] text-slate-500 font-medium ml-1">Analyzing screening context...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* QUICK SUGGESTION CHIPS */}
          {messages.length < 6 && !isLoading && (
            <div className="px-3 py-2 bg-slate-100 border-t border-slate-200/60 overflow-x-auto flex gap-1.5 no-scrollbar shrink-0">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="px-2.5 py-1 rounded-full bg-white hover:bg-blue-50 text-[#1769AA] border border-blue-200 text-[10px] font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 shadow-2xs"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* INPUT FORM */}
          <div className="p-3 bg-white border-t border-slate-200 space-y-1.5 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask a follow-up question..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#1769AA] focus:ring-1 focus:ring-[#1769AA] text-xs outline-none text-slate-800 bg-slate-50 focus:bg-white transition-all"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="p-2.5 rounded-xl bg-[#1769AA] hover:bg-[#145a93] disabled:opacity-50 text-white font-bold transition-all cursor-pointer shadow-xs"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <p className="text-[9px] text-slate-400 text-center leading-tight pt-0.5">
              AI screening assistant • Does not replace professional medical diagnosis
            </p>
          </div>

        </div>
      )}
    </div>
  );
};
