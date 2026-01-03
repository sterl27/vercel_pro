'use client'

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  AudioWaveform as Waveform, 
  Terminal, 
  ShieldCheck, 
  Zap, 
  ChevronRight,
  Database,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30 overflow-hidden" suppressHydrationWarning>
      {/* Background Cinematic Glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[30%] left-[40%] w-[20%] h-[20%] bg-cyan-400/5 blur-[100px] rounded-full" />
      </div>

      {/* Grid Pattern */}
      <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03] pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-20 container mx-auto px-8 py-10 flex items-center justify-between">
        <div className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 p-2 shadow-[0_0_25px_rgba(59,130,246,0.3)] group-hover:scale-110 transition-all duration-500">
            <Waveform className="w-full h-full text-white" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-widest uppercase italic">
            Musaix<span className="text-blue-500">PRO</span>
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-12 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
          <Link href="/analysis" className="hover:text-white transition-colors">Analysis core</Link>
          <Link href="/prompts" className="hover:text-white transition-colors">Asset registry</Link>
          <div className="h-4 w-px bg-zinc-800" />
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-zinc-600">V1.5.2 Deploy Active</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 container mx-auto px-8 pt-20 pb-40 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-12"
        >
          <Zap className="w-4 h-4 text-blue-500" />
          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-300">The Ultimate Agentic Creative OS</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-7xl md:text-9xl font-black tracking-tighter mb-10 leading-[0.85]"
        >
          ORCHESTRATE <br />
          <span className="bg-gradient-to-r from-blue-500 via-white to-purple-500 bg-clip-text text-transparent italic">
           AUDIO INTELLIGENCE
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-16"
        >
          Deterministic MIR extraction, semantic prompt retrieval, and agentic assembly—all locked in a high-fidelity creative framework.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <Link 
            href="/analysis"
            className="group relative px-12 py-5 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl overflow-hidden hover:scale-105 transition-all active:scale-95"
          >
            <span className="relative z-10">Initialize Scanner</span>
            <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 transition-opacity" />
          </Link>

          <Link 
            href="/prompts"
            className="group px-12 py-5 bg-zinc-900/50 text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl border border-white/10 hover:border-white/30 transition-all flex items-center gap-3"
          >
            Browse Registry
            <ChevronRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Feature Grid */}
      <section className="relative z-10 container mx-auto px-8 py-40 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              icon: Cpu,
              title: "Librosa-v3 Core",
              desc: "Professional musicological analysis at the spectral level. Extract tempo, harmonics, and energy with high-fidelity determinism.",
              link: "/analysis"
            },
            {
              icon: Database,
              title: "Semantic Registry",
              desc: "Prompts are versioned assets. Retrieve system contracts using natural intent matching powered by Pinecone vectors.",
              link: "/prompts"
            },
            {
              icon: ShieldCheck,
              title: "Hash Integrity",
              desc: "Every inference is validated against a SHA-256 canonical hash, ensuring absolute structural safety across the agentic layer.",
              link: "/prompts"
            }
          ].map((feature, i) => (
            <div key={i} className="group p-10 rounded-[2.5rem] bg-zinc-950/40 border border-white/5 hover:border-blue-500/20 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <feature.icon className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-2xl font-black mb-4">{feature.title}</h3>
              <p className="text-zinc-500 leading-relaxed mb-8 text-sm">{feature.desc}</p>
              <Link href={feature.link} className="inline-flex items-center gap-2 text-[10px] font-black uppercase text-blue-500 tracking-widest hover:gap-4 transition-all">
                Enter Node <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Spec Band */}
      <div className="relative z-10 bg-zinc-950/80 backdrop-blur-3xl border-y border-white/5 py-10 overflow-hidden">
        <div className="flex items-center gap-20 animate-infinite-scroll whitespace-nowrap opacity-20 select-none">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="text-xs font-mono font-black uppercase tracking-[0.3em]">Next.js 16 Alpha</span>
              <span className="text-xs font-mono font-black uppercase tracking-[0.3em]">Turbopack-Core</span>
              <span className="text-xs font-mono font-black uppercase tracking-[0.3em]">Supabase-Realtime</span>
              <span className="text-xs font-mono font-black uppercase tracking-[0.3em]">Pinecone-Vector-V2</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 container mx-auto px-8 py-20 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex flex-col gap-2">
            <span className="text-2xl font-black italic uppercase tracking-widest">Musaix<span className="text-blue-500">PRO</span></span>
            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest leading-loose">
              Creative Operating System <br />
              Deterministic Inference Layer v1.5.0
            </span>
        </div>

        <div className="flex gap-12 text-[10px] font-black uppercase tracking-widest text-zinc-500">
           <a href="#" className="hover:text-blue-500 transition-colors">Documentation</a>
           <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
           <a href="#" className="hover:text-blue-500 transition-colors">Terminals</a>
           <span className="text-emerald-500/50">System: Operational_01</span>
        </div>
      </footer>

      <style jsx>{`
        @keyframes infinite-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
            animation: infinite-scroll 60s linear infinite;
        }
      `}</style>
    </main>
  );
}
