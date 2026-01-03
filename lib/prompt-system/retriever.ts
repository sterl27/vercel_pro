import { openai, pinecone, getPromptIndex, supabase, Prompt } from './clients';

export const retrieveBestPrompt = async (intent: string): Promise<{ prompt: Prompt, score: number }> => {
  // 1. Embed intent with descriptor envelope
  const embedding = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: `task: ${intent}`,
  });

  // 2. Query Pinecone (Broad Search)
  const index = getPromptIndex();
  const searchResult = await index.query({
    vector: embedding.data[0].embedding,
    topK: 5,
    includeMetadata: true,
  });

  if (!searchResult.matches || searchResult.matches.length === 0) {
    throw new Error("No prompt found for the specified intent.");
  }

  // 3. Pinecone Inference Reranking (Precision Rerank)
  const candidates = searchResult.matches.map(m => ({
    id: (m.metadata as any).prompt_id,
    version: (m.metadata as any).version,
    text: (m.metadata as any).category + " " + (m.metadata as any).prompt_id,
    score: m.score || 0
  }));

  // Perform Reranking using Pinecone Inference API
  const rerankResult = await (pinecone as any).inference.rerank({
    model: 'bge-reranker-v2-m3',
    query: intent,
    documents: candidates.map(c => c.text),
    topN: 1,
    returnDocuments: true
  });

  const bestMatch = rerankResult.data[0];
  const bestCandidate = candidates[bestMatch.index];
  const { id: prompt_id, version } = bestCandidate;

  // 4. Fetch from Supabase (Canonical Truth)
  const { data: prompt, error } = await supabase
    .from("prompts")
    .select("*")
    .eq("id", prompt_id)
    .eq("version", version)
    .single();

  if (error || !prompt) {
    throw new Error(`Canonical prompt ${prompt_id} v${version} not found in Supabase.`);
  }

  return { 
    prompt: prompt as Prompt, 
    score: searchResult.matches[bestMatch.index].score || 0 
  };
};
