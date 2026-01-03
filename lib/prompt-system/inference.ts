import { openai } from './clients';
import { retrieveBestPrompt } from './retriever';
import { assemblePromptMessages } from './assembler';

export const runAgentInference = async (intent: string, payload: string) => {
  // 1. Semantic Retrieval
  const { prompt, score } = await retrieveBestPrompt(intent);

  // 2. Strict Assembly
  const messages = assemblePromptMessages(prompt, payload);

  // 3. Pure Inference execution
  const response = await (openai as any).responses.create({
    model: "gpt-4o",
    input: messages,
  });

  return {
    output: response,
    meta: {
      prompt_id: prompt.id,
      version: prompt.version,
      hash: prompt.hash,
      similarity: score
    }
  };
};
