import { CATEGORIES, DIFFICULTIES } from "../lib/constants.js";

const PLAYER_OPTIONS = [2, 3, 4, 5, 6, 8, 10];

/**
 * 검색 · 필터 입력 (controlled)
 * 상태는 부모(GameListPage)가 갖고, 이 컴포넌트는 값과 onChange만 받는다 → 상태 끌어올리기
 */
export const FilterBar = ({ filter, onChange, onReset, resultCount, totalCount }) => {
  const update = (event) => onChange({ ...filter, [event.target.name]: event.target.value });

  return (
    <form className="filter-bar" role="search" onSubmit={(e) => e.preventDefault()}>
      <label className="filter-bar__search">
        <span className="sr-only">게임 검색</span>
        <input type="search" name="query" placeholder="게임 이름이나 소개로 검색" value={filter.query} onChange={update} />
      </label>

      <div className="filter-bar__selects">
        <label>
          <span className="sr-only">카테고리</span>
          <select name="category" value={filter.category} onChange={update}>
            <option value="all">모든 카테고리</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">난이도</span>
          <select name="difficulty" value={filter.difficulty} onChange={update}>
            <option value="all">모든 난이도</option>
            {DIFFICULTIES.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">인원</span>
          <select name="players" value={filter.players} onChange={update}>
            <option value="all">인원 상관없음</option>
            {PLAYER_OPTIONS.map((n) => (
              <option key={n} value={String(n)}>
                {n}명이서
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="filter-bar__count" aria-live="polite">
        {resultCount === totalCount ? `전체 ${totalCount}개` : `${totalCount}개 중 ${resultCount}개`}
        {onReset && (
          <button type="button" className="link-button" onClick={onReset}>
            필터 초기화
          </button>
        )}
      </p>
    </form>
  );
};
