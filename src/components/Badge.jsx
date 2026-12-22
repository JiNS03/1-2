import { DIFFICULTY_PIPS, difficultyLabel } from "../lib/constants.js";

/** 작은 라벨. tone에 따라 색이 다르다 (default | easy | normal | hard) */
export const Badge = ({ tone = "default", children }) => <span className={`badge badge--${tone}`}>{children}</span>;

/** 난이도 뱃지: 주사위 눈 5칸 중 몇 개가 찼는지 + 글자 */
export const DifficultyBadge = ({ level }) => {
  const filled = DIFFICULTY_PIPS[level] ?? 0;
  return (
    <Badge tone={level}>
      <span className="badge__pips" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < filled ? "is-on" : ""} />
        ))}
      </span>
      {difficultyLabel(level)}
    </Badge>
  );
};
