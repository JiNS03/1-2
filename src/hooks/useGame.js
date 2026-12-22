import { gamesApi } from "../lib/gamesApi.js";
import { useAsync } from "./useAsync.js";

/**
 * 게임 하나 조회: 라우트 파라미터 id가 바뀌면 다시 요청한다 (deps = [id])
 * 없는 id면 status는 success, game은 null → 화면에서 "찾을 수 없음"을 보여 준다.
 */
export const useGame = (id) => {
  const { status, data, error, reload } = useAsync(() => gamesApi.get(id), [id]);
  return { game: data, status, error, reload };
};
