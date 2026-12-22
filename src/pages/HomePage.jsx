import { useMemo } from "react";
import { useGames } from "../hooks/useGames.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { GameList } from "../components/GameList.jsx";

/** 홈: 소개 + 최근 등록된 룰 3개 */
export const HomePage = () => {
  const { games, status, error, reload } = useGames();
  const recent = useMemo(() => games.slice(0, 3), [games]);

  return (
    <>
      <section className="hero">
        <p className="hero__eyebrow">보드게임 룰 가이드</p>
        <h1 className="hero__title">
          룰북 없이도,
          <br />
          <strong>3분이면 시작</strong>할 수 있게.
        </h1>
        <p className="hero__desc">준비 · 진행 · 승리 조건 세 단계로 보드게임 룰을 정리합니다. 아는 게임이 있다면 직접 등록해 주세요.</p>
        <div className="hero__actions">
          <Button to="/games">룰 둘러보기</Button>
          <Button to="/games/new" variant="secondary">
            룰 등록하기
          </Button>
        </div>
      </section>

      <section className="home-section" aria-labelledby="recent-title">
        <div className="home-section__head">
          <h2 id="recent-title">최근 등록된 룰</h2>
          <Button to="/games" variant="ghost">
            전체 보기 →
          </Button>
        </div>
        <AsyncView
          status={status}
          error={error}
          onRetry={reload}
          isEmpty={recent.length === 0}
          empty={<EmptyState message="아직 등록된 룰이 없습니다." action={<Button to="/games/new">첫 룰 등록하기</Button>} />}
        >
          {() => <GameList games={recent} />}
        </AsyncView>
      </section>
    </>
  );
};
