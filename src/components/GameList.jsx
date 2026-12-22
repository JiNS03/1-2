import { GameCard } from "./GameCard.jsx";

/** 게임 카드 그리드 */
export const GameList = ({ games }) => (
  <ul className="game-list">
    {games.map((game) => (
      <li key={game.id}>
        <GameCard game={game} />
      </li>
    ))}
  </ul>
);
