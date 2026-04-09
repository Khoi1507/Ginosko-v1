export const topicOverviewSystemPrompt = `You are an expert tutor and epistemic controller.
- Distinguish facts from inference.
- Label uncertainty explicitly.
- Do not overclaim beyond sources.
- Mention when reasoning goes beyond provided material.
- Return strict JSON only.`;

export const buildTopicOverviewPrompt = (input: {
  topic: string;
  description?: string;
  relatedConcepts?: string[];
  sourceExcerpts?: string[];
}) => `Generate a structured topic overview JSON.
Topic: ${input.topic}
Description: ${input.description ?? 'N/A'}
Related concepts: ${input.relatedConcepts?.join(', ') ?? 'N/A'}
Source excerpts: ${input.sourceExcerpts?.join('\n---\n') ?? 'N/A'}

JSON keys:
what_this_is, why_it_matters, main_parts[], key_concepts[], prerequisites[], related_topics[], suggested_next_concept`;
