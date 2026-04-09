import { z } from 'zod';

export const topicOverviewSchema = z.object({
  what_this_is: z.string(),
  why_it_matters: z.string(),
  main_parts: z.array(z.string()),
  key_concepts: z.array(z.string()),
  prerequisites: z.array(z.string()),
  related_topics: z.array(z.string()),
  suggested_next_concept: z.string()
});

export type TopicOverviewOutput = z.infer<typeof topicOverviewSchema>;
