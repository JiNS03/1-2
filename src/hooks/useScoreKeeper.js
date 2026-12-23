import { useCallback, useMemo } from "react";
import { computeStandings, hasProgress, initialScoreState, leaderOf } from "../lib/scoring.js";
import { useLocalState } from "./useLocalState.js";

export const MAX_PLAYERS = 8;

/**
 * 점수판 상태 + 동작
 * 상태(참가자 · 판 기록 · 항목 점수)가 바뀌면 → 합계 · 순위 · 1등이 다시 계산되어 화면에 그려진다.
 */
export const useScoreKeeper = (gameId, config) => {
  const make = useCallback(() => initialScoreState(config), [config]);
  const [state, setState] = useLocalState(`rulebook:score:${gameId}`, make);

  const standings = useMemo(() => computeStandings(config, state), [config, state]);
  const started = hasProgress(config, state);
  const leader = leaderOf(standings, started);

  const actions = useMemo(
    () => ({
      rename: (i, name) => setState((s) => ({ ...s, players: s.players.map((p, k) => (k === i ? name : p)) })),
      addPlayer: () => setState((s) => (s.players.length >= MAX_PLAYERS ? s : { ...s, players: [...s.players, ""] })),
      removePlayer: (i) =>
        setState((s) => {
          if (s.players.length <= 1) return s;
          const drop = (arr = []) => arr.filter((_, k) => k !== i);
          return {
            players: drop(s.players),
            sheet: drop(s.sheet),
            rounds: s.rounds
              .filter((r) => r.winner !== i)
              .map((r) => ({ ...r, winner: r.winner > i ? r.winner - 1 : r.winner, values: r.values && drop(r.values) })),
          };
        }),
      addRound: (round) => setState((s) => ({ ...s, rounds: [...s.rounds, round] })),
      removeRound: (k) => setState((s) => ({ ...s, rounds: s.rounds.filter((_, idx) => idx !== k) })),
      setCell: (i, key, value) =>
        setState((s) => {
          const sheet = s.players.map((_, k) => ({ ...(s.sheet[k] ?? {}) }));
          sheet[i][key] = value;
          return { ...s, sheet };
        }),
      resetScores: () => setState((s) => ({ ...s, rounds: [], sheet: [] })),
    }),
    [setState],
  );

  return { state, standings, started, leader, ...actions };
};
