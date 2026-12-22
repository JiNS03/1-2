import { memo } from "react";
import { Link } from "react-router-dom";
import { DifficultyBadge } from "./Badge.jsx";
import { GameMeta } from "./GameMeta.jsx";

/**
 * 목록의 게임 카드
 * React.memo: 필터를 바꿔도 game 객체가 같은 카드는 다시 그리지 않는다.
 */
export const GameCard = memo(function GameCard({ game }) {
  return (
    <article className="card game-card">
      <Link to={`/games/${game.id}`} className="game-card__link">
        <div className="game-card__head">
          <h3 className="game-card__title">{game.title}</h3>
          <DifficultyBadge level={game.difficulty} />
        </div>
        <p className="game-card__summary">{game.summary}</p>
        <GameMeta game={game} compact />
      </Link>
    </article>
  );
});
