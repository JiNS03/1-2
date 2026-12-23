import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useGames } from "../hooks/useGames.js";
import { CATEGORIES, categoryTheme } from "../lib/constants.js";
import { scorerFor } from "../lib/scoring.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { DiceRoller } from "../components/DiceRoller.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { GameList } from "../components/GameList.jsx";
import { Icon } from "../components/Icon.jsx";
import { SearchBox } from "../components/SearchBox.jsx";

const HOME_LIMIT = 6;

/**
 * 홈 — 보드게임 카페 칠판
 * 칠판 인사 + 검색 → [룰 보기 / 점수 계산] 두 갈래 → 카테고리 → 게임 목록 → 주사위 → 룰 나눠 주기
 */
export const HomePage = () => {
  const { games, status, error, reload } = useGames();
  const shown = useMemo(() => games.slice(0, HOME_LIMIT), [games]);
  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c, games.filter((g) => g.category === c).length])),
    [games],
  );
  const suggestions = useMemo(() => games.slice(0, 3).map((g) => g.title), [games]);
  const today = useMemo(() => games.slice(0, 4), [games]);
  const ready = status === "success";

  return (
    <>
      {/* ---------- 칠판 ---------- */}
      <section className="board">
        <div className="board__text">
          <p className="board__kicker">어서 오세요! 보드게임 카페 룰북이에요</p>
          <h1 className="board__title">
            오늘은 <em>무슨 게임</em>
            <br />
            해볼까요?
          </h1>
          <p className="board__desc">룰을 몰라도 괜찮아요. 하는 법은 차근차근 알려 드리고, 점수는 대신 계산해 드릴게요.</p>
          <SearchBox suggestions={suggestions} />
        </div>

        {today.length > 0 && (
          <div className="board__menu" aria-label="오늘의 추천">
            <p className="board__menu-title">오늘의 추천</p>
            <ul>
              {today.map((g) => (
                <li key={g.id}>
                  <Link to={`/games/${g.id}`}>
                    <span>{g.title}</span>
                    <i aria-hidden="true" />
                    <span>
                      {g.playersMin}~{g.playersMax}인
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* ---------- 두 갈래 ---------- */}
      <section className="home-section ways" aria-label="무엇을 할까요">
        <Link to="/games" className="way way--rules">
          <span className="way__icon">
            <Icon name="play" size={34} />
          </span>
          <span className="way__title">룰 보기</span>
          <span className="way__desc">처음 하는 게임도 준비 · 진행 · 승리 조건까지 차례대로</span>
        </Link>
        <a href="#score-pick" className="way way--score">
          <span className="way__icon">
            <Icon name="win" size={34} />
          </span>
          <span className="way__title">점수 계산하기</span>
          <span className="way__desc">게임을 고르면 그 게임 방식대로 합계 · 순위를 내 드려요</span>
        </a>
      </section>

      {/* ---------- 점수 계산할 게임 고르기 ---------- */}
      {ready && games.length > 0 && (
        <section id="score-pick" className="home-section" aria-labelledby="score-pick-title">
          <h2 id="score-pick-title" className="section-head">
            어떤 게임 점수를 계산할까요?
          </h2>
          <ul className="score-pick">
            {games.map((g) => (
              <li key={g.id}>
                <Link to={`/games/${g.id}?tab=score`} className="score-pick__item">
                  <strong>{g.title}</strong>
                  <small>{scorerFor(g).mode === "tally" ? "승패 기록" : "점수 계산"}</small>
                </Link>
              </li>
            ))}
          </ul>
          <p className="score-pick__more">
            지난 결과는 <Link to="/records">점수 기록장</Link>에 모여 있어요.
          </p>
        </section>
      )}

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
                  <span className="cat-chip__icon">
                    <Icon name={theme.icon} size={26} />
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
            지금 볼 수 있는 룰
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
        <span className="contribute__icon">
          <Icon name="pencil" size={30} />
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
