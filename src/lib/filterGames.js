/** 목록 필터의 초기값 */
export const EMPTY_FILTER = { query: "", category: "all", difficulty: "all", players: "all" };

/**
 * 검색어 · 카테고리 · 난이도 · 인원으로 목록을 거른다 (순수 함수)
 * players: "all" 이거나 숫자(그 인원으로 할 수 있는 게임만)
 */
export const filterGames = (games, filter) => {
  const query = filter.query.trim().toLowerCase();
  return games.filter((game) => {
    if (query && !`${game.title} ${game.summary}`.toLowerCase().includes(query)) return false;
    if (filter.category !== "all" && game.category !== filter.category) return false;
    if (filter.difficulty !== "all" && game.difficulty !== filter.difficulty) return false;
    if (filter.players !== "all") {
      const n = Number(filter.players);
      if (n < game.playersMin || n > game.playersMax) return false;
    }
    return true;
  });
};

export const isFiltered = (filter) =>
  Object.keys(EMPTY_FILTER).some((key) => filter[key] !== EMPTY_FILTER[key]);
