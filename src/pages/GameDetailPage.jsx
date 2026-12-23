import { useCallback, useState } from "react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useGame } from "../hooks/useGame.js";
import { useMutation } from "../hooks/useMutation.js";
import { useToast } from "../context/ToastContext.jsx";
import { gamesApi } from "../lib/gamesApi.js";
import { formatDate } from "../lib/format.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { ConfirmDialog } from "../components/ConfirmDialog.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { RuleBook } from "../components/RuleBook.jsx";
import { ScoreTab } from "../components/ScoreTab.jsx";
import { Icon } from "../components/Icon.jsx";

const TABS = [
  { id: "rules", label: "룰 보기", icon: "play" },
  { id: "score", label: "점수 계산", icon: "win" },
];

/** /games/:id — 룰 상세 + 수정 · 삭제 */
export const GameDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { show } = useToast();
  const { game, status, error, reload } = useGame(id);
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "score" ? "score" : "rules";

  const [confirmOpen, setConfirmOpen] = useState(false);
  const remove = useMutation(gamesApi.remove);

  const closeConfirm = useCallback(() => {
    setConfirmOpen(false);
    remove.reset();
  }, [remove.reset]); // eslint-disable-line react-hooks/exhaustive-deps

  // 사이트 안에서 들어왔으면 뒤로(필터 · 스크롤 유지), 주소로 바로 들어왔으면 목록으로
  const goBack = () => (location.key !== "default" ? navigate(-1) : navigate("/games"));

  const handleDelete = async () => {
    const ok = await remove.run(id);
    if (!ok) return; // 실패: 대화상자에 에러가 보인다
    show(`'${game.title}' 룰을 삭제했습니다.`);
    navigate("/games", { replace: true });
  };

  return (
    <AsyncView
      status={status}
      error={error}
      onRetry={reload}
      loadingMessage="룰을 불러오는 중입니다…"
      isEmpty={!game}
      empty={
        <EmptyState icon="search" message="해당 게임을 찾을 수 없습니다. 삭제되었거나 주소가 잘못되었습니다." action={<Button to="/games">목록으로</Button>} />
      }
    >
      {() => (
        <>
          <div className="detail-toolbar">
            <Button variant="ghost" onClick={goBack}>
              ← 목록
            </Button>
            <div className="detail-toolbar__actions">
              <Button to={`/games/${id}/edit`} variant="secondary">
                수정
              </Button>
              <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                삭제
              </Button>
            </div>
          </div>

          <div className="tabs" role="tablist" aria-label={`${game.title} 보기`}>
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                className={`tabs__tab${tab === t.id ? " is-on" : ""}`}
                onClick={() => setParams(t.id === "rules" ? {} : { tab: t.id }, { replace: true })}
              >
                <Icon name={t.icon} size={20} /> {t.label}
              </button>
            ))}
          </div>

          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
            {tab === "score" ? (
              <>
                <h1 className="score-heading">{game.title} 점수 계산</h1>
                <ScoreTab game={game} />
              </>
            ) : (
              <>
                <RuleBook game={game} />
                <p className="detail-date">
                  등록 {formatDate(game.createdAt)}
                  {game.updatedAt && game.updatedAt !== game.createdAt && ` · 수정 ${formatDate(game.updatedAt)}`}
                </p>
              </>
            )}
          </div>

          <ConfirmDialog
            open={confirmOpen}
            title="룰을 삭제할까요?"
            message={`'${game.title}' 룰을 삭제하면 되돌릴 수 없습니다.`}
            confirmLabel="삭제"
            pending={remove.pending}
            error={remove.error}
            onConfirm={handleDelete}
            onCancel={closeConfirm}
          />
        </>
      )}
    </AsyncView>
  );
};
