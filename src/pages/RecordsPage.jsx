import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useRecords } from "../hooks/useRecords.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { PageHeader } from "../components/PageHeader.jsx";
import { RecordList } from "../components/RecordList.jsx";

/** /records — 저장된 모든 점수 기록 (게임별로 걸러 보기) */
export const RecordsPage = () => {
  const { records, status, error, reload } = useRecords();
  const [params, setParams] = useSearchParams();
  const game = params.get("game") ?? "";

  const titles = useMemo(() => [...new Set(records.map((r) => r.gameTitle))], [records]);
  const shown = useMemo(() => (game ? records.filter((r) => r.gameTitle === game) : records), [records, game]);

  return (
    <>
      <PageHeader title="점수 기록장" description="끝난 게임 결과를 모아 둔 곳이에요. 메모를 달거나 지울 수 있어요." />

      {titles.length > 1 && (
        <div className="record-filter" role="group" aria-label="게임별로 보기">
          {["", ...titles].map((t) => (
            <button
              key={t || "all"}
              type="button"
              className={`chip-radio${game === t ? " is-on" : ""}`}
              aria-pressed={game === t}
              onClick={() => setParams(t ? { game: t } : {}, { replace: true })}
            >
              {t || "전체"}
            </button>
          ))}
        </div>
      )}

      <AsyncView
        status={status}
        error={error}
        onRetry={reload}
        loadingMessage="기록장을 펼치는 중이에요…"
        isEmpty={shown.length === 0}
        empty={<EmptyState icon="pencil" message="아직 저장된 기록이 없어요. 게임 룰 페이지의 [점수 계산] 탭에서 기록을 남겨 보세요." action={<Button to="/games">게임 고르러 가기</Button>} />}
      >
        {() => <RecordList records={shown} showGame onChange={reload} />}
      </AsyncView>
    </>
  );
};
