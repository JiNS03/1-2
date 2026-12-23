import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { computeStandings, hasProgress, leaderOf, scorerFor, unoHandValue } from "../src/lib/scoring.js";
import { createMemoryRecords, validateMemo } from "../src/lib/recordsApi.js";
import { ScoreKeeper } from "../src/components/ScoreKeeper.jsx";
import { ToastProvider } from "../src/context/ToastContext.jsx";

describe("scoring", () => {
  it("루미큐브: 이긴 사람은 플러스, 진 사람은 마이너스", () => {
    const config = scorerFor({ title: "루미큐브" });
    const s = computeStandings(config, { players: ["A", "B", "C"], rounds: [{ winner: 0, values: [0, 10, 5] }] });
    expect(s.map((p) => [p.name, p.score])).toEqual([
      ["A", 15],
      ["C", -5],
      ["B", -10],
    ]);
  });

  it("우노: 카드 점수 계산과 500점 도달 표시", () => {
    expect(unoHandValue({ numbers: 12, actions: 2, wilds: 1 })).toBe(102);
    const config = scorerFor({ title: "우노" });
    const s = computeStandings(config, { players: ["A", "B"], rounds: [{ winner: 1, values: [520, 0] }] });
    expect(s[0]).toMatchObject({ name: "B", score: 520, reachedTarget: true });
  });

  it("스플렌더: 귀족 타일은 3점씩", () => {
    const config = scorerFor({ title: "스플렌더" });
    const state = { players: ["A", "B"], sheet: [{ cards: 9, nobles: 2 }, { cards: 14 }], rounds: [] };
    const s = computeStandings(config, state);
    expect(s[0]).toMatchObject({ name: "A", score: 15, rank: 1, reachedTarget: true });
    expect(hasProgress(config, state)).toBe(true);
  });

  it("원카드: 벌점이 적은 사람이 1등, 동점은 공동 순위", () => {
    const config = scorerFor({ title: "원카드" });
    const s = computeStandings(config, { players: ["A", "B", ""], rounds: [{ values: [3, 1, 1] }] });
    expect(s.map((p) => p.rank)).toEqual([1, 1, 3]);
    expect(leaderOf(s, true)).toBe("B, 참가자 3");
  });

  it("아발론: 진영 승패를 센다, 모르는 게임은 라운드 점수판", () => {
    const config = scorerFor({ title: "아발론" });
    expect(config.teams).toEqual(["선 진영", "악 진영"]);
    const s = computeStandings(config, { players: config.teams, rounds: [{ winner: 1 }, { winner: 1 }, { winner: 0 }] });
    expect(s[0]).toMatchObject({ name: "악 진영", score: 2 });
    expect(scorerFor({ title: "새 게임" }).mode).toBe("rounds");
  });
});

describe("records (memory)", () => {
  it("저장 → 목록 → 메모 수정 → 삭제", async () => {
    const api = createMemoryRecords(0);
    const saved = await api.create({ gameId: 20, gameTitle: "우노", mode: "winnerTakes", players: [{ name: "A", score: 10, rank: 1, index: 0 }], winner: "A", memo: " 첫 판 " });
    expect(saved.memo).toBe("첫 판");
    expect(await api.list({ gameId: 20 })).toHaveLength(1);
    expect(await api.list({ gameId: 1 })).toHaveLength(0);
    expect((await api.updateMemo(saved.id, "역전승")).memo).toBe("역전승");
    await api.remove(saved.id);
    await expect(api.updateMemo(saved.id, "x")).rejects.toThrow();
    expect(validateMemo("a".repeat(201))).toMatch(/200자/);
  });
});

describe("ScoreKeeper", () => {
  const renderKeeper = (title, id) => {
    const game = { id, title };
    return render(
      <MemoryRouter>
        <ToastProvider>
          <ScoreKeeper game={game} config={scorerFor(game)} />
        </ToastProvider>
      </MemoryRouter>,
    );
  };

  it("이긴 사람을 안 고르면 에러, 고르면 순위가 그려진다", async () => {
    localStorage.clear();
    const user = userEvent.setup();
    renderKeeper("우노", 900);
    await user.type(screen.getByLabelText("1번째 참가자 이름"), "민지");
    await user.click(screen.getByRole("button", { name: "이번 판 기록" }));
    expect(screen.getByRole("alert")).toHaveTextContent("이긴 사람");

    await user.click(screen.getByRole("radio", { name: "민지" }));
    await user.type(screen.getByRole("spinbutton", { name: "참가자 2" }), "35");
    await user.click(screen.getByRole("button", { name: "이번 판 기록" }));
    const rank = screen.getByRole("region", { name: /지금 순위/ });
    expect(within(rank).getByText("민지")).toBeInTheDocument();
    expect(within(rank).getByText("35")).toBeInTheDocument();
  });

  it("승패 기록 버튼을 누르면 승수가 올라간다", async () => {
    localStorage.clear();
    const user = userEvent.setup();
    renderKeeper("마피아", 901);
    await user.click(screen.getByRole("button", { name: /마피아 팀/ }));
    const rank = screen.getByRole("region", { name: /지금 순위/ });
    expect(within(rank).getAllByText("마피아 팀")).toHaveLength(1);
    expect(within(rank).getByText("1")).toBeInTheDocument();
  });
});
