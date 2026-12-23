import { Icon } from "./Icon.jsx";

/** 빈 상태: 아이콘(이름) + 메시지 + (있으면) 다음 행동 버튼 */
export const EmptyState = ({ icon = "dice", message = "표시할 데이터가 없습니다.", action }) => (
  <div className="state state--empty">
    <span className="state__icon">
      <Icon name={icon} size={34} />
    </span>
    <p className="state__title">{message}</p>
    {action}
  </div>
);
