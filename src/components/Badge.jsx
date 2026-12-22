import { difficultyLabel } from "../lib/constants.js";

/** 작은 라벨. tone에 따라 색이 다르다 (default | easy | normal | hard) */
export const Badge = ({ tone = "default", children }) => <span className={`badge badge--${tone}`}>{children}</span>;

/** 난이도 뱃지 */
export const DifficultyBadge = ({ level }) => <Badge tone={level}>{difficultyLabel(level)}</Badge>;
