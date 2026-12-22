import { useEffect, useRef } from "react";
import { Button } from "./Button.jsx";

/**
 * 확인 대화상자 (삭제 확인 등)
 * open이 true일 때만 그린다. Esc · 배경 클릭으로 닫힌다(진행 중에는 닫히지 않음).
 */
export const ConfirmDialog = ({ open, title, message, confirmLabel = "확인", pending = false, error, onConfirm, onCancel }) => {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && !pending && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, pending, onCancel]);

  if (!open) return null;

  return (
    <div className="dialog-backdrop" onClick={() => !pending && onCancel()}>
      <div className="dialog card" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(e) => e.stopPropagation()}>
        <h2 id="dialog-title" className="dialog__title">
          {title}
        </h2>
        <p>{message}</p>
        {error && (
          <p className="form-alert" role="alert">
            <strong>삭제에 실패했습니다.</strong> {error.message}
          </p>
        )}
        <div className="dialog__actions">
          <Button ref={cancelRef} variant="ghost" onClick={onCancel} disabled={pending}>
            취소
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={pending}>
            {pending ? "삭제 중…" : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};
