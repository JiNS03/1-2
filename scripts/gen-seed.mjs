// src/lib/seedGames.js → supabase/seed.sql (예시 데이터 INSERT문 생성)
import { writeFileSync } from "node:fs";
import { SEED_GAMES } from "../src/lib/seedGames.js";

const q = (v) => (typeof v === "number" ? v : `'${String(v).replaceAll("'", "''")}'`);
const cols = ["title", "summary", "category", "difficulty", "players_min", "players_max", "play_time", "setup", "how_to_play", "win_condition"];
const rows = SEED_GAMES.map(
  (g) =>
    `  (${[g.title, g.summary, g.category, g.difficulty, g.playersMin, g.playersMax, g.playTime, g.setup, g.howToPlay, g.winCondition]
      .map(q)
      .join(", ")})`,
);

writeFileSync(
  new URL("../supabase/seed.sql", import.meta.url),
  `-- 예시 데이터 (scripts/gen-seed.mjs로 생성). schema.sql 실행 후 한 번만 실행하세요.\ninsert into public.games (${cols.join(", ")}) values\n${rows.join(",\n")};\n`,
);
console.log(`seed.sql: ${rows.length} rows`);
