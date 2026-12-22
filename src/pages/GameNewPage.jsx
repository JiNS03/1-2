import { useNavigate } from "react-router-dom";
import { useMutation } from "../hooks/useMutation.js";
import { useToast } from "../context/ToastContext.jsx";
import { gamesApi } from "../lib/gamesApi.js";
import { EMPTY_GAME } from "../lib/validate.js";
import { GameForm } from "../components/GameForm.jsx";
import { PageHeader } from "../components/PageHeader.jsx";

/** /games/new — 룰 등록: 성공하면 알림을 띄우고 새 룰의 상세로 이동 */
export const GameNewPage = () => {
  const navigate = useNavigate();
  const { show } = useToast();
  const create = useMutation(gamesApi.create);

  const handleSubmit = async (game) => {
    const saved = await create.run(game);
    if (!saved) return; // 실패: 폼 위에 에러가 보인다
    show(`'${saved.title}' 룰을 등록했습니다.`);
    navigate(`/games/${saved.id}`);
  };

  return (
    <>
      <PageHeader title="룰 등록" description="준비 · 진행 · 승리 조건으로 나눠 쓰면 읽기 쉬운 룰이 됩니다." />
      <GameForm
        initialValues={EMPTY_GAME}
        submitLabel="등록하기"
        submitting={create.pending}
        submitError={create.error}
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </>
  );
};
