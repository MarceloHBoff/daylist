create table public.goals (
  "id"          text primary key default gen_random_uuid()::text,
  "description" text not null,
  "order"       integer not null default 1,
  "userId"      text not null,
  "createdAt"   timestamptz not null default now()
);

create index goals_user_id_idx on public.goals ("userId");

alter table public.goals enable row level security;

grant all on public.goals to service_role;

alter table public.tickets
  add column "goalId" text references public.goals ("id") on delete cascade on update cascade;

create index tickets_goal_id_idx on public.tickets ("goalId");

with converted as (
  select
    t."id",
    t."description",
    t."userId",
    t."createdAt",
    row_number() over (partition by t."userId" order by t."order", t."createdAt") as "order"
  from public.tickets t
  where t."type" = 'goal'
)
insert into public.goals ("id", "description", "order", "userId", "createdAt")
select "id", "description", "order", "userId", "createdAt"
from converted;

update public.tickets
set "goalId" = "id", "type" = 'task'
where "type" = 'goal';

alter table public.tickets
  drop constraint tickets_goal_check,
  drop constraint tickets_type_check,
  add constraint tickets_type_check
    check ("type" in ('task', 'event'));
