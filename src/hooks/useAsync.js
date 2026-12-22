import { useCallback, useEffect, useState } from "react";

/**
 * 비동기 조회 공통 훅
 * status: "loading" → "success" | "error"  (빈 상태는 화면에서 data로 판단)
 *
 * - deps가 바뀌면 useEffect가 다시 실행되어 새로 요청한다.
 * - 응답이 오기 전에 deps가 또 바뀌거나 컴포넌트가 사라지면(cleanup) 늦게 온 응답은 버린다.
 * - reload()는 같은 deps로 다시 요청할 때(다시 시도 버튼) 쓴다.
 */
export const useAsync = (fetcher, deps) => {
  const [state, setState] = useState({ status: "loading", data: null, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    setState((prev) => ({ ...prev, status: "loading", error: null }));

    fetcher()
      .then((data) => {
        if (!ignore) setState({ status: "success", data, error: null });
      })
      .catch((error) => {
        if (!ignore) setState({ status: "error", data: null, error });
      });

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);
  return { ...state, reload };
};
