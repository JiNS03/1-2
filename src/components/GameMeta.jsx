import { formatPlayers, formatPlayTime } from "../lib/format.js";
import { Icon } from "./Icon.jsx";

/** 인원 · 시간 (compact면 카드용, 아니면 카테고리까지) — 상자 옆면의 도장처럼 */
export const GameMeta = ({ game, compact = false }) => (
  <ul className={`game-meta${compact ? " game-meta--compact" : ""}`}>
    <li>
      <Icon name="players" size={compact ? 15 : 17} /> {formatPlayers(game.playersMin, game.playersMax)}
    </li>
    <li>
      <Icon name="time" size={compact ? 15 : 17} /> {formatPlayTime(game.playTime)}
    </li>
    {!compact && (
      <li>
        <Icon name="tag" size={17} /> {game.category}
      </li>
    )}
  </ul>
);
