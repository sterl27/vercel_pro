import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { supabase, openai, getPromptIndex } from './clients';

const PROMPTS_ROOT = path.join(process.cwd(), 'prompts');

const computeHash = (content: string) => 
  crypto.createHash('sha256').update(content).digest('hex');

export const syncAllPrompts = async () => {
  console.log("🛠️ Starting Canonical Sync [FS -> Supabase -> Pinecone]...");

  const categories = fs.readdirSync(PROMPTS_ROOT);

  for (const category of categories) {
    const catPath = path.join(PROMPTS_ROOT, category);
    if (!fs.statSync(catPath).isDirectory()) continue;

    const files = fs.readdirSync(catPath).filter(f => f.endsWith('.md'));

    for (const file of files) {
      const content = fs.readFileSync(path.join(catPath, file), 'utf8');
      const filename = path.parse(file).name;
      
      const [name, versionPart] = filename.split('_v');
      const version = parseInt(versionPart) || 1;
      const hash = computeHash(content);

      const promptData = {
        id: name,
        name,
        category,
        version,
        role: 'system',
        content,
        hash,
        tags: [category],
        active: true
      };

      // 1. Supabase (Canonical Truth)
      const { error } = await supabase.from('prompts').upsert(promptData);
      if (error) {
        console.error(`❌ DB Error [${filename}]:`, error.message);
        continue;
      }

      // 2. Pinecone (Routing Index)
      const descriptor = `category: ${category}\ntask: ${name.replace(/_/g, ' ')}\nprompt: ${content.substring(0, 1000)}`;
      const emb = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: descriptor,
      });

      await getPromptIndex().upsert([{
        id: `${name}_v${version}`,
        values: emb.data[0].embedding,
        metadata: { prompt_id: name, version, category }
      }]);

      console.log(`✅ Synced: ${filename} [${hash.substring(0, 8)}]`);
    }
  }
};

if (require.main === module || !require.main) {
  syncAllPrompts()
    .then(() => console.log('🏁 Sync complete.'))
    .catch(err => {
      console.error('🔥 Sync failed:', err);
      process.exit(1);
    });
}
