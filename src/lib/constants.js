/** 선택지 상수: 폼 · 필터 · 뱃지가 같은 목록을 쓴다 */
export const CATEGORIES = ["전략", "파티", "추리", "협력", "전통", "카드"];

export const DIFFICULTIES = [
  { value: "easy", label: "쉬움" },
  { value: "normal", label: "보통" },
  { value: "hard", label: "어려움" },
];

export const difficultyLabel = (value) =>
  DIFFICULTIES.find((d) => d.value === value)?.label ?? value;

export const LIMITS = {
  title: 40,
  summary: 80,
  rule: 2000,
  players: { min: 1, max: 20 },
  playTime: { min: 1, max: 600 },
};
