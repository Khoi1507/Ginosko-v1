import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateTopicOverview } from '@/lib/ai/client';

const inputSchema = z.object({
  topic: z.string().min(1),
  description: z.string().optional(),
  relatedConcepts: z.array(z.string()).optional()
});

export async function POST(req: NextRequest) {
  try {
    const input = inputSchema.parse(await req.json());
    const overview = await generateTopicOverview(input);
    return NextResponse.json(overview);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate overview', detail: String(error) }, { status: 400 });
  }
}
