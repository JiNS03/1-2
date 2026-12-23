/** 선택지 상수: 폼 · 필터 · 뱃지가 같은 목록을 쓴다 */
export const CATEGORIES = ["전략", "파티", "추리", "협력", "전통", "카드"];

export const DIFFICULTIES = [
  { value: "easy", label: "쉬움" },
  { value: "normal", label: "보통" },
  { value: "hard", label: "어려움" },
];

/** 카테고리별 박스 색 · 아이콘 (카드 뚜껑, 상세 머리말에 사용) */
export const CATEGORY_THEME = {
  전략: { icon: "♟️", color: "#2b59c3" },
  파티: { icon: "🎉", color: "#e0457b" },
  추리: { icon: "🔍", color: "#6a3fb5" },
  협력: { icon: "🤝", color: "#1f9e6e" },
  전통: { icon: "🪵", color: "#c2541c" },
  카드: { icon: "🃏", color: "#d6a21e" },
};
const FALLBACK_THEME = { icon: "🎲", color: "#4a4a4a" };
export const categoryTheme = (category) => CATEGORY_THEME[category] ?? FALLBACK_THEME;

/** 난이도 → 주사위 눈 개수 */
export const DIFFICULTY_PIPS = { easy: 1, normal: 3, hard: 5 };

export const difficultyLabel = (value) =>
  DIFFICULTIES.find((d) => d.value === value)?.label ?? value;

export const LIMITS = {
  title: 40,
  summary: 80,
  rule: 3000,
  goal: 300,
  tips: 2000,
  players: { min: 1, max: 20 },
  playTime: { min: 1, max: 600 },
};
