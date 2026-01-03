import { Prompt } from './clients';

export const assemblePromptMessages = (prompt: Prompt, userInput: string) => {
  // Invariant rules:
  // - Exactly one system prompt
  // - User input last
  // - No concatenation hacks
  
  return [
    { role: prompt.role, content: prompt.content },
    { role: "user", content: userInput }
  ];
};
