alter table public.goals
  add column "isAchievement" boolean not null default false;

drop table public.achievements;
