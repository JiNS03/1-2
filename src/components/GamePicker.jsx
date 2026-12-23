import { Link } from "react-router-dom";
import { scorerFor } from "../lib/scoring.js";
import { Drawer } from "./Drawer.jsx";

/** "점수 계산하기" 팝업: 게임을 고르면 그 게임의 점수 계산 탭으로 간다 */
export const GamePicker = ({ open, onClose, games }) => (
  <Drawer open={open} onClose={onClose} title="어떤 게임 점수를 계산할까요?" side="center">
    <ul className="picker-list">
      {games.map((g) => (
        <li key={g.id}>
          <Link to={`/games/${g.id}?tab=score`} className="picker-item" onClick={onClose}>
            <strong>{g.title}</strong>
            <small>{scorerFor(g).mode === "tally" ? "승패 기록" : "점수 계산"}</small>
          </Link>
        </li>
      ))}
    </ul>
    <p className="picker-more">
      지난 결과는{" "}
      <Link to="/records" onClick={onClose}>
        점수 기록장
      </Link>
      에서 볼 수 있어요.
    </p>
  </Drawer>
);
