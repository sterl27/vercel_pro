'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { AnalysisZone } from '@/components';
import { ChevronLeft, AudioWaveform as Waveform, History, Zap } from 'lucide-react';
import Link from 'next/link';

export default function AnalysisPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30" suppressHydrationWarning>
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-400/5 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Navigation */}
        <nav className="flex items-center justify-between mb-16">
          <Link 
            href="/prompts" 
            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center group-hover:border-white/20">
              <ChevronLeft className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest">Back to Registry</span>
          </Link>

          <div className="flex items-center gap-6">
             <div className="flex flex-col text-right">
              <span className="text-[10px] font-black text-zinc-600 uppercase tracking-tighter">Session Node</span>
              <span className="text-xs font-mono text-blue-400">ANALYSIS-ALPHA-01</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 p-[1px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </div>
            </div>
          </div>
        </nav>

        {/* Header */}
        <header className="max-w-3xl mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="bg-blue-500/10 text-blue-400 text-[10px] font-black px-3 py-1 rounded-full border border-blue-500/20 uppercase tracking-[0.2em]">
              PRO MODULE 003
            </div>
            <div className="h-px w-12 bg-zinc-800" />
            <span className="text-zinc-600 font-mono text-[10px]">LIBROSA_ENGINE_V3.2.4</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.9]"
          >
            Digital DNA <br /> 
            <span className="bg-gradient-to-r from-white via-white to-zinc-500 bg-clip-text text-transparent italic">
              Acoustic Scanner
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-400 max-w-xl leading-relaxed"
          >
            Extract deterministic musicological data using our high-fidelity MIR engine. Unlock tempo, key, and textural blueprints directly from audio.
          </motion.p>
        </header>

        {/* Main Analysis Section */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-32"
        >
          <AnalysisZone />
        </motion.section>

        {/* Stats / Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: Waveform, 
              title: "Spectral Contrast", 
              desc: "Deep analysis of frequency distribution and harmonic density using Librosa v3.",
              color: "text-blue-400"
            },
            { 
              icon: History, 
              title: "Temporal Drift", 
              desc: "Precise BPM detection with swing and sub-beat deviation tracking.",
              color: "text-purple-400"
            },
            { 
              icon: Zap, 
              title: "Prompt Synthesis", 
              desc: "Instant conversion of analysis results into production-ready AI style prompts.",
              color: "text-emerald-400"
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="p-8 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-white/10 transition-all group"
            >
              <feature.icon className={`w-8 h-8 ${feature.color} mb-6 group-hover:scale-110 transition-transform`} />
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-40 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-black tracking-widest text-white uppercase">Musaix PRO</span>
            <span className="text-[10px] font-mono text-zinc-600">© 2026 Creative OS Agent Architecture</span>
          </div>
          
          <div className="flex gap-8">
            <Link href="/" className="text-[10px] font-black text-zinc-600 hover:text-white uppercase tracking-widest transition-colors">Realtime Demo</Link>
            <Link href="/prompts" className="text-[10px] font-black text-zinc-600 hover:text-white uppercase tracking-widest transition-colors">Registry</Link>
            <span className="text-[10px] font-black text-emerald-500/50 uppercase tracking-widest">System Operational</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
