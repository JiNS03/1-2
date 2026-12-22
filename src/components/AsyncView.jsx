import { Loading } from "./Loading.jsx";
import { ErrorState } from "./ErrorState.jsx";
import { EmptyState } from "./EmptyState.jsx";

/**
 * 로딩 · 에러 · 빈 상태 분기를 한곳에 모은 컴포넌트
 * 모든 핵심 화면이 이걸 거쳐서 같은 순서 · 같은 모양으로 상태를 보여 준다.
 *   loading → <Loading/>,  error → <ErrorState/>,  isEmpty → <EmptyState/>,  그 외 → children()
 */
export const AsyncView = ({ status, error, onRetry, isEmpty = false, empty, loadingMessage, children }) => {
  if (status === "loading") return <Loading message={loadingMessage} />;
  if (status === "error") return <ErrorState detail={error?.message} onRetry={onRetry} />;
  if (isEmpty) return empty ?? <EmptyState />;
  return children();
};
