import OpenAI from 'openai';
import { topicOverviewSchema } from '@/types/ai';
import { buildTopicOverviewPrompt, topicOverviewSystemPrompt } from './prompts/topic-overview';

export async function generateTopicOverview(input: {
  topic: string;
  description?: string;
  relatedConcepts?: string[];
}) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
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

  const client = new OpenAI({ apiKey });
  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: topicOverviewSystemPrompt },
      { role: 'user', content: buildTopicOverviewPrompt(input) }
    ]
  });

  const json = JSON.parse(completion.choices[0]?.message?.content ?? '{}');
  return topicOverviewSchema.parse(json);
}
