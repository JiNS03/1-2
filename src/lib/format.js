export const formatPlayers = (min, max) => (min === max ? `${min}명` : `${min}~${max}명`);

export const formatPlayTime = (minutes) => {
  if (minutes < 60) return `${minutes}분`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}시간 ${m}분` : `${h}시간`;
};

export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" }) : "";

/**
 * 여러 줄 글 → 블록 목록
 *  "# 소제목" 줄 → { type: "heading", text }
 *  그 밖의 줄    → 이어지는 줄끼리 { type: "steps", items: [...] } (소제목마다 번호를 새로 매긴다)
 */
export const parseRuleText = (text) => {
  const blocks = [];
  for (const raw of (text ?? "").split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const heading = line.match(/^#+\s*(.+)$/);
    if (heading) {
      blocks.push({ type: "heading", text: heading[1] });
    } else if (blocks.at(-1)?.type === "steps") {
      blocks.at(-1).items.push(line);
    } else {
      blocks.push({ type: "steps", items: [line] });
    }
  }
  return blocks;
};

/** 여러 줄 글 → 단계 목록 (빈 줄 제외) */
export const toSteps = (text) =>
  (text ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
