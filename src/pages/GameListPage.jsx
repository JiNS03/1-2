import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useGames } from "../hooks/useGames.js";
import { CATEGORIES } from "../lib/constants.js";
import { EMPTY_FILTER, filterGames, isFiltered } from "../lib/filterGames.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { FilterBar } from "../components/FilterBar.jsx";
import { GameList } from "../components/GameList.jsx";
import { PageHeader } from "../components/PageHeader.jsx";

/**
 * /games — 룰 목록
 * 서버 데이터(games)는 훅이, 필터 상태(filter)는 이 페이지가 갖는다.
 * 필터가 바뀌면 → filter state 변경 → useMemo로 걸러진 목록이 다시 계산 → 카드 목록이 바뀐다.
 */
export const GameListPage = () => {
  const { games, status, error, reload } = useGames();
  // 홈의 카테고리 바로가기(/games?category=전략)로 들어오면 그 카테고리로 시작
  const [searchParams] = useSearchParams();
  const [filter, setFilter] = useState(() => {
    const category = searchParams.get("category");
    return CATEGORIES.includes(category) ? { ...EMPTY_FILTER, category } : EMPTY_FILTER;
  });

  const visible = useMemo(() => filterGames(games, filter), [games, filter]);
  const resetFilter = useCallback(() => setFilter(EMPTY_FILTER), []);
  const filtered = isFiltered(filter);

  return (
    <>
      <PageHeader
        title="룰 목록"
        description="카테고리 · 난이도 · 인원으로 오늘 할 게임을 찾아보세요."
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
                icon="🔍"
                message="조건에 맞는 게임이 없습니다."
                action={
                  <Button variant="secondary" onClick={resetFilter}>
                    필터 초기화
                  </Button>
                }
              />
            )}
          </>
        )}
      </AsyncView>
    </>
  );
};
