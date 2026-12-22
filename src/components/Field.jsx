/**
 * 라벨 + 입력 + 에러 메시지 묶음
 * as: "input" | "textarea" | "select"   (select는 options를 받는다)
 * error가 있으면 빨간 테두리 + 메시지, hint는 보조 설명(글자 수 등)
 */
export const Field = ({ label, name, as = "input", error, hint, required = false, options = [], ...rest }) => {
  const id = `field-${name}`;
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name,
    className: `field__control${error ? " is-invalid" : ""}`,
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy,
    "aria-required": required || undefined,
    ...rest,
  };

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
        {required && <span className="field__required" aria-hidden="true"> *</span>}
      </label>

      {as === "textarea" && <textarea {...common} />}
      {as === "select" && (
        <select {...common}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      )}
      {as === "input" && <input {...common} />}

      <div className="field__meta">
        {error ? (
          <p id={`${id}-error`} className="field__error" role="alert">
            {error}
          </p>
        ) : (
          <span />
        )}
        {hint && (
          <span id={`${id}-hint`} className="field__hint">
            {hint}
          </span>
        )}
      </div>
    </div>
  );
};
