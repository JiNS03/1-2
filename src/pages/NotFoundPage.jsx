import { useLocation } from "react-router-dom";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";

/** 정의되지 않은 주소 (*) */
export const NotFoundPage = () => {
  const { pathname } = useLocation();
  return (
    <div className="not-found">
      <p className="not-found__code">404</p>
      <EmptyState icon="map" message={`'${pathname}' 페이지를 찾을 수 없습니다.`} action={<Button to="/">홈으로</Button>} />
    </div>
  );
};
