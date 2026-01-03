'use client'

import React, { useState } from 'react';

interface PromptDisplayProps {
  promptName: string;
  version: number;
  similarityScore: number;
  hash: string;
  content: string;
}

const PromptDisplay: React.FC<PromptDisplayProps> = ({
  promptName,
  version,
  similarityScore,
  hash,
  content
}) => {
  const [showPrompt, setShowPrompt] = useState(false);

  return (
    <div className="relative group overflow-hidden bg-black/40 backdrop-blur-3xl border border-white/5 rounded-2xl p-6 transition-all duration-500 hover:border-blue-500/30 hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.2)]">
      {/* Animated Gradient Border Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                {promptName.replace(/_/g, ' ')}
              </h3>
              <span className="bg-blue-500/10 text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-500/20 uppercase tracking-widest">
                v{version}
              </span>
            </div>
            <p className="text-zinc-500 text-xs font-mono lowercase">
              canonical-id: {promptName}
            </p>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-black tabular-nums bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {(similarityScore * 100).toFixed(1)}%
            </div>
            <div className="text-[10px] text-zinc-600 uppercase tracking-tighter font-bold">
              Match Reliability
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-zinc-900/50 rounded-xl p-3 border border-white/5">
            <span className="block text-[10px] text-zinc-600 uppercase mb-1 font-bold">Integrity Hash</span>
            <div className="flex items-center justify-between gap-2">
              <code className="text-zinc-400 text-xs truncate max-w-[120px] font-mono">
                {hash}
              </code>
              <button 
                onClick={() => navigator.clipboard.writeText(hash)}
                className="text-zinc-700 hover:text-white transition-colors"
                title="Copy Hash"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                </svg>
              </button>
            </div>
          </div>
          <div className="bg-zinc-900/50 rounded-xl p-3 border border-white/5">
            <span className="block text-[10px] text-zinc-600 uppercase mb-1 font-bold">Protocol</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] animate-pulse" />
              <span className="text-zinc-400 text-xs font-mono">RETRIEVAL-V2.1</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => setShowPrompt(!showPrompt)}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-300 text-xs font-bold rounded-lg border border-white/5 transition-all active:scale-[0.98]"
          >
            {showPrompt ? 'Hide System Contract' : 'View System Contract'}
            <svg className={`w-4 h-4 transition-transform duration-300 ${showPrompt ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showPrompt && (
            <div className="relative overflow-hidden bg-black/60 rounded-xl border border-white/5 p-4 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="absolute top-0 right-0 p-2 opacity-20 select-none pointer-events-none italic text-[40px] font-black text-white/5 leading-none">
                002
              </div>
              <pre className="text-zinc-400 text-xs font-mono leading-relaxed whitespace-pre-wrap max-h-[300px] overflow-y-auto custom-scrollbar">
                {content}
              </pre>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-2 text-[9px] font-black tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-emerald-500/70">
              <div className="w-1 h-1 rounded-full bg-current" />
              Supabase
            </div>
            <div className="flex items-center gap-1 text-blue-500/70">
              <div className="w-1 h-1 rounded-full bg-current" />
              Pinecone
            </div>
            <div className="flex items-center gap-1 text-purple-500/70">
              <div className="w-1 h-1 rounded-full bg-current" />
              Inference
            </div>
          </div>
          <div className="text-zinc-700">Determination Hash Validated</div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default PromptDisplay;
