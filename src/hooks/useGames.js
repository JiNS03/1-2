import { gamesApi } from "../lib/gamesApi.js";
import { useAsync } from "./useAsync.js";

/** 게임 목록 조회: 화면에 처음 나타날 때 한 번 요청한다 (deps 없음) */
export const useGames = () => {
  const { status, data, error, reload } = useAsync(() => gamesApi.list(), []);
  return { games: data ?? [], status, error, reload };
};
