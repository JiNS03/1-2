import { useEffect, useRef, useState } from "react";
import { Button } from "./Button.jsx";
import { Dice } from "./Dice.jsx";
import { GameCard } from "./GameCard.jsx";

const ROLL_MS = 700;
const randomFace = () => 1 + Math.floor(Math.random() * 6);

/**
 * "오늘 뭐 하지?" — 주사위를 굴리면 games 중 하나를 골라 카드로 보여 준다.
 * 상태: rolling(굴리는 중) · faces(주사위 눈) · picked(뽑힌 게임)
 * 클릭 → rolling true → 0.7초 뒤 picked 변경 → 카드가 바뀌어 그려진다.
 */
export const DiceRoller = ({ games }) => {
  const [rolling, setRolling] = useState(false);
  const [faces, setFaces] = useState([3, 5]);
  const [picked, setPicked] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const roll = () => {
    if (rolling || games.length === 0) return;
    setRolling(true);
    timer.current = setTimeout(() => {
      // 같은 게임이 연달아 나오지 않게 (2개 이상일 때)
      const pool = games.length > 1 && picked ? games.filter((g) => g.id !== picked.id) : games;
      setPicked(pool[Math.floor(Math.random() * pool.length)]);
      setFaces([randomFace(), randomFace()]);
      setRolling(false);
    }, ROLL_MS);
  };

  return (
    <div className="roller">
      <div className="roller__table">
        <div className="roller__dice">
          <Dice value={faces[0]} size={72} rolling={rolling} />
          <Dice value={faces[1]} size={72} rolling={rolling} color="#d9423a" pipColor="#fff" className="dice--delay" />
        </div>
        <Button onClick={roll} disabled={rolling || games.length === 0} className="roller__button">
          {rolling ? "데굴데굴…" : picked ? "한 번 더 굴리기" : "주사위 굴리기"}
        </Button>
      </div>

      <div className="roller__result" aria-live="polite">
        {picked ? (
          <div className="roller__card" key={picked.id}>
            <p className="roller__label">오늘의 게임은…</p>
            <GameCard game={picked} />
          </div>
        ) : (
          <div className="roller__placeholder">
            <span aria-hidden="true">?</span>
            <p>주사위를 굴려서 오늘 할 게임을 뽑아 보세요</p>
          </div>
        )}
      </div>
    </div>
  );
};
