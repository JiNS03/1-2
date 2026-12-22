/** 알림 한 개 (type: success | error) */
export const Toast = ({ type = "success", message, onClose }) => (
  <div className={`toast toast--${type}`}>
    <span aria-hidden="true">{type === "success" ? "✅" : "⚠️"}</span>
    <p>{message}</p>
    <button type="button" className="toast__close" onClick={onClose} aria-label="알림 닫기">
      ×
    </button>
  </div>
);
