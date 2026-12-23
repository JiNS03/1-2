import { CATEGORIES, DIFFICULTIES, LIMITS } from "./constants.js";

/** 폼 초기값 */
export const EMPTY_GAME = {
  title: "",
  summary: "",
  category: CATEGORIES[0],
  difficulty: "easy",
  playersMin: 2,
  playersMax: 4,
  playTime: 30,
  setup: "",
  howToPlay: "",
  winCondition: "",
  goal: "",
  specialRules: "",
  tips: "",
  examplePlay: "",
  coverUrl: "",
  setupImage: "",
  playImage: "",
  winImage: "",
};

export const IMAGE_FIELDS = ["coverUrl", "setupImage", "playImage", "winImage"];

/** 그림 주소: 비어 있거나, 앱 안 그림(/...) · https · 방금 고른 사진(blob:)만 허용 */
const isImageUrl = (v) => !v || (v.length <= 500 && /^(\/(?!\/)|https:\/\/|blob:)/.test(v));

const isInt = (v) => Number.isInteger(Number(v)) && String(v).trim() !== "";

/**
 * 게임 폼 검증 (순수 함수)
 * @returns {Record<string,string>} 필드 이름 → 에러 메시지. 비어 있으면 통과.
 */
export const validateGame = (values) => {
  const errors = {};
  const title = values.title.trim();
  const summary = values.summary.trim();

  if (!title) errors.title = "게임 이름을 입력하세요.";
  else if (title.length > LIMITS.title) errors.title = `게임 이름은 ${LIMITS.title}자 이하로 입력하세요.`;

  if (!summary) errors.summary = "한 줄 소개를 입력하세요.";
  else if (summary.length > LIMITS.summary) errors.summary = `한 줄 소개는 ${LIMITS.summary}자 이하로 입력하세요.`;

  if (!CATEGORIES.includes(values.category)) errors.category = "카테고리를 선택하세요.";
  if (!DIFFICULTIES.some((d) => d.value === values.difficulty)) errors.difficulty = "난이도를 선택하세요.";

  const { min, max } = LIMITS.players;
  if (!isInt(values.playersMin) || !isInt(values.playersMax)) {
    errors.players = "인원은 숫자로 입력하세요.";
  } else {
    const lo = Number(values.playersMin);
    const hi = Number(values.playersMax);
    if (lo < min || hi > max) errors.players = `인원은 ${min}~${max}명 사이로 입력하세요.`;
    else if (lo > hi) errors.players = "최소 인원이 최대 인원보다 많을 수 없습니다.";
  }

  if (!isInt(values.playTime) || Number(values.playTime) < LIMITS.playTime.min || Number(values.playTime) > LIMITS.playTime.max) {
    errors.playTime = `플레이 시간은 ${LIMITS.playTime.min}~${LIMITS.playTime.max}분 사이로 입력하세요.`;
  }

  if (!values.howToPlay.trim()) errors.howToPlay = "게임 진행 방법을 입력하세요.";
  if (!values.winCondition.trim()) errors.winCondition = "승리 조건을 입력하세요.";

  const lengthLimits = {
    setup: LIMITS.rule,
    howToPlay: LIMITS.rule,
    winCondition: LIMITS.rule,
    specialRules: LIMITS.rule,
    goal: LIMITS.goal,
    tips: LIMITS.tips,
    examplePlay: LIMITS.tips,
  };
  for (const [key, max] of Object.entries(lengthLimits)) {
    if ((values[key] ?? "").length > max) errors[key] = `${max}자 이하로 입력하세요.`;
  }
  for (const key of IMAGE_FIELDS) {
    if (!isImageUrl(values[key] ?? "")) errors[key] = "사진 주소가 올바르지 않습니다.";
  }
  return errors;
};

/** 폼 값 → 저장용 값 (공백 정리 · 숫자 변환) */
export const normalizeGame = (values) => ({
  title: values.title.trim(),
  summary: values.summary.trim(),
  category: values.category,
  difficulty: values.difficulty,
  playersMin: Number(values.playersMin),
  playersMax: Number(values.playersMax),
  playTime: Number(values.playTime),
  setup: values.setup.trim(),
  howToPlay: values.howToPlay.trim(),
  winCondition: values.winCondition.trim(),
  goal: (values.goal ?? "").trim(),
  specialRules: (values.specialRules ?? "").trim(),
  tips: (values.tips ?? "").trim(),
  examplePlay: (values.examplePlay ?? "").trim(),
  coverUrl: values.coverUrl ?? "",
  setupImage: values.setupImage ?? "",
  playImage: values.playImage ?? "",
  winImage: values.winImage ?? "",
});
