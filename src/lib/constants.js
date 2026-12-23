/** 선택지 상수: 폼 · 필터 · 뱃지가 같은 목록을 쓴다 */
export const CATEGORIES = ["전략", "파티", "추리", "협력", "전통", "카드"];

export const DIFFICULTIES = [
  { value: "easy", label: "쉬움" },
  { value: "normal", label: "보통" },
  { value: "hard", label: "어려움" },
];

/** 카테고리별 박스 색 · 아이콘 (카드 뚜껑, 상세 머리말에 사용) */
// 레트로 인쇄 잉크 색 (남색 · 빨강 · 겨자 · 청록 · 갈색 · 자두)
export const CATEGORY_THEME = {
  전략: { icon: "strategy", color: "#26385e" },
  파티: { icon: "party", color: "#c8402f" },
  추리: { icon: "mystery", color: "#6b3f6e" },
  협력: { icon: "coop", color: "#2f7d74" },
  전통: { icon: "classic", color: "#8a5a33" },
  카드: { icon: "cards", color: "#c98a1e" },
};
const FALLBACK_THEME = { icon: "dice", color: "#26385e" };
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
