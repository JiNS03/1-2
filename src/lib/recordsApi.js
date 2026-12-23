import { supabase } from "./supabase.js";

/**
 * 점수 기록 CRUD (score_records 테이블)
 * 끝난 게임의 결과(참가자별 점수 · 1등 · 메모)를 저장한다.
 * Supabase 키가 없으면 메모리 저장소를 쓴다.
 */
const TABLE = "score_records";
export const MEMO_LIMIT = 200;

export const toRecord = (row) => ({
  id: row.id,
  gameId: row.game_id,
  gameTitle: row.game_title,
  mode: row.mode,
  players: row.players ?? [],
  winner: row.winner ?? "",
  memo: row.memo ?? "",
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const toRow = (r) => ({
  game_id: r.gameId,
  game_title: r.gameTitle,
  mode: r.mode,
  players: r.players.map(({ name, score, rank }) => ({ name, score, rank })),
  winner: r.winner ?? "",
  memo: (r.memo ?? "").trim(),
});

/** 메모 검사: 통과하면 null */
export const validateMemo = (memo) => (memo.trim().length > MEMO_LIMIT ? `메모는 ${MEMO_LIMIT}자까지 적을 수 있어요.` : null);

const fail = (error) => {
  throw new Error(error.message || "기록 요청에 실패했어요.");
};

const remote = {
  async list({ gameId } = {}) {
    let q = supabase.from(TABLE).select("*").order("created_at", { ascending: false }).limit(100);
    if (gameId != null) q = q.eq("game_id", gameId);
    const { data, error } = await q;
    if (error) fail(error);
    return data.map(toRecord);
  },
  async create(record) {
    const { data, error } = await supabase.from(TABLE).insert(toRow(record)).select().single();
    if (error) fail(error);
    return toRecord(data);
  },
  async updateMemo(id, memo) {
    const { data, error } = await supabase.from(TABLE).update({ memo: memo.trim() }).eq("id", id).select().maybeSingle();
    if (error) fail(error);
    if (!data) throw new Error("이미 삭제된 기록이에요.");
    return toRecord(data);
  },
  async remove(id) {
    const { error } = await supabase.from(TABLE).delete().eq("id", id);
    if (error) fail(error);
  },
};

export const createMemoryRecords = (delay = 200) => {
  let rows = [];
  let nextId = 1;
  const wait = () => new Promise((r) => setTimeout(r, delay));
  return {
    async list({ gameId } = {}) {
      await wait();
      return rows.filter((r) => gameId == null || String(r.gameId) === String(gameId)).map((r) => ({ ...r }));
    },
    async create(record) {
      await wait();
      const now = new Date().toISOString();
      const saved = toRecord({ ...toRow(record), id: nextId++, created_at: now, updated_at: now });
      rows = [saved, ...rows];
      return { ...saved };
    },
    async updateMemo(id, memo) {
      await wait();
      const found = rows.find((r) => String(r.id) === String(id));
      if (!found) throw new Error("이미 삭제된 기록이에요.");
      Object.assign(found, { memo: memo.trim(), updatedAt: new Date().toISOString() });
      return { ...found };
    },
    async remove(id) {
      await wait();
      rows = rows.filter((r) => String(r.id) !== String(id));
    },
  };
};

export const recordsApi = supabase ? remote : createMemoryRecords();
