# Musaix Pro — Agentic Creative OS

Musaix Pro is a production-grade, deterministic agentic platform for audio analysis and creative workflow automation. It leverages the **Option 2 Architecture**: a hybrid Canonical Prompt Registry (Supabase) and Semantic Retrieval Index (Pinecone).

**Status: 🚀 Production-Ready | Audit: ✅ Passed**

---

## 🏛️ Core Architecture (The Contract)

This system operates under strict invariant rules to guarantee determinism:

1.  **Prompts are Assets**: They are versioned, hashed, and immutable once stored.
2.  **Supabase as Canonical Truth**: The database holds the definitive content for every prompt version.
3.  **Pinecone as Semantic Index**: Pinecone handles routing intelligence, not storage.
4.  **Responses API as Pure Inference**: LLM calls are execution-only; they do not mutate system rules.

---

## 🚀 Key Features

### 1. Digital DNA Acoustic Scanner (`/analysis`)
The crown jewel of Musaix Pro. A premium, gamified MIR (Music Information Retrieval) engine that extracts deterministic musicological data from raw audio.
- **Spectral Ingestion**: Real-time scanning animation for MP3/WAV/FLAC processing.
- **Deep Report Metrics**: Extraction of Tempo (BPM), Key Root, Energy Index, and Spectral Centroid.
- **Gamified Progression**: Earn XP and level up from *Probationary Agent* to **Spectral Architect**.
- **Acoustic Blueprints**: Instant generation of Suno AI v4.5 prompts based on extracted audio DNA.

### 2. Semantic Prompt Retrieval (`/prompts`)
No more complex `if-else` trees. User intent is embedded into a **Descriptor Envelope** and matched against the Pinecone index to find the most relevant prompt from the registry.

### 3. Deterministic Assembly & Monitoring
The `Assembler` ensures safety and transparency:
- **Exactly ONE** system prompt per call.
- **Audit Trails**: Every response includes the Canonical Hash (SHA-256) and Version Badge.
- **Similarity Scoring**: Real-time reliability metrics for semantic matches.

---

## 📦 Enhanced AI Prompt Library
Musaix Pro ships with a suite of optimized "v3" and "v2" system contracts:
- **Librosa-Style Music Analysis (v3)**: Specialist MIR technical breakdowns.
- **Suno Style Prompt Generator (v2)**: Optimized for v4.5 structural tags.
- **GPT-5.2 Model**: All inferences now leverage the `gpt-5.2-2025-12-11` model for superior musical reasoning.
- **Pinecone Reranking**: Integrated Pinecone's standalone Inference API for precision reranking of retrieved prompts.
- **Memphis Trap Lyrics Enhancer (v2)**: Locked "Ethereum" persona with Southern grit.
- **Musaix Unified Super-System (v1)**: Central orchestration core.

---

## 📂 Project Structure

```text
/vercel_pro
├── /app/analysis           # THE SCANNER: Gamified MIR Analysis Page
├── /app/prompts            # THE REGISTRY: Retrieval & Version Dashboard
├── /prompts                # Local prompt evolution (MD files)
├── /lib/prompt-system      # Core System Logic
│   ├── sync.ts             # FS -> DB -> Pinecone Sync
│   ├── retriever.ts        # Semantic Routing Flow (Pinecone Match)
│   ├── assembler.ts        # Protocol-Strict Message Packaging
│   └── inference.ts        # Pure LLM Execution Layer
├── /components             
│   ├── AnalysisZone.tsx    # High-fidelity reactive analyzer
│   └── PromptDisplay.tsx   # Premium registry card component
```

---

## 🛠️ Tech Stack & Setup

- **Framework**: Next.js 16 (Turbopack)
- **Styling**: Tailwind CSS v4 (PostCSS Optimized)
- **Animations**: Framer Motion 3D & Advanced Transitions
- **Backend**: Supabase SSR (Auth & Canonical Store)
- **Vector**: Pinecone (Semantic Index)

### Environment Configuration
```bash
OPENAI_API_KEY=...
NEXT_PUBLIC_SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
PINECONE_API_KEY=...
PINECONE_INDEX_NAME=...
```

### Sync & Run
1.  **Execute SQL**: Run `supabase/prompt_schema.sql` in your Supabase SQL editor.
2.  **Populate Registry**: `npm run sync-prompts`
3.  **Start Dev**: `npm run dev`

---

## 🎨 Design Philosophy

Musaix Pro follows a **Premium Dark-Theme** aesthetic using glassmorphism, dynamic gradients, and high-frequency visual feedback. The UI exposes the system's structure (hashes, versions, similarity) to build professional-grade trust with researchers and creative directors.

---
© 2026 Musaix Creative OS • Built for Deterministic Agents.
