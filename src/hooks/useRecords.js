import { recordsApi } from "../lib/recordsApi.js";
import { useAsync } from "./useAsync.js";

/** 점수 기록 목록 (gameId를 주면 그 게임 기록만) */
export const useRecords = (gameId) => {
  const { status, data, error, reload } = useAsync(() => recordsApi.list({ gameId }), [gameId]);
  return { records: data ?? [], status, error, reload };
};
