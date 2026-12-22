import { PageHeader } from "../components/PageHeader.jsx";

const FLOW = [
  ["라우팅", "URL(/games/:id) → 어떤 페이지 컴포넌트를 그릴지 결정"],
  ["컴포넌트", "페이지는 데이터 · 상태를, UI 컴포넌트는 props만 받아 그린다"],
  ["상태", "useGames · useGame 훅이 status(loading/success/error)와 데이터를 관리"],
  ["이벤트", "입력 · 클릭 · 제출 → setState"],
  ["렌더링", "바뀐 상태로 화면을 다시 그림 (목록 필터, 미리보기, 알림)"],
];

/** /about — 서비스 소개 + 데이터 흐름 설명 */
export const AboutPage = () => (
  <>
    <PageHeader title="룰북 소개" description="보드게임 룰을 '준비 · 진행 · 승리 조건' 세 단계로 정리하는 사이트입니다." />
    <section className="card about-card">
      <h2>이 사이트에서 할 수 있는 일</h2>
      <ul className="about-list">
        <li>카테고리 · 난이도 · 인원으로 게임 찾기</li>
        <li>룰을 직접 등록 · 수정 · 삭제하기 (작성 중 실시간 미리보기)</li>
        <li>등록한 룰은 Supabase 데이터베이스에 저장</li>
      </ul>
      <p className="about-note">룰 설명은 공식 룰북을 옮기지 않고 직접 요약한 글로 작성합니다.</p>
    </section>

    <section className="card about-card">
      <h2>하나의 기능이 동작하는 흐름</h2>
      <ol className="flow">
        {FLOW.map(([title, desc]) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{desc}</span>
          </li>
        ))}
      </ol>
    </section>
  </>
);
