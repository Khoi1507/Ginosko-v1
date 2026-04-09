import OpenAI from 'openai';
import { topicOverviewSchema } from '@/types/ai';
import { buildTopicOverviewPrompt, topicOverviewSystemPrompt } from './prompts/topic-overview';
import { env } from '@/lib/config/env';

export async function generateTopicOverview(input: {
  topic: string;
  description?: string;
  relatedConcepts?: string[];
}) {
  if (!env.OPENAI_API_KEY) {
    return {
      what_this_is: `${input.topic} is a topic under active study.`,
      why_it_matters: 'Understanding this topic improves structured reasoning and transfer to related domains.',
      main_parts: ['Core definition', 'Primary components', 'Common applications'],
      key_concepts: input.relatedConcepts?.length ? input.relatedConcepts : ['Foundational concept', 'Method', 'Tradeoff'],
      prerequisites: ['Basic terminology', 'Context in the broader domain'],
      related_topics: ['Adjacent framework', 'Historical background'],
      suggested_next_concept: 'Primary mechanism'
    };
  }

  const client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  const completion = await client.chat.completions.create({
    model: env.OPENAI_MODEL,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: topicOverviewSystemPrompt },
      { role: 'user', content: buildTopicOverviewPrompt(input) }
    ]
  });

  const json = JSON.parse(completion.choices[0]?.message?.content ?? '{}');
  return topicOverviewSchema.parse(json);
}
