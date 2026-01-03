'use client'

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { 
  Upload, FileAudio, CheckCircle2, AlertCircle, Loader2, Sparkles, 
  Zap, Activity, Database, Shield, Cpu, Target, Layers, HardDrive,
  BarChart3, Music2, Gauge, Award, TrendingUp, Search
} from 'lucide-react';

const AnalysisZone = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'analyzing' | 'completed' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [xp, setXp] = useState(0);
  const [rank, setRank] = useState('PROBATIONARY AGENT');
  const [activeTab, setActiveTab] = useState<'summary' | 'technical' | 'spectral'>('summary');

  const controls = useAnimation();

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const simulateAnalysis = (uploadedFile: File) => {
    setFile(uploadedFile);
    setStatus('uploading');
    setXp(0);
    
    // Phase 1: Ingestion
    let currentProgress = 0;
    const uploadInterval = setInterval(() => {
      currentProgress += 4;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(uploadInterval);
        setStatus('analyzing');
        setProgress(0);
        
        // Phase 2: MIR Feature Extraction
        let analysisProgress = 0;
        const analysisInterval = setInterval(() => {
          analysisProgress += 2;
          setProgress(analysisProgress);
          setXp(prev => prev + 15);
          
          if (analysisProgress >= 100) {
            clearInterval(analysisInterval);
            setStatus('completed');
            setRank('SPECTRAL ARCHITECT');
          }
        }, 100);
      }
    }, 50);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('audio/')) {
      simulateAnalysis(droppedFile);
    } else {
      setStatus('error');
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      simulateAnalysis(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 perspective-1000">
      <div 
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`relative overflow-hidden rounded-[2.5rem] border transition-all duration-700 ${
          isDragging 
            ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_80px_-20px_rgba(59,130,246,0.4)] scale-[1.02] rotate-x-2' 
            : 'border-white/10 bg-zinc-950/60 backdrop-blur-3xl'
        }`}
      >
        {/* Realtime Particle Background (Simulated) */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(59,130,246,0.2),_transparent_70%)]" />
            <div className="absolute w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </div>

        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div 
                key="idle"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="p-24 flex flex-col items-center justify-center text-center"
              >
                <div className="relative mb-12 group cursor-pointer" onClick={() => document.getElementById('file-upload')?.click()}>
                  <div className="absolute inset-0 bg-blue-500/20 blur-[40px] rounded-full group-hover:bg-blue-500/40 transition-all duration-500 animate-pulse" />
                  <div className="relative w-32 h-32 rounded-3xl bg-zinc-900 border border-white/10 flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-2xl">
                    <Upload className="w-12 h-12 text-blue-500 group-hover:scale-125 transition-transform" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 rounded-2xl bg-zinc-800 border border-white/5 flex items-center justify-center shadow-lg">
                    <Music2 className="w-6 h-6 text-zinc-500" />
                  </div>
                </div>

                <h2 className="text-4xl font-black tracking-tight text-white mb-4">
                  Initialize <span className="text-blue-500">Spectral</span> Ingestion
                </h2>
                <p className="text-zinc-500 text-lg mb-12 max-w-lg font-medium leading-relaxed">
                  Bridge the gap between raw waveforms and deterministic intelligence. 
                  Drop your assets to begin the Librosa-v3 extraction protocol.
                </p>

                <div className="flex gap-4">
                  <button 
                    onClick={() => document.getElementById('file-upload')?.click()}
                    className="px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-zinc-200 hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] active:scale-95"
                  >
                    SELECT AUDIO BUFFER
                  </button>
                  <input id="file-upload" type="file" className="hidden" accept="audio/*" onChange={handleFileSelect} />
                </div>

                {/* Gamification Indicator */}
                <div className="mt-16 flex items-center gap-6 p-4 rounded-2xl bg-zinc-900/50 border border-white/5">
                   <div className="flex -space-x-2">
                     {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-zinc-950 bg-blue-500/20 backdrop-blur-md" />)}
                   </div>
                   <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">42 Active Agents Processing Repos</span>
                </div>
              </motion.div>
            )}

            {(status === 'uploading' || status === 'analyzing') && (
              <motion.div 
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-20 flex flex-col items-center w-full min-h-[500px] justify-center"
              >
                {/* Visualizer Ring */}
                <div className="relative w-64 h-64 mb-16 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                        <circle 
                            cx="128" cy="128" r="110" 
                            stroke="currentColor" strokeWidth="4" fill="transparent"
                            className="text-zinc-900"
                        />
                        <motion.circle 
                            cx="128" cy="128" r="110" 
                            stroke="currentColor" strokeWidth="8" fill="transparent"
                            strokeDasharray="690"
                            animate={{ strokeDashoffset: 690 - (690 * progress) / 100 }}
                            className="text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                        />
                    </svg>

                    {/* Inner Content */}
                    <div className="flex flex-col items-center animate-pulse">
                        <Cpu className="w-12 h-12 text-blue-500 mb-2" />
                        <span className="text-2xl font-black font-mono">{progress}%</span>
                        <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                            {status === 'uploading' ? 'Ingesting' : 'Computing'}
                        </span>
                    </div>

                    {/* Floating Data Nodes */}
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{ 
                                scale: [1, 1.2, 1],
                                opacity: [0.3, 1, 0.3],
                                rotate: 360
                            }}
                            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                            className="absolute w-2 h-2 rounded-full bg-blue-500"
                            style={{ 
                                top: '50%', 
                                left: '50%',
                                transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-140px)`
                            }}
                        />
                    ))}
                </div>
                
                <div className="text-center">
                    <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">
                        {status === 'uploading' ? 'Syncing with Neural Buffer' : 'Extracting Acoustic DNA'}
                    </h3>
                    <div className="flex items-center gap-4 justify-center">
                         <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5">
                            <Zap className="w-3 h-3 text-yellow-500" />
                            <span className="text-[10px] font-black font-mono text-zinc-400">XP +{xp}</span>
                         </div>
                         <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5">
                            <Activity className="w-3 h-3 text-blue-500" />
                            <span className="text-[10px] font-black font-mono text-zinc-400">LATENCY: 12ms</span>
                         </div>
                    </div>
                </div>

                <div className="mt-12 w-full max-w-2xl grid grid-cols-4 gap-4">
                    {['Spectral', 'Chromal', 'Rhythm', 'Dynamic'].map((f, i) => (
                        <div key={i} className="flex flex-col items-center">
                            <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden mb-2">
                                <motion.div 
                                    animate={{ width: progress > (i * 25) ? '100%' : '0%' }}
                                    className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                                />
                            </div>
                            <span className="text-[8px] font-black text-zinc-700 uppercase">{f}</span>
                        </div>
                    ))}
                </div>
              </motion.div>
            )}

            {status === 'completed' && (
              <motion.div 
                key="completed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full"
              >
                {/* Top Banner: Achievement Style */}
                <div className="bg-gradient-to-r from-blue-600/20 via-zinc-900 to-emerald-600/20 border-b border-white/5 p-12 flex flex-col items-center text-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="w-24 h-24 rounded-3xl bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(16,185,129,0.2)]"
                    >
                        <Award className="w-12 h-12 text-emerald-500" />
                    </motion.div>
                    
                    <h2 className="text-4xl font-black tracking-tighter text-white mb-2">SCAN COMPLETE</h2>
                    <div className="flex items-center gap-4">
                        <span className="px-4 py-1.5 rounded-full bg-zinc-800 border border-white/10 text-[10px] font-black text-blue-400 tracking-widest uppercase">
                            RANK: {rank}
                        </span>
                        <div className="h-4 w-px bg-zinc-800" />
                        <span className="text-[10px] font-mono text-zinc-500">INGESTION_TOKEN: MSX_{Math.random().toString(36).substring(7).toUpperCase()}</span>
                    </div>
                </div>

                {/* Dashboard Navigation */}
                <div className="flex bg-zinc-900/50 border-b border-white/5 overflow-x-auto no-scrollbar">
                    {[
                        { id: 'summary', label: 'Summary Report', icon: BarChart3 },
                        { id: 'technical', label: 'Technical DNA', icon: Cpu },
                        { id: 'spectral', label: 'Spectral Plot', icon: Activity }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-8 py-5 text-xs font-black uppercase tracking-widest transition-all relative ${
                                activeTab === tab.id ? 'text-white' : 'text-zinc-600 hover:text-zinc-400'
                            }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                            )}
                        </button>
                    ))}
                </div>

                <div className="p-12">
                    <AnimatePresence mode="wait">
                        {activeTab === 'summary' && (
                            <motion.div 
                                key="summary"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                            >
                                {/* Metric Cards */}
                                <ReportMetric title="Tempo (BPM)" value="136.0" sub="Memphis Bounce" icon={Gauge} color="blue" />
                                <ReportMetric title="Key Root" value="Eb Minor" sub="Aeolian Mode" icon={Music2} color="purple" />
                                <ReportMetric title="Energy Index" value="84/100" sub="High Percussive" icon={Zap} color="yellow" />
                                <ReportMetric title="Reliability" value="99.9%" sub="Verified DNA" icon={Shield} color="emerald" />

                                {/* Large Insight Card */}
                                <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-zinc-900/40 rounded-3xl border border-white/5 p-8 flex flex-col justify-between group overflow-hidden">
                                     <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <Layers className="w-48 h-48" />
                                     </div>
                                     <div className="relative z-10">
                                        <h4 className="text-xl font-bold mb-4 flex items-center gap-2 text-white/80">
                                            <Search className="w-5 h-5 text-blue-500" />
                                            Deep Intelligence Summary
                                        </h4>
                                        <p className="text-zinc-400 leading-relaxed text-sm mb-6 max-w-2xl">
                                            Spectral analysis indicates a primary percussive focus with sustained low-frequency transients typical of Southern Trap production. The harmonic content follows a dark, minor-scale progression with localized dissonance clusters in the 2-4kHz band.
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {['Southern Grit', '808 Dominant', 'Lofi Textures', 'Aggressive', '136 BPM'].map(tag => (
                                                <span key={tag} className="px-3 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10 text-[10px] font-black text-blue-500/70 uppercase">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                     </div>
                                </div>

                                {/* Suno Prompt Achievement Card */}
                                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-xl shadow-blue-900/20 group cursor-pointer hover:scale-[1.02] transition-transform">
                                    <Sparkles className="w-12 h-12 text-white mb-4 animate-pulse" />
                                    <h4 className="text-xl font-black text-white mb-2 italic">Prompt Ready</h4>
                                    <p className="text-white/70 text-xs mb-6 font-medium">Synthesized from spectral DNA hash.</p>
                                    <button className="w-full py-3 bg-white text-black text-xs font-black uppercase rounded-2xl hover:bg-zinc-100 transition-colors tracking-widest shadow-lg">
                                        GENERATE NOW
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'technical' && (
                            <motion.div 
                                key="technical"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                            >
                                <TechnicalCard title="MIR Extraction Metrics">
                                    <TechRow label="Spectral Centroid" value="2341.4 Hz" trend="+12%" />
                                    <TechRow label="Zero Crossing Rate" value="0.045" trend="Stable" />
                                    <TechRow label="RMS Energy" value="-14.2 dB" trend="-2%" />
                                    <TechRow label="Roughness Index" value="0.124" trend="Grainy" />
                                </TechnicalCard>
                                <TechnicalCard title="Harmonic Distribution">
                                    <TechRow label="C Major Match" value="12%" />
                                    <TechRow label="Eb Minor Match" value="94%" />
                                    <TechRow label="Modal Confidence" value="0.89" />
                                    <TechRow label="Tuning Dev" value="+4 cents" />
                                </TechnicalCard>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer Controls */}
                <div className="p-8 border-t border-white/5 flex justify-between items-center bg-zinc-950/40">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setStatus('idle')}
                            className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-500 text-xs font-black rounded-xl transition-all border border-white/5 uppercase"
                        >
                            De-initialize Session
                        </button>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-black rounded-xl transition-all border border-white/5 uppercase">
                            Export JSON Metadata
                        </button>
                        <button className="px-8 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-black rounded-xl shadow-lg shadow-blue-900/40 transition-all uppercase tracking-widest active:scale-95">
                            Share Blueprint
                        </button>
                    </div>
                </div>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div 
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-32 flex flex-col items-center justify-center text-center"
              >
                <div className="w-24 h-24 rounded-3xl bg-red-500/10 border-2 border-red-500/20 flex items-center justify-center mb-8">
                  <AlertCircle className="w-12 h-12 text-red-500" />
                </div>
                <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">Transmission Failed</h3>
                <p className="text-zinc-500 text-lg mb-12">Buffer received invalid architecture. Ensure the payload is a valid audio file.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="px-10 py-4 bg-zinc-800 text-white font-black rounded-2xl hover:bg-zinc-700 transition-all active:scale-95"
                >
                  RE-ESTABLISH CONNECTION
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Aesthetic Metadata Stream */}
      <div className="mt-12 overflow-hidden py-4 border-y border-white/5">
        <div className="flex items-center gap-12 whitespace-nowrap animate-infinite-scroll">
            {[...Array(10)].map((_, i) => (
                <div key={i} className="flex items-center gap-4 opacity-30 select-none">
                    <span className="text-[10px] font-mono text-blue-500">SYSTEM_LOG_{1024 + i}</span>
                    <span className="text-[10px] font-black font-mono text-zinc-400">UPTIME: 14:02:{i < 10 ? '0' + i : i}</span>
                    <span className="text-[10px] font-black font-mono text-emerald-500 uppercase tracking-widest">Spectral_Hash_Active</span>
                </div>
            ))}
        </div>
      </div>

      <style jsx>{`
        .rotate-x-2 { transform: rotateX(2deg); }
        .perspective-1000 { perspective: 1000px; }
        @keyframes infinite-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
            animation: infinite-scroll 40s linear infinite;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

const ReportMetric = ({ title, value, sub, icon: Icon, color }: any) => {
    const colors: any = {
        blue: 'text-blue-500 bg-blue-500/10 border-blue-500/20 shadow-blue-500/10',
        purple: 'text-purple-500 bg-purple-500/10 border-purple-500/20 shadow-purple-500/10',
        yellow: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20 shadow-yellow-500/10',
        emerald: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/10',
    }
    return (
        <div className="p-6 rounded-3xl bg-zinc-900/40 border border-white/5 hover:border-white/10 transition-all group relative overflow-hidden">
            <div className={`absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform`}>
                <Icon size={120} />
            </div>
            <div className="relative z-10">
                <div className={`w-10 h-10 rounded-xl mb-6 flex items-center justify-center border ${colors[color]}`}>
                    <Icon size={20} />
                </div>
                <span className="block text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">{title}</span>
                <span className="text-2xl font-black text-white block mb-0.5 tracking-tighter">{value}</span>
                <span className="text-[10px] font-medium text-zinc-500 italic">{sub}</span>
            </div>
        </div>
    )
}

const TechnicalCard = ({ title, children }: any) => (
    <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/5 shadow-2xl">
        <h4 className="text-zinc-600 text-xs font-black uppercase tracking-widest mb-8 border-b border-white/5 pb-4">{title}</h4>
        <div className="space-y-6">
            {children}
        </div>
    </div>
)

const TechRow = ({ label, value, trend }: any) => (
    <div className="flex items-center justify-between group">
        <span className="text-zinc-500 text-xs font-medium group-hover:text-zinc-300 transition-colors uppercase tracking-tight">{label}</span>
        <div className="flex items-center gap-4">
            <span className="text-white text-sm font-black font-mono">{value}</span>
            {trend && (
                <span className={`text-[8px] font-black p-1 rounded ${trend.startsWith('+') ? 'text-emerald-500 bg-emerald-500/10' : trend === 'Stable' ? 'text-blue-500 bg-blue-500/10' : 'text-zinc-700 bg-zinc-800'}`}>
                    {trend}
                </span>
            )}
        </div>
    </div>
)

export default AnalysisZone;
