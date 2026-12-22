-- 룰북: Supabase SQL Editor에 붙여 넣고 실행하세요.
-- 1) 테이블
create table if not exists public.games (
  id            bigint generated always as identity primary key,
  title         text    not null check (char_length(title) between 1 and 40),
  summary       text    not null check (char_length(summary) between 1 and 80),
  category      text    not null,
  difficulty    text    not null check (difficulty in ('easy', 'normal', 'hard')),
  players_min   int     not null check (players_min between 1 and 20),
  players_max   int     not null check (players_max between 1 and 20),
  play_time     int     not null check (play_time between 1 and 600),
  setup         text    not null default '' check (char_length(setup) <= 2000),
  how_to_play   text    not null check (char_length(how_to_play) between 1 and 2000),
  win_condition text    not null check (char_length(win_condition) between 1 and 2000),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  check (players_min <= players_max)
);

-- 2) 권한: 로그인 없이 누구나 읽기 · 쓰기 (과제 범위. 실제 서비스라면 Auth + 작성자 기준 정책 필요)
alter table public.games enable row level security;

drop policy if exists "games_select" on public.games;
drop policy if exists "games_insert" on public.games;
drop policy if exists "games_update" on public.games;
drop policy if exists "games_delete" on public.games;

create policy "games_select" on public.games for select using (true);
create policy "games_insert" on public.games for insert with check (true);
create policy "games_update" on public.games for update using (true) with check (true);
create policy "games_delete" on public.games for delete using (true);
