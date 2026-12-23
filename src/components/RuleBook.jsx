import { categoryTheme } from "../lib/constants.js";
import { DifficultyBadge } from "./Badge.jsx";
import { GameMeta } from "./GameMeta.jsx";
import { RuleSteps } from "./RuleSteps.jsx";

/**
 * 룰 설명 본문 — 상세 페이지와 폼 미리보기가 같은 컴포넌트를 쓴다.
 * 표지 사진이 있으면 머리말 위에 크게, 없으면 카테고리 아이콘.
 * 각 단계에 그림이 있으면 글 옆(휴대폰은 아래)에 함께 보여 준다.
 */
export const RuleBook = ({ game, preview = false }) => {
  const theme = categoryTheme(game.category);
  return (
    <article className={`rulebook${preview ? " rulebook--preview" : ""}`} style={{ "--cat": theme.color }}>
      {game.coverUrl && (
        <div className="rulebook__cover">
          <img src={game.coverUrl} alt={`${game.title || "게임"} 표지`} />
        </div>
      )}
      <header className="rulebook__head">
        {!game.coverUrl && (
          <span className="rulebook__icon" aria-hidden="true">
            {theme.icon}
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

      <div className="rulebook__board">
        {(game.setup || game.setupImage || preview) && (
          <RuleSteps
            tone="setup"
            icon="🧩"
            title="준비"
            text={game.setup}
            image={game.setupImage}
            placeholder="준비 과정이 없다면 비워 두세요."
          />
        )}
        <RuleSteps tone="play" icon="🎲" title="진행 방법" text={game.howToPlay} image={game.playImage} />
        <RuleSteps tone="win" icon="🏆" title="승리 조건" text={game.winCondition} image={game.winImage} />
      </div>
    </article>
  );
};
