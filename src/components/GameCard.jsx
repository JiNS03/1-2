import { memo } from "react";
import { Link } from "react-router-dom";
import { categoryTheme } from "../lib/constants.js";
import { DifficultyBadge } from "./Badge.jsx";
import { GameMeta } from "./GameMeta.jsx";
import { Icon } from "./Icon.jsx";

/**
 * 목록의 게임 카드 — 레트로 게임 상자
 * 위: 상자 뚜껑 그림(표지, 없으면 카테고리 아이콘) / 아래: 카테고리 색 띠 위의 게임 이름(상자 옆면) · 소개 · 정보
 * React.memo: 필터를 바꿔도 game 객체가 같은 카드는 다시 그리지 않는다.
 */
export const GameCard = memo(function GameCard({ game }) {
  const theme = categoryTheme(game.category);
  return (
    <article className="card game-card" style={{ "--cat": theme.color }}>
      <Link to={`/games/${game.id}`} className="game-card__link">
        <div className={`game-card__lid${game.coverUrl ? " has-cover" : ""}`}>
          {game.coverUrl ? (
            <img src={game.coverUrl} alt="" className="game-card__cover" loading="lazy" />
          ) : (
            <span className="game-card__icon">
              <Icon name={theme.icon} size={48} strokeWidth={1.6} />
            </span>
          )}
          <span className="game-card__cat">{game.category}</span>
        </div>
        <div className="game-card__band">
          <h3 className="game-card__title">{game.title}</h3>
        </div>
        <div className="game-card__body">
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
