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
  setup         text    not null default '' check (char_length(setup) <= 3000),
  how_to_play   text    not null check (char_length(how_to_play) between 1 and 3000),
  win_condition text    not null check (char_length(win_condition) between 1 and 3000),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  check (players_min <= players_max)
);

-- 1-1) 그림 주소 (앱 안 그림 '/illustrations/..' 또는 업로드한 https 주소)
alter table public.games
  add column if not exists cover_url   text check (cover_url   is null or (char_length(cover_url)   <= 500 and (cover_url   like '/%' or cover_url   like 'https://%'))),
  add column if not exists setup_image text check (setup_image is null or (char_length(setup_image) <= 500 and (setup_image like '/%' or setup_image like 'https://%'))),
  add column if not exists play_image  text check (play_image  is null or (char_length(play_image)  <= 500 and (play_image  like '/%' or play_image  like 'https://%'))),
  add column if not exists win_image   text check (win_image   is null or (char_length(win_image)   <= 500 and (win_image   like '/%' or win_image   like 'https://%')));

-- 1-1b) 자세한 룰 칸 (게임 목표 · 특수 규칙 · 팁 · 한 판 예시)
alter table public.games
  add column if not exists goal          text not null default '' check (char_length(goal) <= 300),
  add column if not exists special_rules text not null default '' check (char_length(special_rules) <= 3000),
  add column if not exists tips          text not null default '' check (char_length(tips) <= 2000),
  add column if not exists example_play  text not null default '' check (char_length(example_play) <= 2000);
-- (기존 setup · how_to_play · win_condition 길이 제한은 3000자로 늘렸다)

-- 1-2) 사진 저장소: 누구나 보기 · 'uploads/' 폴더에 이미지(2MB 이하)만 올리기, 수정 · 삭제는 막음
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('game-images', 'game-images', true, 2097152, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "game_images_read" on storage.objects;
drop policy if exists "game_images_upload" on storage.objects;
create policy "game_images_read" on storage.objects for select using (bucket_id = 'game-images');
create policy "game_images_upload" on storage.objects for insert with check (bucket_id = 'game-images' and (storage.foldername(name))[1] = 'uploads');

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

-- ---------- 점수 기록 ----------
create table if not exists public.score_records (
  id bigint generated always as identity primary key,
  game_id bigint not null references public.games(id) on delete cascade,
  game_title text not null check (char_length(game_title) between 1 and 60),
  mode text not null check (mode in ('winnerTakes','sheet','rounds','tally')),
  players jsonb not null check (jsonb_typeof(players) = 'array' and jsonb_array_length(players) between 1 and 12),
  winner text not null default '' check (char_length(winner) <= 60),
  memo text not null default '' check (char_length(memo) <= 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists score_records_game_idx on public.score_records (game_id, created_at desc);
alter table public.score_records enable row level security;
create policy "records read" on public.score_records for select to anon, authenticated using (true);
create policy "records insert" on public.score_records for insert to anon, authenticated with check (true);
create policy "records update" on public.score_records for update to anon, authenticated using (true) with check (true);
create policy "records delete" on public.score_records for delete to anon, authenticated using (true);
