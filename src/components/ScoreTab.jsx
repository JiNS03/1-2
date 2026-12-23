import { useMemo } from "react";
import { scorerFor } from "../lib/scoring.js";
import { useRecords } from "../hooks/useRecords.js";
import { AsyncView } from "./AsyncView.jsx";
import { RecordList } from "./RecordList.jsx";
import { ScoreKeeper } from "./ScoreKeeper.jsx";

/** 상세 페이지 [점수 계산] 탭: 계산기 + 이 게임의 지난 기록 */
export const ScoreTab = ({ game }) => {
  const config = useMemo(() => scorerFor(game), [game]);
  const { records, status, error, reload } = useRecords(game.id);

  return (
    <div className="score-tab">
      <ScoreKeeper key={game.id} game={game} config={config} onSaved={reload} />

      <section className="score-tab__records" aria-labelledby="past-title">
        <h2 id="past-title" className="section-head">
          지난 기록
        </h2>
        <AsyncView
          status={status}
          error={error}
          onRetry={reload}
          loadingMessage="지난 기록을 불러오는 중이에요…"
          isEmpty={records.length === 0}
          empty={<p className="score__empty">아직 이 게임의 기록이 없어요. 첫 기록을 남겨 보세요!</p>}
        >
          {() => <RecordList records={records} onChange={reload} />}
        </AsyncView>
      </section>
    </div>
  );
};
