import { Topic } from '@/types/domain';

let topics: Topic[] = [];

export const listTopics = async () => topics;

export const createTopic = async (name: string, description?: string): Promise<Topic> => {
  const topic: Topic = {
    id: crypto.randomUUID(),
    name,
    description: description ?? null,
    status: 'active',
    last_accessed: new Date().toISOString(),
    created_at: new Date().toISOString()
  };
  topics = [topic, ...topics];
  return topic;
};
