alter table public.tickets
  add column "type"            text not null default 'task',
  add column "durationMinutes" integer,
  add column "googleEventId"   text,
  add constraint tickets_type_check
    check ("type" in ('task', 'event', 'goal')),
  add constraint tickets_event_check
    check ("type" <> 'event' or ("date" is not null and "durationMinutes" > 0)),
  add constraint tickets_goal_check
    check ("type" <> 'goal' or "date" is null);

create index tickets_user_id_type_idx on public.tickets ("userId", "type");

create table public.achievements (
  "id"          text primary key default gen_random_uuid()::text,
  "description" text not null,
  "done"        boolean not null default false,
  "doneAt"      timestamptz,
  "order"       integer not null default 1,
  "userId"      text not null,
  "createdAt"   timestamptz not null default now()
);

create table public.shopping_items (
  "id"          text primary key default gen_random_uuid()::text,
  "description" text not null,
  "imageUrl"    text,
  "links"       jsonb not null default '[]'::jsonb,
  "purchased"   boolean not null default false,
  "order"       integer not null default 1,
  "userId"      text not null,
  "createdAt"   timestamptz not null default now()
);

create index achievements_user_id_idx on public.achievements ("userId");
create index shopping_items_user_id_idx on public.shopping_items ("userId");

alter table public.achievements enable row level security;
alter table public.shopping_items enable row level security;

grant all on public.achievements, public.shopping_items to service_role;
