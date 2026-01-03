import { createClient } from '@supabase/supabase-js';
import OpenAI from 'openai';
import { Pinecone } from '@pinecone-database/pinecone';

// Using server-side env variables (Next.js context)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY!,
});

export const getPromptIndex = () => pinecone.index(process.env.PINECONE_INDEX_NAME!);

export interface Prompt {
  id: string;
  name: string;
  category: string;
  version: number;
  role: 'system' | 'developer';
  content: string;
  hash: string;
  tags: string[];
  active: boolean;
  created_at?: string;
}
