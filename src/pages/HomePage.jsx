import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useGames } from "../hooks/useGames.js";
import { CATEGORIES, categoryTheme } from "../lib/constants.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { Dice } from "../components/Dice.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { GameList } from "../components/GameList.jsx";

/** 홈: 게임 테이블 히어로 + 카테고리 바로가기 + 최근 등록된 룰 3개 */
export const HomePage = () => {
  const { games, status, error, reload } = useGames();
  const recent = useMemo(() => games.slice(0, 3), [games]);

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <p className="hero__eyebrow">BOARD GAME RULE GUIDE</p>
          <h1 className="hero__title">
            룰북 없이도,
            <br />
            <strong>3분이면 시작</strong>
          </h1>
          <p className="hero__desc">준비 · 진행 · 승리 조건 세 단계로 보드게임 룰을 정리합니다. 아는 게임이 있다면 직접 등록해 주세요.</p>
          <div className="hero__actions">
            <Button to="/games">룰 둘러보기</Button>
            <Button to="/games/new" variant="secondary">
              룰 등록하기
            </Button>
          </div>
        </div>

        {/* 장식: 펠트 테이블 위 주사위 · 말 · 카드 */}
        <div className="hero__table" aria-hidden="true">
          <div className="hero__board">
            {Array.from({ length: 16 }, (_, i) => (
              <span key={i} />
            ))}
          </div>
          <Dice value={6} size={64} className="hero__dice hero__dice--a" />
          <Dice value={3} size={52} color="#c2541c" pipColor="#fff" className="hero__dice hero__dice--b" />
          <span className="hero__pawn hero__pawn--red" />
          <span className="hero__pawn hero__pawn--blue" />
          <span className="hero__pawn hero__pawn--yellow" />
          <span className="hero__card hero__card--1">♠</span>
          <span className="hero__card hero__card--2">♥</span>
          <span className="hero__token">★</span>
        </div>
      </section>

      <section className="home-section" aria-labelledby="cat-title">
        <h2 id="cat-title" className="home-section__title">
          카테고리로 찾기
        </h2>
        <ul className="cat-tiles">
          {CATEGORIES.map((c) => {
            const theme = categoryTheme(c);
            return (
              <li key={c}>
                <Link to={`/games?category=${encodeURIComponent(c)}`} className="cat-tile" style={{ "--cat": theme.color }}>
                  <span aria-hidden="true">{theme.icon}</span>
                  {c}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="recent-title">
        <div className="home-section__head">
          <h2 id="recent-title" className="home-section__title">
            최근 등록된 룰
          </h2>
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
