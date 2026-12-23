import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./Icon.jsx";

/**
 * 옆에서 밀려 나오는 메뉴 / 가운데 팝업 공용 틀
 * side: "right"(옆 메뉴) | "center"(팝업)
 * Esc · 배경 클릭 · 닫기 버튼으로 닫힌다. 열리면 닫기 버튼에 포커스, 닫히면 원래 버튼으로 돌아간다.
 */
export const Drawer = ({ open, onClose, title, side = "right", children }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const before = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      before?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className={`drawer-backdrop drawer-backdrop--${side}`} onClick={onClose}>
      <div className={`drawer drawer--${side}`} role="dialog" aria-modal="true" aria-labelledby="drawer-title" onClick={(e) => e.stopPropagation()}>
        <div className="drawer__head">
          <h2 id="drawer-title" className="drawer__title">
            {title}
          </h2>
          <button ref={closeRef} type="button" className="drawer__close" aria-label="닫기" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className="drawer__body">{children}</div>
      </div>
    </div>,
    document.body,
  );
};
