import { Dice } from "./Dice.jsx";

/** 로딩 상태: 주사위 두 개가 구르는 모양. 모든 화면이 같은 모양을 쓴다 */
export const Loading = ({ message = "불러오는 중입니다…" }) => (
  <div className="state state--loading" role="status" aria-live="polite">
    <div className="state__dice">
      <Dice value={5} size={44} rolling />
      <Dice value={3} size={44} rolling color="#c8402f" pipColor="#f6ecd6" className="dice--delay" />
    </div>
    <p>{message}</p>
  </div>
);
