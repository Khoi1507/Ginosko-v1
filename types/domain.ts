export type Topic = {
  id: string;
  name: string;
  description: string | null;
  status: string;
  last_accessed: string;
  created_at: string;
};

export type TopicOverview = {
  what_this_is: string;
  why_it_matters: string;
  main_parts: string[];
  key_concepts: string[];
  prerequisites: string[];
  related_topics: string[];
  suggested_next_concept: string;
};
