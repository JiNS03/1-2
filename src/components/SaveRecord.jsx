import { useState } from "react";
import { MEMO_LIMIT, recordsApi, validateMemo } from "../lib/recordsApi.js";
import { useMutation } from "../hooks/useMutation.js";
import { useToast } from "../context/ToastContext.jsx";
import { Button } from "./Button.jsx";
import { Field } from "./Field.jsx";

/** 게임 끝! — 결과를 기록으로 저장 (메모 선택) */
export const SaveRecord = ({ game, config, standings, leader, disabled, onSaved }) => {
  const [memo, setMemo] = useState("");
  const [touched, setTouched] = useState(false);
  const save = useMutation(recordsApi.create);
  const { show } = useToast();
  const memoError = touched ? validateMemo(memo) : null;

  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (validateMemo(memo) || disabled) return;
    const ok = await save.run({ gameId: game.id, gameTitle: game.title, mode: config.mode, players: standings, winner: leader, memo });
    if (!ok) return;
    show(`'${game.title}' 결과를 기록했어요.`);
    setMemo("");
    setTouched(false);
    onSaved?.();
  };

  return (
    <form className="score__panel score__save" onSubmit={submit} noValidate>
      <h3 className="score__title">
        <span className="score__step">4</span> 게임 끝! 기록 남기기
      </h3>
      {leader && <p className="score__leader">오늘의 1등: <strong>{leader}</strong></p>}
      <Field
        label="한 줄 메모 (선택)"
        name="memo"
        as="textarea"
        rows={2}
        value={memo}
        placeholder="예: 금요일 동아리 모임, 막판 역전승!"
        onChange={(e) => setMemo(e.target.value)}
        onBlur={() => setTouched(true)}
        error={memoError}
        hint={`${memo.trim().length} / ${MEMO_LIMIT}`}
      />
      {save.error && (
        <p className="form-alert" role="alert">
          저장하지 못했어요: {save.error.message}
        </p>
      )}
      <Button type="submit" loading={save.pending} disabled={disabled}>
        {save.pending ? "저장 중…" : "결과 저장하고 새 게임"}
      </Button>
      {disabled && <p className="field__hint">점수를 하나 이상 적으면 저장할 수 있어요.</p>}
    </form>
  );
};
