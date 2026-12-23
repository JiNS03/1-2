import { Icon } from "./Icon.jsx";

/** 알림 한 개 (type: success | error) */
export const Toast = ({ type = "success", message, onClose }) => (
  <div className={`toast toast--${type}`}>
    <Icon name={type === "success" ? "check" : "alert"} size={20} />
    <p>{message}</p>
    <button type="button" className="toast__close" onClick={onClose} aria-label="알림 닫기">
      <Icon name="close" size={14} />
    </button>
  </div>
);
