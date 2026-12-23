import { useEffect, useId, useRef } from "react";
import { useMutation } from "../hooks/useMutation.js";
import { checkImage, uploadImage } from "../lib/gamesApi.js";
import { Spinner } from "./Spinner.jsx";
import { Icon } from "./Icon.jsx";

/**
 * 사진 한 장 고르기 · 올리기
 * 파일을 고르면 바로 업로드 → 성공하면 onChange(name, 주소)로 폼 값에 넣는다.
 * onBusy(true/false): 올리는 동안 폼 제출을 막을 수 있게 부모에 알린다.
 * hint: 어떤 사진이 좋은지 안내 문구
 */
export const ImageField = ({ label, name, value, onChange, onBusy, hint, disabled = false, wide = false }) => {
  const id = useId();
  const inputRef = useRef(null);
  const upload = useMutation(uploadImage);

  useEffect(() => {
    onBusy?.(name, upload.pending);
  }, [name, upload.pending, onBusy]);

  const pick = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // 같은 파일을 다시 골라도 동작하게
    if (!file) return;
    const url = await upload.run(file);
    if (url) onChange(name, url);
  };

  // 업로드 전에 형식 · 크기를 먼저 알려 줄 수 있게 (useMutation의 에러로 보여 준다)
  const accept = "image/jpeg,image/png,image/webp,image/gif";
  const busy = disabled || upload.pending;

  return (
    <div className={`image-field${wide ? " image-field--wide" : ""}`}>
      <span className="field__label" id={`${id}-label`}>
        {label}
      </span>
      <div className={`image-field__box${value ? " has-image" : ""}`}>
        {value ? (
          <img src={value} alt={`${label} 미리보기`} className="image-field__preview" />
        ) : (
          <span className="image-field__empty">
            <Icon name="image" size={30} strokeWidth={1.6} />
          </span>
        )}
        {upload.pending && (
          <span className="image-field__loading">
            <Spinner size="md" /> 올리는 중…
          </span>
        )}
      </div>
      <div className="image-field__actions">
        <button type="button" className="btn btn--secondary btn--sm" onClick={() => inputRef.current?.click()} disabled={busy} aria-describedby={`${id}-label`}>
          {value ? "바꾸기" : "사진 고르기"}
        </button>
        {value && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onChange(name, "")} disabled={busy}>
            빼기
          </button>
        )}
      </div>
      <input ref={inputRef} type="file" accept={accept} className="sr-only" tabIndex={-1} onChange={pick} aria-label={`${label} 파일 선택`} />
      {upload.error ? (
        <p className="field__error" role="alert">
          {upload.error.message}
        </p>
      ) : (
        hint && <p className="field__hint image-field__hint">{hint}</p>
      )}
    </div>
  );
};

export { checkImage };
