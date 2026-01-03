import { openai } from './clients';
import { retrieveBestPrompt } from './retriever';
import { assemblePromptMessages } from './assembler';

export const runAgentInference = async (intent: string, payload: string) => {
  // 1. Semantic Retrieval
  const { prompt, score } = await retrieveBestPrompt(intent);

  // 2. Strict Assembly
  const messages = assemblePromptMessages(prompt, payload);

  // 3. Pure Inference execution
  const response = await openai.chat.completions.create({
    model: "gpt-5.2-2025-12-11",
    messages: messages as any,
  });

  return {
    output: response.choices[0].message.content,
    meta: {
      prompt_id: prompt.id,
      version: prompt.version,
      hash: prompt.hash,
      similarity: score
    }
  };
};
