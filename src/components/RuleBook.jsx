import { categoryTheme } from "../lib/constants.js";
import { DifficultyBadge } from "./Badge.jsx";
import { GameMeta } from "./GameMeta.jsx";
import { RuleSteps } from "./RuleSteps.jsx";

/**
 * 룰 설명 본문 — 상세 페이지와 폼 미리보기가 같은 컴포넌트를 쓴다.
 * 머리말은 카테고리 색의 "게임 박스", 본문은 준비 → 진행 → 승리 3단 보드.
 * preview면 비어 있는 칸에 안내 문구를 보여 준다.
 */
export const RuleBook = ({ game, preview = false }) => {
  const theme = categoryTheme(game.category);
  return (
    <article className={`rulebook${preview ? " rulebook--preview" : ""}`} style={{ "--cat": theme.color }}>
      <header className="rulebook__head">
        <span className="rulebook__icon" aria-hidden="true">
          {theme.icon}
        </span>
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
        {(game.setup || preview) && (
          <RuleSteps tone="setup" icon="🧩" title="준비" text={game.setup} placeholder="준비 과정이 없다면 비워 두세요." />
        )}
        <RuleSteps tone="play" icon="🎲" title="진행 방법" text={game.howToPlay} />
        <RuleSteps tone="win" icon="🏆" title="승리 조건" text={game.winCondition} />
      </div>
    </article>
  );
};
