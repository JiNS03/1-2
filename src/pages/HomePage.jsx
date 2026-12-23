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
import { SearchBox } from "../components/SearchBox.jsx";

const HOW_TO = [
  { title: "고르기", desc: "검색 · 카테고리 · 인원", to: "/games", color: "#2b59c3" },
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
 * 홈 — "룰을 빨리 찾는 것"이 가장 앞에 오도록 배치
 * 1) 표지 + 검색창(첫 화면에서 바로 찾기)  2) 카테고리 바로가기  3) 최근 룰
 * 4) 주사위 추천(고민될 때)  5) 사용법(처음 온 사람용)
 */
export const HomePage = () => {
  const { games, status, error, reload } = useGames();
  const recent = useMemo(() => games.slice(0, 3), [games]);
  // 카테고리별 개수: 비어 있는 카테고리는 눌러도 허탕이므로 개수를 같이 보여 준다
  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c, games.filter((g) => g.category === c).length])),
    [games],
  );
  const suggestions = useMemo(() => games.slice(0, 3).map((g) => g.title), [games]);

  return (
    <>
      {/* ---------- 1. 표지 + 검색 ---------- */}
      <section className="box-cover">
        <div className="box-cover__text">
          <p className="box-cover__edition">보드게임 룰 가이드</p>
          <h1 className="box-cover__title">
            룰북 없이도
            <br />
            <strong>3분이면 시작!</strong>
          </h1>
          <p className="box-cover__desc">준비 · 진행 · 승리 조건 세 단계로 정리한 보드게임 룰을 찾아보세요.</p>
          <SearchBox suggestions={suggestions} />
          <div className="box-cover__actions">
            <Button to="/games" variant="secondary">
              전체 룰 보기{status === "success" && ` (${games.length})`}
            </Button>
            <Button to="/games/new" variant="ghost">
              + 룰 등록하기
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

      {/* ---------- 2. 카테고리 ---------- */}
      <section className="home-section" aria-labelledby="cat-title">
        <SectionTitle id="cat-title" kicker="PICK A CARD">
          카테고리로 찾기
        </SectionTitle>
        <ul className="card-row">
          {CATEGORIES.map((c) => {
            const theme = categoryTheme(c);
            return (
              <li key={c} style={{ "--cat": theme.color }}>
                <Link to={`/games?category=${encodeURIComponent(c)}`} className="play-card">
                  <span className="play-card__icon" aria-hidden="true">
                    {theme.icon}
                  </span>
                  <span className="play-card__name">{c}</span>
                  {status === "success" && <span className="play-card__count">{counts[c]}개</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- 3. 최근 룰 ---------- */}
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

      {/* ---------- 4. 주사위 추천 ---------- */}
      {status === "success" && games.length > 0 && (
        <section className="home-section" aria-labelledby="roll-title">
          <SectionTitle id="roll-title" kicker="ROLL THE DICE">
            뭘 할지 고민된다면?
          </SectionTitle>
          <DiceRoller games={games} />
        </section>
      )}

      {/* ---------- 5. 사용법 ---------- */}
      <section className="home-section" aria-labelledby="how-title">
        <SectionTitle id="how-title" kicker="HOW TO PLAY">
          이렇게 즐겨요
        </SectionTitle>
        <BoardPath steps={HOW_TO} />
      </section>
    </>
  );
};
