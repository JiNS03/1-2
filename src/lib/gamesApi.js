import { supabase } from "./supabase.js";
import { SEED_GAMES } from "./seedGames.js";

/**
 * 게임 데이터 CRUD
 * 화면과 훅은 이 함수들만 부르고, 저장소가 Supabase인지 임시 메모리인지 모른다.
 * DB 컬럼은 snake_case, 앱 안에서는 camelCase를 쓴다.
 */
const TABLE = "games";
const BUCKET = "game-images";

export const toGame = (row) => ({
  id: row.id,
  title: row.title,
  summary: row.summary,
  category: row.category,
  difficulty: row.difficulty,
  playersMin: row.players_min,
  playersMax: row.players_max,
  playTime: row.play_time,
  setup: row.setup ?? "",
  howToPlay: row.how_to_play,
  winCondition: row.win_condition,
  goal: row.goal ?? "",
  specialRules: row.special_rules ?? "",
  tips: row.tips ?? "",
  examplePlay: row.example_play ?? "",
  coverUrl: row.cover_url ?? "",
  setupImage: row.setup_image ?? "",
  playImage: row.play_image ?? "",
  winImage: row.win_image ?? "",
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export const toRow = (game) => ({
  title: game.title,
  summary: game.summary,
  category: game.category,
  difficulty: game.difficulty,
  players_min: game.playersMin,
  players_max: game.playersMax,
  play_time: game.playTime,
  setup: game.setup,
  how_to_play: game.howToPlay,
  win_condition: game.winCondition,
  goal: game.goal ?? "",
  special_rules: game.specialRules ?? "",
  tips: game.tips ?? "",
  example_play: game.examplePlay ?? "",
  cover_url: game.coverUrl || null,
  setup_image: game.setupImage || null,
  play_image: game.playImage || null,
  win_image: game.winImage || null,
});

/* ---------- 이미지 업로드 ---------- */
export const IMAGE_RULES = {
  maxBytes: 2 * 1024 * 1024,
  types: ["image/jpeg", "image/png", "image/webp", "image/gif"],
};

/** 파일 검사: 통과하면 null, 아니면 사용자에게 보여 줄 메시지 */
export const checkImage = (file) => {
  if (!IMAGE_RULES.types.includes(file.type)) return "JPG · PNG · WEBP · GIF 사진만 올릴 수 있어요.";
  if (file.size > IMAGE_RULES.maxBytes) return "사진은 2MB 이하로 올려 주세요.";
  return null;
};

const extOf = (file) => ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" })[file.type];

/** Supabase Storage에 올리고 공개 주소를 돌려준다 */
const uploadRemote = async (file) => {
  const problem = checkImage(file);
  if (problem) throw new Error(problem);
  const path = `uploads/${crypto.randomUUID()}.${extOf(file)}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
  if (error) fail(error);
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
};

/** 임시 저장소: 브라우저 안에서만 보이는 주소 */
const uploadMemory = async (file) => {
  const problem = checkImage(file);
  if (problem) throw new Error(problem);
  await wait(300);
  return URL.createObjectURL(file);
};

/** Supabase 에러 → 사용자에게 보여 줄 메시지 */
const fail = (error) => {
  const err = new Error(error.message || "요청에 실패했습니다.");
  err.code = error.code;
  throw err;
};

/* ---------- Supabase ---------- */
const remote = {
  async list() {
    const { data, error } = await supabase.from(TABLE).select("*").order("created_at", { ascending: false });
    if (error) fail(error);
    return data.map(toGame);
  },
  async get(id) {
    const { data, error } = await supabase.from(TABLE).select("*").eq("id", id).maybeSingle();
    if (error) fail(error);
    return data ? toGame(data) : null;
  },
  async create(game) {
    const { data, error } = await supabase.from(TABLE).insert(toRow(game)).select().single();
    if (error) fail(error);
    return toGame(data);
  },
  async update(id, game) {
    const { data, error } = await supabase
      .from(TABLE)
      .update({ ...toRow(game), updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .maybeSingle();
    if (error) fail(error);
    if (!data) throw new Error("수정할 게임을 찾지 못했습니다.");
    return toGame(data);
  },
  async remove(id) {
    const { error } = await supabase.from(TABLE).delete().eq("id", id);
    if (error) fail(error);
  },
};

/* ---------- 임시 메모리 저장소 (키가 없을 때 · 개발용) ---------- */
const wait = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const createMemoryStore = (seed = SEED_GAMES, delay = 300) => {
  let nextId = 1;
  const stamp = (i) => new Date(Date.now() - i * 60_000).toISOString();
  let rows = seed.map((g, i) => ({ ...g, id: String(nextId++), createdAt: stamp(i), updatedAt: stamp(i) }));

  return {
    async list() {
      await wait(delay);
      return rows.map((g) => ({ ...g }));
    },
    async get(id) {
      await wait(delay);
      const found = rows.find((g) => g.id === String(id));
      return found ? { ...found } : null;
    },
    async create(game) {
      await wait(delay);
      const now = new Date().toISOString();
      const row = { ...game, id: String(nextId++), createdAt: now, updatedAt: now };
      rows = [row, ...rows];
      return { ...row };
    },
    async update(id, game) {
      await wait(delay);
      const index = rows.findIndex((g) => g.id === String(id));
      if (index === -1) throw new Error("수정할 게임을 찾지 못했습니다.");
      rows[index] = { ...rows[index], ...game, updatedAt: new Date().toISOString() };
      return { ...rows[index] };
    },
    async remove(id) {
      await wait(delay);
      rows = rows.filter((g) => g.id !== String(id));
    },
  };
};

export const gamesApi = supabase ? remote : createMemoryStore();
export const uploadImage = supabase ? uploadRemote : uploadMemory;
