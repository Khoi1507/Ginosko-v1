import { redirect } from 'next/navigation';

export default function WorkspaceTopicPage({ params }: { params: { topicId: string } }) {
  redirect(`/workspace/${params.topicId}/understand`);
}
