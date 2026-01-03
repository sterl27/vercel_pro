'use client'

import React, { useState, useEffect } from 'react'
import PromptDisplay from '@/components/PromptDisplay'

export default function PromptsRegistryPage() {
  const [activeTab, setActiveTab] = useState('registry')
  const [mounted, setMounted] = useState(false)

  // Demo Data for display
  const [prompts] = useState([
    {
      promptName: 'librosa_analysis_v3',
      version: 3,
      similarityScore: 0.992,
      hash: 'sha256:8f2a...d3e4',
      category: 'MUSIC_ANALYSIS',
      content: `# Librosa-Style Music Analysis (v3)\n\nYou are a professional Music Information Retrieval (MIR) specialist...`
    },
    {
      promptName: 'suno_prompt_generator_v2',
      version: 2,
      similarityScore: 0.988,
      hash: 'sha256:4b1d...c9a0',
      category: 'GENERATION',
      content: `# Suno AI Style Prompt Generator (v2)\n\nYou are an expert Suno AI Music Style Prompt Generator...`
    },
    {
      promptName: 'rap_lyrics_enhancer_v2',
      version: 2,
      similarityScore: 0.975,
      hash: 'sha256:3e5f...b2c1',
      category: 'LYRICS',
      content: `# Memphis Trap Lyrics Enhancer (v2)\n\nYou are a Memphis Trap Lyrics Enhancement Specialist...`
    },
    {
      promptName: 'musaix_unified_v1',
      version: 1,
      similarityScore: 0.999,
      hash: 'sha256:1a2b...9z8y',
      category: 'CORE',
      content: `# Musaix Unified Music Production AI (v1)\n\nYou are Musaix, an advanced multi-modal music production AI...`
    }
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-400 font-sans selection:bg-blue-500/30 selection:text-white" suppressHydrationWarning>
      {/* Dynamic Background Noise/Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url('https://grainy-gradients.vercel.app/noise.svg')` }} />
      </div>

      <div className="relative z-10 flex">
        {/* Sidebar */}
        <nav className="w-64 border-r border-white/5 h-screen bg-black/20 backdrop-blur-3xl sticky top-0 p-6 flex flex-col">
          <div className="mb-12 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 p-1.5 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              <svg className="w-full h-full text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-black text-white tracking-tighter italic uppercase">Musaix<span className="text-blue-500">PRO</span></h1>
          </div>

          <div className="space-y-1">
            {[
              { id: 'registry', label: 'Prompt Registry', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
              { id: 'routing', label: 'Semantic Routing', icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4' },
              { id: 'logs', label: 'Inference Logs', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
              { id: 'settings', label: 'Registry Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' }
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === item.id ? 'bg-blue-600/10 text-white border border-blue-500/20' : 'hover:bg-white/5 border border-transparent'}`}
              >
                <svg className={`w-5 h-5 ${activeTab === item.id ? 'text-blue-500' : 'text-zinc-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-auto pt-6 border-t border-white/5">
            <div className="bg-zinc-900/40 rounded-2xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Service Status</span>
              </div>
              <p className="text-[10px] lowercase text-zinc-600 font-mono">
                node: us-east-1.musaix.io<br/>
                latency: 24ms
              </p>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-12 max-w-6xl mx-auto">
          <header className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black uppercase bg-white/5 text-zinc-500 px-2 py-0.5 rounded tracking-widest">Asset Management</span>
                <span className="text-zinc-800 font-black">•</span>
                <span className="text-[10px] font-black uppercase text-blue-500 tracking-widest">Active Stack</span>
              </div>
              <h2 className="text-4xl font-black text-white tracking-tighter">Canonical Registry</h2>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-zinc-900/50 border border-white/5 px-4 py-2 rounded-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Alic3x" alt="Avatar" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white leading-none mb-1">Alic3X Admin</div>
                  <div className="text-[9px] font-mono text-zinc-500">SUPER_USER_AUTH</div>
                </div>
              </div>
              <button className="bg-white text-black hover:bg-zinc-200 px-6 py-2.5 rounded-xl text-sm font-black transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95">
                New Prompt
              </button>
            </div>
          </header>

          {/* Stats Grid */}
          <section className="grid grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Active Prompts', value: '12', color: 'blue' },
              { label: 'Avg Matching', value: '94.2%', color: 'emerald' },
              { label: 'Total Inferences', value: '1.2k', color: 'purple' },
              { label: 'Failure Rate', value: '0.04%', color: 'rose' }
            ].map((stat, i) => (
              <div key={i} className="bg-zinc-900/20 backdrop-blur-sm border border-white/5 rounded-2xl p-5 hover:bg-zinc-900/40 transition-colors group">
                <div className="text-[10px] font-black uppercase text-zinc-600 tracking-widest mb-2 group-hover:text-zinc-400 transition-colors">{stat.label}</div>
                <div className={`text-2xl font-black tracking-tight text-white group-hover:text-${stat.color}-400 transition-colors`}>{stat.value}</div>
              </div>
            ))}
          </section>

          {/* Prompt List */}
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                Registry Assets 
                <span className="bg-zinc-900 text-zinc-500 text-[10px] px-2 py-1 rounded-md font-mono">{prompts.length} entries</span>
              </h3>
              <div className="flex gap-2">
                <button className="p-2 border border-white/5 rounded-lg hover:bg-white/5 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                  </svg>
                </button>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search registry..." 
                    className="bg-zinc-900/50 border border-white/5 rounded-lg px-8 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-64"
                  />
                  <svg className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="grid gap-6">
              {prompts.map((prompt, i) => (
                <div key={i} className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${i * 100}ms` }}>
                  <PromptDisplay {...prompt} />
                </div>
              ))}
            </div>
          </section>

          {/* Footer Area */}
          <footer className="mt-24 pt-8 border-t border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-800 flex items-center justify-between">
            <div>Musaix OS Protocol • v2026.1.0</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-blue-500 transition-colors">Documentation</a>
              <a href="#" className="hover:text-blue-500 transition-colors">API Keys</a>
              <a href="#" className="hover:text-blue-500 transition-colors">Security</a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
