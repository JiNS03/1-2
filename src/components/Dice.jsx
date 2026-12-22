/** 주사위 눈 위치 (3×3 칸 번호 0~8) */
const PIPS = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

/**
 * 주사위 하나
 * value: 1~6 눈, size: px, color: 몸통 색, rolling: 굴러가는 애니메이션
 */
export const Dice = ({ value = 1, size = 40, color = "#fffdf7", pipColor = "#2b2620", rolling = false, className = "" }) => (
  <span
    className={`dice${rolling ? " dice--rolling" : ""} ${className}`.trim()}
    style={{ "--dice-size": `${size}px`, "--dice-color": color, "--pip-color": pipColor }}
    aria-hidden="true"
  >
    {Array.from({ length: 9 }, (_, i) => (
      <span key={i} className={PIPS[value]?.includes(i) ? "dice__pip" : "dice__cell"} />
    ))}
  </span>
);
