export const formatPlayers = (min, max) => (min === max ? `${min}명` : `${min}~${max}명`);

export const formatPlayTime = (minutes) => {
  if (minutes < 60) return `${minutes}분`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}시간 ${m}분` : `${h}시간`;
};

export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" }) : "";

/** 여러 줄 글 → 단계 목록 (빈 줄 제외) */
export const toSteps = (text) =>
  (text ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
