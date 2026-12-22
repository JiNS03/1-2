import { Spinner } from "./Spinner.jsx";

/** 로딩 상태: 모든 화면이 같은 모양을 쓴다 */
export const Loading = ({ message = "불러오는 중입니다…" }) => (
  <div className="state state--loading" role="status" aria-live="polite">
    <Spinner size="lg" />
    <p>{message}</p>
  </div>
);
