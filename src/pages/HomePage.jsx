import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useGames } from "../hooks/useGames.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { GameList } from "../components/GameList.jsx";
import { GamePicker } from "../components/GamePicker.jsx";
import { Icon } from "../components/Icon.jsx";
import { SearchBox } from "../components/SearchBox.jsx";

const HOME_LIMIT = 8;

/**
 * 홈 — 꼭 필요한 것만
 * 인사 + 검색 → [룰 보기 / 점수 계산하기] → 게임 목록
 * (카테고리 · 주사위 추천 · 룰 올리기는 헤더의 "메뉴"에)
 */
export const HomePage = () => {
  const { games, status, error, reload } = useGames();
  const [pickerOpen, setPickerOpen] = useState(false);
  const shown = useMemo(() => games.slice(0, HOME_LIMIT), [games]);
  const suggestions = useMemo(() => games.slice(0, 3).map((g) => g.title), [games]);

  return (
    <>
      <section className="hero">
        <p className="hero__kicker">어서 오세요</p>
        <h1 className="hero__title">오늘은 어떤 게임 할까요?</h1>
        <p className="hero__desc">하는 법은 차근차근 알려 드리고, 점수는 대신 계산해 드릴게요.</p>
        <SearchBox suggestions={suggestions} />
      </section>

      <section className="ways" aria-label="무엇을 할까요">
        <Link to="/games" className="way way--rules">
          <span className="way__icon">
            <Icon name="play" size={28} />
          </span>
          <span className="way__title">룰 보기</span>
          <span className="way__desc">준비부터 승리 조건까지 차례대로</span>
        </Link>
        <button type="button" className="way way--score" onClick={() => setPickerOpen(true)} disabled={status !== "success" || games.length === 0}>
          <span className="way__icon">
            <Icon name="win" size={28} />
          </span>
          <span className="way__title">점수 계산하기</span>
          <span className="way__desc">게임을 고르면 합계 · 순위를 내 드려요</span>
        </button>
      </section>

      <section className="home-section" aria-labelledby="list-title">
        <div className="section-row">
          <h2 id="list-title" className="section-head">
            게임 고르기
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

      <GamePicker open={pickerOpen} onClose={() => setPickerOpen(false)} games={games} />
    </>
  );
};
