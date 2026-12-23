import { memo } from "react";
import { Link } from "react-router-dom";
import { categoryTheme } from "../lib/constants.js";
import { DifficultyBadge } from "./Badge.jsx";
import { GameMeta } from "./GameMeta.jsx";

/**
 * 목록의 게임 카드 — 위쪽은 카테고리 색을 옅게 깐 그림 칸, 아래는 이름 · 소개 · 정보
 * React.memo: 필터를 바꿔도 game 객체가 같은 카드는 다시 그리지 않는다.
 */
export const GameCard = memo(function GameCard({ game }) {
  const theme = categoryTheme(game.category);
  return (
    <article className="card game-card" style={{ "--cat": theme.color }}>
      <Link to={`/games/${game.id}`} className="game-card__link">
        <div className="game-card__lid">
          <span className="game-card__icon" aria-hidden="true">
            {theme.icon}
          </span>
          <span className="game-card__cat">{game.category}</span>
        </div>
        <div className="game-card__body">
          <h3 className="game-card__title">{game.title}</h3>
          <p className="game-card__summary">{game.summary}</p>
          <div className="game-card__foot">
            <GameMeta game={game} compact />
            <DifficultyBadge level={game.difficulty} />
          </div>
        </div>
      </Link>
    </article>
  );
});
