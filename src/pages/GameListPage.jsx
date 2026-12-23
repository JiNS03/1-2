import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useGames } from "../hooks/useGames.js";
import { CATEGORIES, DIFFICULTIES } from "../lib/constants.js";
import { EMPTY_FILTER, filterGames, isFiltered } from "../lib/filterGames.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { FilterBar } from "../components/FilterBar.jsx";
import { GameList } from "../components/GameList.jsx";
import { PageHeader } from "../components/PageHeader.jsx";

/** URL 쿼리(?query=&category=&difficulty=&players=) → 필터 (잘못된 값은 기본값으로) */
const readFilter = (params) => {
  const category = params.get("category");
  const difficulty = params.get("difficulty");
  const players = params.get("players");
  return {
    query: params.get("query") ?? "",
    category: CATEGORIES.includes(category) ? category : "all",
    difficulty: DIFFICULTIES.some((d) => d.value === difficulty) ? difficulty : "all",
    players: /^\d+$/.test(players ?? "") ? players : "all",
  };
};

/** 필터 → URL 쿼리 (기본값은 빼서 주소를 짧게) */
const toParams = (filter) =>
  Object.fromEntries(Object.entries(filter).filter(([key, value]) => value !== EMPTY_FILTER[key]));

/**
 * /games — 룰 목록
 * 서버 데이터(games)는 훅이, 필터는 URL 쿼리가 갖는다.
 *  - 상세를 봤다가 뒤로 가도 필터가 그대로 남고, 필터 걸린 주소를 그대로 공유할 수 있다.
 * 필터 변경 → URL 변경 → filter 다시 계산 → useMemo로 걸러진 목록 → 카드 목록이 바뀐다.
 */
export const GameListPage = () => {
  const { games, status, error, reload } = useGames();
  const [searchParams, setSearchParams] = useSearchParams();

  const filter = useMemo(() => readFilter(searchParams), [searchParams]);
  // replace: 글자 하나 칠 때마다 방문 기록이 쌓이지 않게
  const setFilter = useCallback((next) => setSearchParams(toParams(next), { replace: true }), [setSearchParams]);
  const resetFilter = useCallback(() => setSearchParams({}, { replace: true }), [setSearchParams]);

  const visible = useMemo(() => filterGames(games, filter), [games, filter]);
  const filtered = isFiltered(filter);

  return (
    <>
      <PageHeader
        title="룰 목록"
        description="검색 · 카테고리 · 난이도 · 인원으로 오늘 할 게임을 찾아보세요."
        actions={<Button to="/games/new">+ 룰 등록</Button>}
      />

      <AsyncView
        status={status}
        error={error}
        onRetry={reload}
        loadingMessage="룰 목록을 불러오는 중입니다…"
        isEmpty={games.length === 0}
        empty={<EmptyState message="표시할 데이터가 없습니다." action={<Button to="/games/new">첫 룰 등록하기</Button>} />}
      >
        {() => (
          <>
            <FilterBar
              filter={filter}
              onChange={setFilter}
              onReset={filtered ? resetFilter : undefined}
              resultCount={visible.length}
              totalCount={games.length}
            />
            {visible.length > 0 ? (
              <GameList games={visible} />
            ) : (
              <EmptyState
                icon="search"
                message="조건에 맞는 게임이 없습니다."
                action={
                  <div className="state__actions">
                    <Button variant="secondary" onClick={resetFilter}>
                      필터 초기화
                    </Button>
                    <Button to="/games/new">이 게임 룰 등록하기</Button>
                  </div>
                }
              />
            )}
          </>
        )}
      </AsyncView>
    </>
  );
};
