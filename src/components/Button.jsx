import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { Spinner } from "./Spinner.jsx";

/**
 * 버튼 / 링크 버튼
 * variant: primary | secondary | danger | ghost
 * to가 있으면 라우터 Link로, loading이면 스피너 + 비활성화
 * forwardRef: 대화상자가 열릴 때 버튼에 포커스를 줄 수 있게
 */
export const Button = forwardRef(function Button(
  { variant = "primary", to, loading = false, disabled, children, className = "", ...rest },
  ref,
) {
  const classes = `btn btn--${variant} ${className}`.trim();

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button ref={ref} type="button" className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
});
