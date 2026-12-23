import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useGames } from "../hooks/useGames.js";
import { CATEGORIES, categoryTheme } from "../lib/constants.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { Dice } from "../components/Dice.jsx";
import { DiceRoller } from "../components/DiceRoller.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { GameList } from "../components/GameList.jsx";
import { SearchBox } from "../components/SearchBox.jsx";

const HOME_LIMIT = 6;

/**
 * 홈 — 보드게임 카페 메뉴판처럼
 * 인사 + 검색 → 카테고리 → 게임 목록 → (고민되면) 주사위 → 룰 나눠 주기
 */
export const HomePage = () => {
  const { games, status, error, reload } = useGames();
  const shown = useMemo(() => games.slice(0, HOME_LIMIT), [games]);
  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c, games.filter((g) => g.category === c).length])),
    [games],
  );
  const suggestions = useMemo(() => games.slice(0, 3).map((g) => g.title), [games]);
  const ready = status === "success";

  return (
    <>
      {/* ---------- 인사 + 검색 ---------- */}
      <section className="welcome">
        <div className="welcome__text">
          <p className="welcome__hello">어서 오세요 👋</p>
          <h1 className="welcome__title">오늘은 어떤 게임 할까요?</h1>
          <p className="welcome__desc">
            두꺼운 설명서는 덮어 두세요.
            <br />
            준비하는 법, 하는 법, 이기는 법만 쏙쏙 골라 정리해 뒀어요.
          </p>
          <SearchBox suggestions={suggestions} />
        </div>
        <div className="welcome__art" aria-hidden="true">
          <Dice value={5} size={76} className="welcome__dice welcome__dice--a" />
          <Dice value={2} size={58} color="#e8735a" pipColor="#fff" className="welcome__dice welcome__dice--b" />
          <span className="welcome__pawn" />
          <span className="welcome__meeple">♟</span>
        </div>
      </section>

      {/* ---------- 카테고리 ---------- */}
      <section className="home-section" aria-labelledby="cat-title">
        <h2 id="cat-title" className="section-head">
          어떤 게임이 끌리세요?
        </h2>
        <ul className="cat-chips">
          {CATEGORIES.map((c) => {
            const theme = categoryTheme(c);
            return (
              <li key={c}>
                <Link to={`/games?category=${encodeURIComponent(c)}`} className="cat-chip" style={{ "--cat": theme.color }}>
                  <span className="cat-chip__icon" aria-hidden="true">
                    {theme.icon}
                  </span>
                  <span className="cat-chip__name">{c}</span>
                  {ready && <span className="cat-chip__count">{counts[c]}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- 게임 목록 ---------- */}
      <section className="home-section" aria-labelledby="list-title">
        <div className="section-row">
          <h2 id="list-title" className="section-head">
            지금 볼 수 있는 룰{ready && <small> {games.length}개</small>}
          </h2>
          {games.length > HOME_LIMIT && (
            <Link to="/games" className="more-link">
              전부 보기 →
            </Link>
          )}
        </div>
        <AsyncView
          status={status}
          error={error}
          onRetry={reload}
          isEmpty={shown.length === 0}
          empty={<EmptyState message="아직 등록된 룰이 없어요." action={<Button to="/games/new">첫 번째 룰 올리기</Button>} />}
        >
          {() => <GameList games={shown} />}
        </AsyncView>
      </section>

      {/* ---------- 주사위 추천 ---------- */}
      {ready && games.length > 1 && (
        <section className="home-section pick" aria-labelledby="pick-title">
          <div className="pick__text">
            <h2 id="pick-title" className="section-head">
              뭘 할지 못 정하겠다면
            </h2>
            <p>주사위한테 맡겨 보세요. 하나 골라 드릴게요.</p>
          </div>
          <DiceRoller games={games} />
        </section>
      )}

      {/* ---------- 룰 나눠 주기 ---------- */}
      <section className="home-section contribute">
        <span className="contribute__icon" aria-hidden="true">
          ✍️
        </span>
        <div>
          <h2 className="contribute__title">찾는 게임이 없나요?</h2>
          <p>알고 있는 게임이 있다면 룰을 나눠 주세요. 다음 사람이 덜 헤맬 거예요.</p>
        </div>
        <Button to="/games/new">룰 올리기</Button>
      </section>
    </>
  );
};
