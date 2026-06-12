'use client';

import { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { Bot, User, Send, Sparkles } from 'lucide-react';
import type { UIMessage } from 'ai';

export default function CareerAgentChat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status } = useChat();

  const isLoading = status === 'submitted' || status === 'streaming';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <main className="flex flex-col items-center justify-between min-h-screen bg-slate-950 text-slate-100 p-4 font-sans">
      {/* Header */}
      <header className="w-full max-w-2xl text-center my-6">
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent flex items-center justify-center gap-2">
          <Sparkles className="w-6 h-6 text-teal-400" /> Career Agent AI
        </h1>
        <p className="text-sm text-slate-400 mt-1">Ask anything about my experience, tech stack, or live project metrics.</p>
      </header>

      {/* Chat History Box */}
      <section className="flex-1 w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl p-4 overflow-y-auto space-y-4 max-h-[65vh] shadow-xl">
        {messages.length === 0 && (
          <div className="text-center text-slate-500 my-12 text-sm">
            👋 Try asking: "What frameworks are they comfortable with?" or "What is their top project?"
          </div>
        )}

        {messages.map((message: UIMessage) => (
          <div
            key={message.id}
            className={`flex gap-3 text-sm p-3 rounded-lg ${
              message.role === 'user' 
                ? 'bg-slate-800/50 ml-12 border border-slate-700/50' 
                : 'bg-teal-950/20 mr-12 border border-teal-900/30'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {message.role === 'user' ? (
                <User className="w-4 h-4 text-slate-400" />
              ) : (
                <Bot className="w-4 h-4 text-teal-400" />
              )}
            </div>
            <div className="prose prose-invert max-w-none whitespace-pre-wrap leading-relaxed">
              {message.parts.map((part, i) => {
                if (part.type === 'text') {
                  return <span key={i}>{part.text}</span>;
                }
                return null;
              })}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="text-xs text-slate-500 animate-pulse flex items-center gap-1">
            <Bot className="w-3 h-3 text-teal-500" /> Agent is analyzing context...
          </div>
        )}
      </section>

      {/* Form Input */}
      <form onSubmit={handleSubmit} className="w-full max-w-2xl mt-4 mb-6 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask my agent a question..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-slate-950 font-medium px-4 py-3 rounded-lg flex items-center justify-center transition-opacity"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </main>
  );
}