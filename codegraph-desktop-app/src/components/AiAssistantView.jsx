import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Terminal, 
  Database, 
  Code2, 
  CheckCircle2, 
  Bot, 
  User, 
  Zap, 
  ArrowRight
} from 'lucide-react';
import { SAMPLE_AI_QUERIES } from '../data/graphData';

export default function AiAssistantView({ dataset, onHighlightNode }) {
  const [queryInput, setQueryInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am your **CodeGraph AI Assistant** powered by CognoDB graph analytics. Ask me any natural language question about API endpoints, dependency blast radius, or graph schema queries.',
      queryResult: null
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);

  const handleSendQuery = (textToSend) => {
    const queryText = textToSend || queryInput;
    if (!queryText.trim()) return;

    // Add user message
    const userMsg = { role: 'user', text: queryText };
    setMessages(prev => [...prev, userMsg]);
    setQueryInput('');
    setIsThinking(true);

    setTimeout(() => {
      // Generate AI response based on prompt
      let responseText = '';
      let cypherQuery = '';
      let matchedNodeId = null;

      if (queryText.toLowerCase().includes('checkout') || queryText.toLowerCase().includes('frontend')) {
        responseText = 'Analyzed **Checkout API** architecture stack. The CheckoutComponent.tsx relies on POST /api/v1/checkout, which triggers OrderController.ts and writes graph node into CognoDB Orders collection.';
        cypherQuery = `MATCH (fe:Frontend)-[:CALLS]->(api:API {name: "/api/v1/checkout"})-[:DEPENDS_ON]->(db:CognoDBNode)\nRETURN fe, api, db;`;
        matchedNodeId = 'api-checkout';
      } else if (queryText.toLowerCase().includes('stock') || queryText.toLowerCase().includes('admin')) {
        responseText = 'Admin API controls feature flags and triggers stock syncs via StockSyncWorker.js, affecting CognoDB Stock Graph collection.';
        cypherQuery = `MATCH (admin:API {name: "/api/v1/admin/stock-sync"})-[:ENQUEUES]->(w:Worker)-[:UPDATES]->(stock:CognoDBNode)\nRETURN admin, w, stock;`;
        matchedNodeId = 'api-admin-sync';
      } else {
        responseText = 'Evaluated architecture topology. Found 13 connected graph nodes, 12 directional dependencies across 3 microservices and CognoDB Cloud graph database.';
        cypherQuery = `MATCH (n:ArchitectureNode)-[r:DEPENDENCY]->(m)\nRETURN n, r, m LIMIT 25;`;
      }

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: responseText,
          cypherQuery: cypherQuery,
          matchedNodeId: matchedNodeId
        }
      ]);
      setIsThinking(false);
    }, 800);
  };

  return (
    <div className="flex-1 p-6 bg-slate-950 overflow-y-auto select-none flex flex-col justify-between h-full">
      {/* Header */}
      <div className="max-w-4xl mx-auto w-full mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-extrabold text-white tracking-tight">
              AI Graph Assistant & Query Generator
            </h1>
            <p className="text-sm text-slate-400">
              Query architecture dependencies using natural language or generate CognoDB Cypher graph queries.
            </p>
          </div>
        </div>

        {/* Sample Query Pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {SAMPLE_AI_QUERIES.map((sq, idx) => (
            <button
              key={idx}
              onClick={() => handleSendQuery(sq)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-cyan-300 transition-colors flex items-center gap-1.5"
            >
              <Zap className="w-3 h-3 text-cyan-400" />
              <span>{sq}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Messages Thread Container */}
      <div className="max-w-4xl mx-auto w-full flex-1 overflow-y-auto space-y-4 mb-6 pr-2">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-2xl p-4 rounded-2xl text-xs space-y-3 ${
              msg.role === 'user'
                ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/20 font-medium'
                : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none'
            }`}>
              <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>

              {msg.cypherQuery && (
                <div className="pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400 mb-1">
                    <span>Generated CognoDB Cypher Query:</span>
                  </div>
                  <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-emerald-400 overflow-x-auto">
                    {msg.cypherQuery}
                  </pre>
                </div>
              )}

              {msg.matchedNodeId && (
                <button
                  onClick={() => onHighlightNode(msg.matchedNodeId)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-medium flex items-center gap-2 transition-colors"
                >
                  <span>Highlight Node on Graph Canvas</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono animate-pulse">
            <Bot className="w-4 h-4" />
            <span>CodeGraph AI is querying CognoDB graph engine...</span>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="max-w-4xl mx-auto w-full">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendQuery();
          }}
          className="flex items-center gap-2 p-2 rounded-2xl bg-slate-900 border border-slate-800 focus-within:border-indigo-500/50 shadow-xl"
        >
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Ask AI anything about your code graph architecture..."
            className="flex-1 bg-transparent px-3 py-2 text-xs text-slate-200 placeholder-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={!queryInput.trim()}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition-all shadow-md shadow-indigo-600/30"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
