import { useState } from "react";
import { Link } from "react-router-dom";
import { MEMO_LIMIT, recordsApi, validateMemo } from "../lib/recordsApi.js";
import { formatDate } from "../lib/format.js";
import { useMutation } from "../hooks/useMutation.js";
import { useToast } from "../context/ToastContext.jsx";
import { Button } from "./Button.jsx";
import { ConfirmDialog } from "./ConfirmDialog.jsx";

/** 저장된 점수 기록 목록 — 메모 수정 · 삭제 */
export const RecordList = ({ records, showGame = false, onChange }) => {
  const [deleting, setDeleting] = useState(null);
  const remove = useMutation(recordsApi.remove);
  const { show } = useToast();

  const confirmDelete = async () => {
    const ok = await remove.run(deleting.id);
    if (!ok) return;
    show("기록을 지웠어요.");
    setDeleting(null);
    onChange?.();
  };

  return (
    <>
      <ul className="records">
        {records.map((r) => (
          <RecordItem key={r.id} record={r} showGame={showGame} onDelete={() => setDeleting(r)} onChange={onChange} />
        ))}
      </ul>
      <ConfirmDialog
        open={Boolean(deleting)}
        title="이 기록을 지울까요?"
        message="지운 기록은 되돌릴 수 없어요."
        confirmLabel="지우기"
        pending={remove.pending}
        error={remove.error}
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleting(null);
          remove.reset();
        }}
      />
    </>
  );
};

const RecordItem = ({ record, showGame, onDelete, onChange }) => {
  const [editing, setEditing] = useState(false);
  const [memo, setMemo] = useState(record.memo);
  const update = useMutation(recordsApi.updateMemo);
  const error = validateMemo(memo);
  const unit = record.mode === "tally" ? "승" : "점";

  const save = async (e) => {
    e.preventDefault();
    if (error) return;
    const ok = await update.run(record.id, memo);
    if (!ok) return;
    setEditing(false);
    onChange?.();
  };

  return (
    <li className="record">
      <div className="record__head">
        {showGame ? (
          <Link to={`/games/${record.gameId}?tab=score`} className="record__game">
            {record.gameTitle}
          </Link>
        ) : (
          <span className="record__game">{record.gameTitle}</span>
        )}
        <time className="record__date" dateTime={record.createdAt}>
          {formatDate(record.createdAt)}
        </time>
      </div>
      {record.winner && (
        <p className="record__winner">
          1등 <strong>{record.winner}</strong>
        </p>
      )}
      <ol className="record__players">
        {record.players.map((p, i) => (
          <li key={i}>
            <span>{p.rank}등 {p.name}</span>
            <b>
              {p.score}
              {unit}
            </b>
          </li>
        ))}
      </ol>

      {editing ? (
        <form className="record__edit" onSubmit={save} noValidate>
          <label className="sr-only" htmlFor={`memo-${record.id}`}>
            메모
          </label>
          <textarea id={`memo-${record.id}`} className="field__control" rows={2} value={memo} onChange={(e) => setMemo(e.target.value)} aria-invalid={Boolean(error)} />
          <div className="field__meta">
            {error || update.error ? (
              <p className="field__error" role="alert">
                {error || update.error.message}
              </p>
            ) : (
              <span />
            )}
            <span className="field__hint">
              {memo.trim().length} / {MEMO_LIMIT}
            </span>
          </div>
          <div className="record__actions">
            <Button type="submit" className="btn--sm" loading={update.pending} disabled={Boolean(error)}>
              저장
            </Button>
            <Button
              variant="ghost"
              className="btn--sm"
              onClick={() => {
                setMemo(record.memo);
                setEditing(false);
                update.reset();
              }}
            >
              취소
            </Button>
          </div>
        </form>
      ) : (
        <>
          {record.memo && <p className="record__memo">“{record.memo}”</p>}
          <div className="record__actions">
            <Button variant="ghost" className="btn--sm" onClick={() => setEditing(true)}>
              {record.memo ? "메모 고치기" : "메모 달기"}
            </Button>
            <Button variant="ghost" className="btn--sm record__del" onClick={onDelete}>
              지우기
            </Button>
          </div>
        </>
      )}
    </li>
  );
};
