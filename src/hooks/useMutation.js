import { useCallback, useEffect, useRef, useState } from "react";

/**
 * 등록 · 수정 · 삭제 같은 "버튼을 눌러서 하는 요청" 공통 훅
 * pending: 요청 중 (버튼 비활성화 · 스피너)
 * error  : 실패 메시지 (화면에 표시)
 * run()은 성공하면 결과를, 실패하면 null을 돌려준다 → 호출한 쪽에서 이동/알림을 결정한다.
 */
export const useMutation = (action) => {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const run = useCallback(
    async (...args) => {
      setPending(true);
      setError(null);
      try {
        return (await action(...args)) ?? true;
      } catch (err) {
        if (mounted.current) setError(err);
        return null;
      } finally {
        if (mounted.current) setPending(false);
      }
    },
    [action],
  );

  const reset = useCallback(() => setError(null), []);
  return { run, pending, error, reset };
};
