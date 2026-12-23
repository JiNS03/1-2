import { Button } from "./Button.jsx";
import { Icon } from "./Icon.jsx";

/** 에러 상태: 메시지 + (있으면) 다시 시도 버튼 */
export const ErrorState = ({ message = "요청에 실패했습니다. 다시 시도하세요.", detail, onRetry }) => (
  <div className="state state--error" role="alert">
    <span className="state__icon">
      <Icon name="alert" size={34} />
    </span>
    <p className="state__title">{message}</p>
    {detail && <p className="state__detail">{detail}</p>}
    {onRetry && (
      <Button variant="secondary" onClick={onRetry}>
        다시 시도
      </Button>
    )}
  </div>
);
