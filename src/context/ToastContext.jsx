import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { Toast } from "../components/Toast.jsx";

/**
 * 전역 알림(토스트) 상태
 * 페이지가 바뀌어도(저장 후 상세로 이동 등) 알림이 남아 있어야 해서 App 최상단에 둔다.
 */
const ToastContext = createContext(null);
const DURATION = 3000;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  const show = useCallback(
    (message, type = "success") => {
      const id = nextId.current++;
      setToasts((list) => [...list, { id, message, type }]);
      setTimeout(() => dismiss(id), DURATION);
    },
    [dismiss],
  );

  // show가 바뀌지 않으므로 value도 그대로 → 알림을 쓰기만 하는 컴포넌트는 다시 그려지지 않는다
  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toasts.map((t) => (
          <Toast key={t.id} type={t.type} message={t.message} onClose={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast는 ToastProvider 안에서만 쓸 수 있습니다.");
  return context;
};
