import { DifficultyBadge } from "./Badge.jsx";
import { GameMeta } from "./GameMeta.jsx";
import { RuleSteps } from "./RuleSteps.jsx";

/**
 * 룰 설명 본문 — 상세 페이지와 폼 미리보기가 같은 컴포넌트를 쓴다.
 * preview면 비어 있는 칸에 안내 문구를 보여 준다.
 */
export const RuleBook = ({ game, preview = false }) => (
  <article className={`rulebook${preview ? " rulebook--preview" : ""}`}>
    <header className="rulebook__head">
      <div className="rulebook__title-row">
        <h2 className="rulebook__title">{game.title || (preview ? "게임 이름" : "")}</h2>
        <DifficultyBadge level={game.difficulty} />
      </div>
      <p className="rulebook__summary">{game.summary || (preview ? "한 줄 소개가 여기에 보입니다." : "")}</p>
      <GameMeta game={game} />
    </header>

    {(game.setup || preview) && <RuleSteps icon="🧩" title="준비" text={game.setup} placeholder="준비 과정이 없다면 비워 두세요." />}
    <RuleSteps icon="▶️" title="진행 방법" text={game.howToPlay} />
    <RuleSteps icon="🏆" title="승리 조건" text={game.winCondition} />
  </article>
);
