import { useGames } from "../hooks/useGames.js";
import { AsyncView } from "./AsyncView.jsx";
import { DiceRoller } from "./DiceRoller.jsx";
import { Drawer } from "./Drawer.jsx";

/** 헤더의 "주사위" 버튼 팝업: 오늘 할 게임을 주사위로 골라 준다 */
export const DicePopup = ({ open, onClose }) => (
  <Drawer open={open} onClose={onClose} title="뭘 할지 못 정하겠다면" side="center">
    {open && <DiceBody onClose={onClose} />}
  </Drawer>
);

/** 팝업이 열렸을 때만 게임 목록을 불러온다. 추천된 게임 링크를 누르면 팝업이 닫힌다 */
const DiceBody = ({ onClose }) => {
  const { games, status, error, reload } = useGames();
  return (
    <div className="dice-popup" onClickCapture={(e) => e.target.closest("a") && onClose()}>
      <p className="dice-popup__desc">주사위한테 맡겨 보세요. 하나 골라 드릴게요.</p>
      <AsyncView status={status} error={error} onRetry={reload} isEmpty={games.length === 0} empty={<p>아직 등록된 게임이 없어요.</p>}>
        {() => <DiceRoller games={games} />}
      </AsyncView>
    </div>
  );
};
