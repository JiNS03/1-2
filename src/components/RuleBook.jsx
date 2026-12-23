import { categoryTheme } from "../lib/constants.js";
import { DifficultyBadge } from "./Badge.jsx";
import { GameMeta } from "./GameMeta.jsx";
import { RuleSteps } from "./RuleSteps.jsx";
import { Icon } from "./Icon.jsx";

/**
 * 룰 설명 본문 — 상세 페이지와 폼 미리보기가 같은 컴포넌트를 쓴다.
 * 순서: 표지 → 이름 · 정보 → 목표 → (목차) → 준비 → 차례 진행 → 특수 규칙 → 끝 · 승리 → 팁 → 한 판 예시
 * 비어 있는 선택 칸은 숨기고, 미리보기에서는 필수 칸만 자리를 보여 준다.
 */
const SECTIONS = [
  { key: "setup", image: "setupImage", tone: "setup", icon: "setup", title: "준비", placeholder: "준비 과정이 없다면 비워 두세요." },
  { key: "howToPlay", image: "playImage", tone: "play", icon: "play", title: "차례 진행", required: true },
  { key: "specialRules", tone: "special", icon: "special", title: "특수 규칙" },
  { key: "winCondition", image: "winImage", tone: "win", icon: "win", title: "끝 · 승리", required: true },
  { key: "tips", tone: "tips", icon: "tips", title: "처음 하는 분께" },
  { key: "examplePlay", tone: "example", icon: "example", title: "한 판 예시", plain: true },
];

export const RuleBook = ({ game, preview = false }) => {
  const theme = categoryTheme(game.category);
  const visible = SECTIONS.filter((s) => game[s.key] || (s.image && game[s.image]) || s.required || (preview && s.key === "setup"));

  return (
    <article className={`rulebook${preview ? " rulebook--preview" : ""}`} style={{ "--cat": theme.color }}>
      {game.coverUrl && (
        <div className="rulebook__cover">
          <img src={game.coverUrl} alt={`${game.title || "게임"} 표지`} />
        </div>
      )}
      <header className="rulebook__head">
        {!game.coverUrl && (
          <span className="rulebook__icon">
            <Icon name={theme.icon} size={44} strokeWidth={1.6} />
          </span>
        )}
        <div className="rulebook__heading">
          <div className="rulebook__title-row">
            <h2 className="rulebook__title">{game.title || (preview ? "게임 이름" : "")}</h2>
            <DifficultyBadge level={game.difficulty} />
          </div>
          <p className="rulebook__summary">{game.summary || (preview ? "한 줄 소개가 여기에 보입니다." : "")}</p>
          <GameMeta game={game} />
        </div>
      </header>

      {game.goal && (
        <div className="rulebook__goal">
          <span className="rulebook__goal-label">
            <Icon name="goal" size={18} /> 게임 목표
          </span>
          <p>{game.goal}</p>
        </div>
      )}

      {!preview && visible.length > 3 && (
        <nav className="rulebook__toc" aria-label="룰 목차">
          {visible.map((s, i) => (
            <a key={s.key} href={`#rule-${s.key}`}>
              <span className="rulebook__toc-num">{i + 1}</span> {s.title}
            </a>
          ))}
        </nav>
      )}

      <div className="rulebook__board">
        {visible.map((s, i) => (
          <div key={s.key} id={`rule-${s.key}`} className="rulebook__section">
            <RuleSteps
              number={i + 1}
              tone={s.tone}
              icon={s.icon}
              title={s.title}
              text={game[s.key]}
              image={s.image ? game[s.image] : ""}
              plain={s.plain}
              placeholder={s.placeholder}
            />
          </div>
        ))}
      </div>
    </article>
  );
};
