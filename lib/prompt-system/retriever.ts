import { openai, getPromptIndex, supabase, Prompt } from './clients';

export const retrieveBestPrompt = async (intent: string): Promise<{ prompt: Prompt, score: number }> => {
  // 1. Embed intent with descriptor envelope
  const embedding = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: `task: ${intent}`,
  });

  // 2. Query Pinecone
  const index = getPromptIndex();
  const result = await index.query({
    vector: embedding.data[0].embedding,
    topK: 1,
    includeMetadata: true,
  });

  if (!result.matches?.[0]) {
    throw new Error("No prompt found for the specified intent.");
  }

  const { prompt_id, version } = result.matches[0].metadata as any;

  // 3. Fetch from Supabase (Canonical Truth)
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
    score: result.matches[0].score || 0 
  };
};
