import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSupabaseClient } from '@/lib/supabase/client';
import { createTopic } from '@/lib/state/mock-topics';

const schema = z.object({
  name: z.string().min(2),
  description: z.string().optional()
});

export async function POST(req: NextRequest) {
  try {
    const body = schema.parse(await req.json());
    const supabase = getSupabaseClient();

    if (supabase) {
      const { data, error } = await supabase
        .from('topics')
        .insert({ name: body.name, description: body.description ?? null, status: 'active', last_accessed: new Date().toISOString() })
        .select('*')
        .single();
      if (error) throw error;
      return NextResponse.json(data);
    }

    const mock = await createTopic(body.name, body.description);
    return NextResponse.json(mock);
  } catch (error) {
    return NextResponse.json({ error: 'Topic creation failed', detail: String(error) }, { status: 400 });
  }
}
