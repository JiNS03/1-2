import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useGames } from "../hooks/useGames.js";
import { CATEGORIES, categoryTheme } from "../lib/constants.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { BoardPath } from "../components/BoardPath.jsx";
import { Button } from "../components/Button.jsx";
import { Dice } from "../components/Dice.jsx";
import { DiceRoller } from "../components/DiceRoller.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { GameList } from "../components/GameList.jsx";

const HOW_TO = [
  { title: "고르기", desc: "카테고리 · 인원으로 찾기", to: "/games", color: "#2b59c3" },
  { title: "읽기", desc: "준비 → 진행 → 승리", to: "/games", color: "#1f9e6e" },
  { title: "플레이", desc: "친구들과 바로 시작", color: "#f2b632" },
  { title: "등록", desc: "아는 룰 공유하기", to: "/games/new", color: "#d9423a" },
];

/** 섹션 제목: 게임 박스 옆면 라벨처럼 */
const SectionTitle = ({ id, kicker, children }) => (
  <div className="section-title">
    <span className="section-title__kicker">{kicker}</span>
    <h2 id={id}>{children}</h2>
  </div>
);

/**
 * 홈 = 게임 박스를 열면 나오는 구성
 * 박스 표지(히어로) → 오늘의 게임 주사위 → 플레이 방법 보드판 → 카테고리 카드 패 → 최근 룰
 */
export const HomePage = () => {
  const { games, status, error, reload } = useGames();
  const recent = useMemo(() => games.slice(0, 3), [games]);

  return (
    <>
      {/* ---------- 게임 박스 표지 ---------- */}
      <section className="box-cover">
        <div className="box-cover__text">
          <p className="box-cover__edition">보드게임 룰 가이드 · 기본판</p>
          <h1 className="box-cover__title">
            룰북 없이도
            <br />
            <strong>3분이면 시작!</strong>
          </h1>
          <p className="box-cover__desc">복잡한 설명서 대신, 준비 · 진행 · 승리 조건 세 단계로 정리한 보드게임 룰을 만나 보세요.</p>
          <ul className="box-cover__specs" aria-label="게임 정보">
            <li>
              <span aria-hidden="true">👥</span> 1명~
            </li>
            <li>
              <span aria-hidden="true">⏳</span> 3분
            </li>
            <li>
              <span aria-hidden="true">🎂</span> 누구나
            </li>
          </ul>
          <div className="box-cover__actions">
            <Button to="/games">룰 둘러보기</Button>
            <Button to="/games/new" variant="secondary">
              룰 등록하기
            </Button>
          </div>
        </div>

        <div className="hero__table" aria-hidden="true">
          <div className="hero__board">
            {Array.from({ length: 16 }, (_, i) => (
              <span key={i} />
            ))}
          </div>
          <Dice value={6} size={64} className="hero__dice hero__dice--a" />
          <Dice value={3} size={52} color="#d9423a" pipColor="#fff" className="hero__dice hero__dice--b" />
          <span className="hero__pawn hero__pawn--red" />
          <span className="hero__pawn hero__pawn--blue" />
          <span className="hero__pawn hero__pawn--yellow" />
          <span className="hero__card hero__card--1">♠</span>
          <span className="hero__card hero__card--2">♥</span>
          <span className="hero__token">★</span>
        </div>
      </section>

      {/* ---------- 오늘의 게임 ---------- */}
      <section className="home-section" aria-labelledby="roll-title">
        <SectionTitle id="roll-title" kicker="ROLL THE DICE">
          오늘 뭐 하지?
        </SectionTitle>
        <AsyncView status={status} error={error} onRetry={reload} isEmpty={games.length === 0} empty={<EmptyState message="아직 등록된 룰이 없습니다." />}>
          {() => <DiceRoller games={games} />}
        </AsyncView>
      </section>

      {/* ---------- 플레이 방법 보드판 ---------- */}
      <section className="home-section" aria-labelledby="how-title">
        <SectionTitle id="how-title" kicker="HOW TO PLAY">
          이렇게 즐겨요
        </SectionTitle>
        <BoardPath steps={HOW_TO} />
      </section>

      {/* ---------- 카테고리 카드 패 ---------- */}
      <section className="home-section" aria-labelledby="cat-title">
        <SectionTitle id="cat-title" kicker="PICK A CARD">
          카테고리 카드를 뽑아요
        </SectionTitle>
        <ul className="card-hand">
          {CATEGORIES.map((c, i) => {
            const theme = categoryTheme(c);
            return (
              <li key={c} style={{ "--i": i - (CATEGORIES.length - 1) / 2, "--cat": theme.color }}>
                <Link to={`/games?category=${encodeURIComponent(c)}`} className="play-card">
                  <span className="play-card__corner">{c[0]}</span>
                  <span className="play-card__icon" aria-hidden="true">
                    {theme.icon}
                  </span>
                  <span className="play-card__name">{c}</span>
                  <span className="play-card__corner play-card__corner--bottom">{c[0]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- 최근 룰 ---------- */}
      <section className="home-section" aria-labelledby="recent-title">
        <div className="home-section__head">
          <SectionTitle id="recent-title" kicker="NEW ARRIVALS">
            최근 등록된 룰
          </SectionTitle>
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
