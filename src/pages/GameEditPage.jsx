import { useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useGame } from "../hooks/useGame.js";
import { useMutation } from "../hooks/useMutation.js";
import { useToast } from "../context/ToastContext.jsx";
import { gamesApi } from "../lib/gamesApi.js";
import { AsyncView } from "../components/AsyncView.jsx";
import { Button } from "../components/Button.jsx";
import { EmptyState } from "../components/EmptyState.jsx";
import { GameForm } from "../components/GameForm.jsx";
import { PageHeader } from "../components/PageHeader.jsx";

/** /games/:id/edit — 기존 값을 불러와 폼에 채우고, 저장하면 상세로 돌아간다 */
export const GameEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { show } = useToast();
  const { game, status, error, reload } = useGame(id);
  const update = useMutation(useCallback((values) => gamesApi.update(id, values), [id]));

  const handleSubmit = async (values) => {
    const saved = await update.run(values);
    if (!saved) return;
    show(`'${saved.title}' 룰을 수정했습니다.`);
    navigate(`/games/${id}`);
  };

  return (
    <>
      <PageHeader title="룰 수정" />
      <AsyncView
        status={status}
        error={error}
        onRetry={reload}
        isEmpty={!game}
        empty={<EmptyState icon="search" message="수정할 게임을 찾을 수 없습니다." action={<Button to="/games">목록으로</Button>} />}
      >
        {() => (
          <GameForm
            key={game.id}
            initialValues={game}
            submitLabel="수정 저장"
            submitting={update.pending}
            submitError={update.error}
            onSubmit={handleSubmit}
            onCancel={() => navigate(`/games/${id}`)}
          />
        )}
      </AsyncView>
    </>
  );
};
