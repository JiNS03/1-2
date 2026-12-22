import { formatPlayers, formatPlayTime } from "../lib/format.js";

/** 인원 · 시간 (compact면 카드용, 아니면 카테고리까지 칩으로) */
export const GameMeta = ({ game, compact = false }) => (
  <ul className={`game-meta${compact ? " game-meta--compact" : ""}`}>
    <li>
      <span aria-hidden="true">👥</span> {formatPlayers(game.playersMin, game.playersMax)}
    </li>
    <li>
      <span aria-hidden="true">⏳</span> {formatPlayTime(game.playTime)}
    </li>
    {!compact && (
      <li>
        <span aria-hidden="true">🏷️</span> {game.category}
      </li>
    )}
  </ul>
);
