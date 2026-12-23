/**
 * 게임별 점수 계산 규칙 + 순수 계산 함수
 * mode
 *  - winnerTakes : 판마다 이긴 사람이 다른 사람 손에 남은 점수를 가져간다 (루미큐브 · 우노 · 도미노)
 *  - sheet       : 게임이 끝나고 항목별 점수를 더한다 (스플렌더 · 하모니즈 · 보난자)
 *  - rounds      : 라운드마다 점수를 적고 합친다 (할리갈리 · 원카드 · 직접 올린 게임)
 *  - tally       : 판마다 누가(어느 편이) 이겼는지만 센다 (오목 · 체스 · 윷놀이 · 마피아 · 아발론)
 */
export const SCORERS = {
  루미큐브: {
    mode: "winnerTakes",
    losersNegative: true,
    valueLabel: "남은 타일 숫자 합",
    hint: "진 사람은 받침대에 남은 숫자 합만큼 마이너스, 이긴 사람은 그 합을 모두 더한 만큼 플러스예요. 남은 조커는 30점으로 세요.",
  },
  우노: {
    mode: "winnerTakes",
    target: 500,
    valueLabel: "손에 남은 카드 점수",
    hint: "숫자 카드는 숫자만큼, 스킵 · 리버스 · +2는 20점, 와일드 · +4는 50점. 이긴 사람이 모두 가져가요. 500점을 먼저 넘기면 최종 우승!",
    helper: "uno",
  },
  도미노: {
    mode: "winnerTakes",
    target: 100,
    valueLabel: "손에 남은 눈의 합",
    hint: "이긴 사람이 다른 사람들 손에 남은 눈의 합만큼 점수를 얻어요. 100점에 먼저 닿으면 최종 우승!",
  },
  스플렌더: {
    mode: "sheet",
    target: 15,
    columns: [
      { key: "cards", label: "개발 카드 점수" },
      { key: "nobles", label: "귀족 타일 (장)", mult: 3 },
    ],
    hint: "카드 왼쪽 위 숫자를 모두 더하고, 귀족 타일은 1장에 3점이에요. 동점이면 카드를 적게 산 사람이 이겨요.",
  },
  하모니즈: {
    mode: "sheet",
    columns: [
      { key: "tree", label: "나무" },
      { key: "mountain", label: "산" },
      { key: "field", label: "들판" },
      { key: "building", label: "건물" },
      { key: "water", label: "강 · 물" },
      { key: "animal", label: "동물 카드" },
    ],
    hint: "판의 풍경 점수 5가지와 동물 카드 점수를 각각 적으면 합계를 내 드려요.",
  },
  보난자: {
    mode: "sheet",
    columns: [{ key: "coins", label: "모은 동전" }],
    hint: "마지막 수확까지 끝낸 뒤, 각자 동전 더미를 세서 적어 주세요.",
  },
  할리갈리: {
    mode: "rounds",
    valueLabel: "끝났을 때 가진 카드 수",
    hint: "판이 끝날 때마다 각자 가진 카드 수를 적어요. 여러 판의 합이 가장 많은 사람이 이겨요.",
  },
  원카드: {
    mode: "rounds",
    lowerWins: true,
    valueLabel: "손에 남은 카드 수",
    hint: "판이 끝날 때 손에 남은 카드 수를 벌점으로 적어요. 벌점 합이 가장 적은 사람이 이겨요.",
  },
  오목: { mode: "tally", allowDraw: true, hint: "판이 끝날 때마다 이긴 사람을 눌러 주세요. 무승부도 적을 수 있어요." },
  체스: { mode: "tally", allowDraw: true, hint: "체크메이트 · 기권으로 이긴 사람을 누르고, 스테일메이트 등은 무승부로 적어요." },
  윷놀이: { mode: "tally", hint: "편 이름을 적고, 말 4개를 먼저 완주한 편을 눌러 주세요." },
  마피아: { mode: "tally", teams: ["시민 팀", "마피아 팀"], hint: "판마다 어느 팀이 이겼는지 눌러 주세요." },
  아발론: { mode: "tally", teams: ["선 진영", "악 진영"], hint: "원정과 암살까지 끝난 뒤 이긴 진영을 눌러 주세요." },
};

const DEFAULT_SCORER = {
  mode: "rounds",
  valueLabel: "이번 판 점수",
  hint: "판이 끝날 때마다 각자 얻은 점수를 적으면 합계와 순위를 자동으로 내 드려요.",
};

export const MODE_LABEL = {
  winnerTakes: "이긴 사람이 가져가기",
  sheet: "끝나고 항목별 합산",
  rounds: "라운드 점수판",
  tally: "승패 기록",
};

export const scorerFor = (game) => ({ ...DEFAULT_SCORER, ...(SCORERS[game?.title?.trim()] ?? {}) });

export const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

/** 우노 계산 도우미: 숫자 합 + 기능 카드 장수 ×20 + 와일드 장수 ×50 */
export const unoHandValue = ({ numbers = 0, actions = 0, wilds = 0 }) => num(numbers) + num(actions) * 20 + num(wilds) * 50;

export const playerName = (name, i) => name?.trim() || `참가자 ${i + 1}`;

/** 처음 상태: 참가자(또는 팀) + 기록 */
export const initialScoreState = (config, count = 2) => ({
  players: config.teams ? [...config.teams] : Array.from({ length: count }, () => ""),
  rounds: [], // winnerTakes · rounds: { winner, values: [] } / tally: { winner } (-1 = 무승부)
  sheet: [], // sheet: [{ [colKey]: number }]
});

/** 참가자별 합계를 계산하고 순위대로 정렬한다 */
export const computeStandings = (config, state) => {
  const { players, rounds = [], sheet = [] } = state;
  const scores = players.map(() => 0);

  if (config.mode === "winnerTakes") {
    rounds.forEach(({ winner, values = [] }) => {
      if (winner == null || winner < 0 || winner >= players.length) return;
      players.forEach((_, i) => {
        if (i === winner) return;
        const v = Math.abs(num(values[i]));
        scores[winner] += v;
        if (config.losersNegative) scores[i] -= v;
      });
    });
  } else if (config.mode === "sheet") {
    players.forEach((_, i) => {
      scores[i] = (config.columns ?? []).reduce((sum, c) => sum + num(sheet[i]?.[c.key]) * (c.mult ?? 1), 0);
    });
  } else if (config.mode === "rounds") {
    rounds.forEach(({ values = [] }) => players.forEach((_, i) => (scores[i] += num(values[i]))));
  } else if (config.mode === "tally") {
    rounds.forEach(({ winner }) => {
      if (winner >= 0 && winner < players.length) scores[winner] += 1;
    });
  }

  const dir = config.lowerWins ? 1 : -1;
  const order = players.map((name, i) => ({ index: i, name: playerName(name, i), score: scores[i] }));
  order.sort((a, b) => (a.score - b.score) * dir || a.index - b.index);
  let rank = 0;
  order.forEach((p, k) => {
    if (k === 0 || p.score !== order[k - 1].score) rank = k + 1;
    p.rank = rank;
    p.reachedTarget = config.target != null && p.score >= config.target;
  });
  return order;
};

/** 기록이 하나라도 있는지 */
export const hasProgress = (config, state) =>
  config.mode === "sheet"
    ? (state.sheet ?? []).some((row) => row && Object.values(row).some((v) => num(v) !== 0))
    : (state.rounds ?? []).length > 0;

/** 1등 이름 (공동 1등이면 함께, 기록이 없으면 빈 문자열) */
export const leaderOf = (standings, started) => {
  if (!started || standings.length === 0) return "";
  return standings
    .filter((p) => p.rank === 1)
    .map((p) => p.name)
    .join(", ");
};
