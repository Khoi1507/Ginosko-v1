create extension if not exists "pgcrypto";

create table if not exists domains (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists topics (
  id uuid primary key default gen_random_uuid(),
  domain_id uuid not null references domains(id) on delete cascade,
  name text not null,
  description text,
  status text not null default 'active',
  last_accessed timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists concepts (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references topics(id) on delete cascade,
  name text not null,
  definition text,
  role text,
  level text,
  uncertainty_label text,
  created_at timestamptz not null default now()
);

create table if not exists concept_relations (
  id uuid primary key default gen_random_uuid(),
  source_concept_id uuid not null references concepts(id) on delete cascade,
  target_concept_id uuid not null references concepts(id) on delete cascade,
  relation_type text not null
);

create table if not exists mastery_states (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  concept_id uuid not null references concepts(id) on delete cascade,
  level text not null check (level in ('untested','weak','stable')),
  last_tested timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists sources (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references topics(id) on delete cascade,
  title text not null,
  author text,
  type text not null,
  url text,
  file_path text,
  raw_text text,
  status text not null default 'uploaded' check (status in ('uploaded','processing','processed','error')),
  created_at timestamptz not null default now()
);

create table if not exists comparisons (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references topics(id) on delete cascade,
  entity_a text not null,
  entity_b text not null,
  dimensions jsonb not null default '[]'::jsonb,
  generated_content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists challenges (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references topics(id) on delete cascade,
  concept_id uuid references concepts(id) on delete set null,
  type text not null check (type in ('explain_back','distinction')),
  question text not null,
  created_at timestamptz not null default now()
);

create table if not exists challenge_attempts (
  id uuid primary key default gen_random_uuid(),
  challenge_id uuid not null references challenges(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  response text not null,
  evaluation jsonb not null default '{}'::jsonb,
  score numeric,
  created_at timestamptz not null default now()
);

create table if not exists notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id uuid references topics(id) on delete set null,
  concept_id uuid references concepts(id) on delete set null,
  source_id uuid references sources(id) on delete set null,
  content jsonb not null default '{}'::jsonb,
  type text not null check (type in ('note','insight','question','framework')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id uuid not null references topics(id) on delete cascade,
  content text not null,
  status text not null default 'open' check (status in ('open','resolved')),
  resolution text,
  created_at timestamptz not null default now()
);

create table if not exists user_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  explanation_depth text,
  explanation_style text,
  challenge_level text,
  testing_frequency text
);

alter table domains enable row level security;
alter table topics enable row level security;
alter table concepts enable row level security;
alter table concept_relations enable row level security;
alter table mastery_states enable row level security;
alter table sources enable row level security;
alter table comparisons enable row level security;
alter table challenges enable row level security;
alter table challenge_attempts enable row level security;
alter table notes enable row level security;
alter table questions enable row level security;
alter table user_preferences enable row level security;

create policy "domains owner" on domains for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "topics owner" on topics for all using (
  exists (select 1 from domains d where d.id = topics.domain_id and d.user_id = auth.uid())
) with check (
  exists (select 1 from domains d where d.id = topics.domain_id and d.user_id = auth.uid())
);
create policy "concepts owner" on concepts for all using (
  exists (
    select 1 from topics t join domains d on d.id = t.domain_id
    where t.id = concepts.topic_id and d.user_id = auth.uid()
  )
) with check (
  exists (
    select 1 from topics t join domains d on d.id = t.domain_id
    where t.id = concepts.topic_id and d.user_id = auth.uid()
  )
);
create policy "concept_relations owner" on concept_relations for all using (
  exists (
    select 1 from concepts c join topics t on t.id = c.topic_id join domains d on d.id = t.domain_id
    where c.id = concept_relations.source_concept_id and d.user_id = auth.uid()
  )
);
create policy "mastery owner" on mastery_states for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "sources owner" on sources for all using (
  exists (
    select 1 from topics t join domains d on d.id = t.domain_id
    where t.id = sources.topic_id and d.user_id = auth.uid()
  )
) with check (
  exists (
    select 1 from topics t join domains d on d.id = t.domain_id
    where t.id = sources.topic_id and d.user_id = auth.uid()
  )
);
create policy "comparisons owner" on comparisons for all using (
  exists (
    select 1 from topics t join domains d on d.id = t.domain_id
    where t.id = comparisons.topic_id and d.user_id = auth.uid()
  )
) with check (
  exists (
    select 1 from topics t join domains d on d.id = t.domain_id
    where t.id = comparisons.topic_id and d.user_id = auth.uid()
  )
);
create policy "challenges owner" on challenges for all using (
  exists (
    select 1 from topics t join domains d on d.id = t.domain_id
    where t.id = challenges.topic_id and d.user_id = auth.uid()
  )
) with check (
  exists (
    select 1 from topics t join domains d on d.id = t.domain_id
    where t.id = challenges.topic_id and d.user_id = auth.uid()
  )
);
create policy "challenge attempts owner" on challenge_attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "notes owner" on notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "questions owner" on questions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "preferences owner" on user_preferences for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
