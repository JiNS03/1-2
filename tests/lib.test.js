import { describe, expect, test } from "vitest";
import { EMPTY_GAME, normalizeGame, validateGame } from "../src/lib/validate.js";
import { EMPTY_FILTER, filterGames, isFiltered } from "../src/lib/filterGames.js";
import { checkImage, createMemoryStore, toGame, toRow } from "../src/lib/gamesApi.js";
import { formatPlayers, formatPlayTime, parseRuleText, toSteps } from "../src/lib/format.js";
import { SEED_GAMES } from "../src/lib/seedGames.js";

const valid = { ...EMPTY_GAME, title: "오목", summary: "다섯 개 잇기", howToPlay: "번갈아 둔다", winCondition: "5개" };

describe("validateGame", () => {
  test("빈 폼은 필수값 에러", () => {
    const errors = validateGame(EMPTY_GAME);
    expect(Object.keys(errors).sort()).toEqual(["howToPlay", "summary", "title", "winCondition"]);
  });
  test("공백만 있으면 빈 값으로 본다", () => {
    expect(validateGame({ ...valid, title: "   " }).title).toBeDefined();
  });
  test("올바른 값은 통과 (준비는 선택)", () => {
    expect(validateGame(valid)).toEqual({});
  });
  test("인원 범위 · 순서 · 시간 검사", () => {
    expect(validateGame({ ...valid, playersMin: 5, playersMax: 2 }).players).toMatch(/많을 수 없/);
    expect(validateGame({ ...valid, playersMin: 0 }).players).toBeDefined();
    expect(validateGame({ ...valid, playersMax: "" }).players).toBeDefined();
    expect(validateGame({ ...valid, playTime: 0 }).playTime).toBeDefined();
  });
  test("길이 제한", () => {
    expect(validateGame({ ...valid, title: "가".repeat(41) }).title).toMatch(/40자/);
  });
  test("normalizeGame: 공백 정리 · 숫자 변환", () => {
    const out = normalizeGame({ ...valid, title: "  오목 ", playersMin: "2", playTime: "15" });
    expect(out).toMatchObject({ title: "오목", playersMin: 2, playTime: 15 });
  });
});

describe("filterGames", () => {
  const games = SEED_GAMES.map((g, i) => ({ ...g, id: String(i) }));
  test("필터 없음 → 전체", () => {
    expect(filterGames(games, EMPTY_FILTER)).toHaveLength(games.length);
    expect(isFiltered(EMPTY_FILTER)).toBe(false);
  });
  test("카테고리 · 난이도 · 검색어", () => {
    expect(filterGames(games, { ...EMPTY_FILTER, category: "전통" }).map((g) => g.title)).toEqual(["윷놀이", "도미노"]);
    expect(filterGames(games, { ...EMPTY_FILTER, difficulty: "hard" }).map((g) => g.title)).toEqual(["체스"]);
    expect(filterGames(games, { ...EMPTY_FILTER, query: "카드" }).map((g) => g.title)).toEqual(["원카드"]);
  });
  test("인원: 그 인원으로 할 수 있는 게임만", () => {
    const titles = filterGames(games, { ...EMPTY_FILTER, players: "8" }).map((g) => g.title);
    expect(titles).toEqual(["윷놀이", "마피아"]);
  });
});

describe("gamesApi 매핑 · 임시 저장소", () => {
  test("toRow ↔ toGame 왕복", () => {
    const game = normalizeGame(valid);
    const row = { ...toRow(game), id: 1, created_at: "c", updated_at: "u" };
    expect(row.players_min).toBe(2);
    expect(toGame(row)).toMatchObject({ ...game, id: 1 });
  });
  test("메모리 저장소 CRUD", async () => {
    const store = createMemoryStore([], 0);
    const created = await store.create(normalizeGame(valid));
    expect(await store.list()).toHaveLength(1);
    await store.update(created.id, { title: "오목2" });
    expect((await store.get(created.id)).title).toBe("오목2");
    await store.remove(created.id);
    expect(await store.get(created.id)).toBeNull();
    await expect(store.update("999", {})).rejects.toThrow();
  });
});

describe("이미지", () => {
  test("checkImage: 형식 · 크기 검사", () => {
    expect(checkImage({ type: "image/png", size: 1000 })).toBeNull();
    expect(checkImage({ type: "application/pdf", size: 1000 })).toMatch(/사진만/);
    expect(checkImage({ type: "image/jpeg", size: 3 * 1024 * 1024 })).toMatch(/2MB/);
  });
  test("그림 주소 검증: 앱 안 그림 · https만", () => {
    expect(validateGame({ ...valid, coverUrl: "/illustrations/a.svg" }).coverUrl).toBeUndefined();
    expect(validateGame({ ...valid, coverUrl: "https://x.supabase.co/a.png" }).coverUrl).toBeUndefined();
    expect(validateGame({ ...valid, coverUrl: "javascript:alert(1)" }).coverUrl).toBeDefined();
    expect(validateGame({ ...valid, playImage: "//evil.com/a.png" }).playImage).toBeDefined();
  });
  test("toRow: 빈 그림은 null로", () => {
    expect(toRow(normalizeGame(valid)).cover_url).toBeNull();
  });
});

describe("format", () => {
  test("인원 · 시간 · 단계", () => {
    expect(formatPlayers(2, 2)).toBe("2명");
    expect(formatPlayers(2, 4)).toBe("2~4명");
    expect(formatPlayTime(90)).toBe("1시간 30분");
    expect(formatPlayTime(120)).toBe("2시간");
    expect(toSteps("a\n\n b \n")).toEqual(["a", "b"]);
  });
  test("parseRuleText: # 소제목마다 번호 묶음을 새로", () => {
    expect(parseRuleText("앞줄\n# 밤\n하나\n둘\n\n## 낮\n셋")).toEqual([
      { type: "steps", items: ["앞줄"] },
      { type: "heading", text: "밤" },
      { type: "steps", items: ["하나", "둘"] },
      { type: "heading", text: "낮" },
      { type: "steps", items: ["셋"] },
    ]);
    expect(parseRuleText("")).toEqual([]);
  });
});
