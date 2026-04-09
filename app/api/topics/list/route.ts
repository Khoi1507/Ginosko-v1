import { NextResponse } from 'next/server';
import { getSupabaseClient } from '@/lib/supabase/client';
import { listTopics } from '@/lib/state/mock-topics';

export async function GET() {
  try {
    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from('topics')
        .select('id,name,description,status,last_accessed,created_at')
        .order('last_accessed', { ascending: false });
      if (error) throw error;
      return NextResponse.json(data ?? []);
    }

    const mock = await listTopics();
    return NextResponse.json(mock);
  } catch (error) {
    return NextResponse.json({ error: 'Topic listing failed', detail: String(error) }, { status: 400 });
  }
}
