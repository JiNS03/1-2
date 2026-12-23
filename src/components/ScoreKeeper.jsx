import { useState } from "react";
import { MODE_LABEL, num, playerName, unoHandValue } from "../lib/scoring.js";
import { MAX_PLAYERS, useScoreKeeper } from "../hooks/useScoreKeeper.js";
import { Button } from "./Button.jsx";
import { ConfirmDialog } from "./ConfirmDialog.jsx";
import { Icon } from "./Icon.jsx";
import { SaveRecord } from "./SaveRecord.jsx";
import { Standings } from "./Standings.jsx";

/**
 * 점수 계산기
 * 참가자 → (게임 방식에 맞는 입력판) → 순위표 → 기록 저장
 */
export const ScoreKeeper = ({ game, config, onSaved }) => {
  const keeper = useScoreKeeper(game.id, config);
  const { state, standings, started, leader } = keeper;
  const [confirmReset, setConfirmReset] = useState(false);
  const fixedTeams = Boolean(config.teams);

  return (
    <div className="score">
      <div className="score__intro">
        <span className="score__mode">{MODE_LABEL[config.mode]}</span>
        <p>{config.hint}</p>
      </div>

      {/* 1. 참가자 */}
      <section className="score__panel" aria-labelledby="sc-players">
        <h3 id="sc-players" className="score__title">
          <span className="score__step">1</span> {fixedTeams ? "진영" : config.mode === "tally" ? "참가자 (또는 편)" : "참가자"}
        </h3>
        <ul className="players">
          {state.players.map((p, i) => (
            <li key={i} className="players__item">
              <label className="sr-only" htmlFor={`player-${i}`}>
                {i + 1}번째 참가자 이름
              </label>
              <input
                id={`player-${i}`}
                className="players__input"
                value={p}
                maxLength={20}
                placeholder={`참가자 ${i + 1}`}
                onChange={(e) => keeper.rename(i, e.target.value)}
                readOnly={fixedTeams}
              />
              {!fixedTeams && state.players.length > 1 && (
                <button type="button" className="players__remove" aria-label={`${playerName(p, i)} 빼기`} onClick={() => keeper.removePlayer(i)}>
                  <Icon name="close" size={16} />
                </button>
              )}
            </li>
          ))}
        </ul>
        {!fixedTeams && state.players.length < MAX_PLAYERS && (
          <Button variant="ghost" className="btn--sm" onClick={keeper.addPlayer}>
            + 참가자 추가
          </Button>
        )}
      </section>

      {/* 2. 입력 */}
      <section className="score__panel" aria-labelledby="sc-input">
        <h3 id="sc-input" className="score__title">
          <span className="score__step">2</span> {config.mode === "sheet" ? "점수 적기" : config.mode === "tally" ? "이긴 쪽 누르기" : "판 결과 적기"}
        </h3>
        {config.mode === "sheet" && <SheetBoard config={config} state={state} setCell={keeper.setCell} />}
        {config.mode === "tally" && <TallyBoard config={config} state={state} keeper={keeper} />}
        {(config.mode === "rounds" || config.mode === "winnerTakes") && <RoundBoard config={config} state={state} keeper={keeper} />}
      </section>

      {/* 3. 순위 */}
      <section className="score__panel score__panel--rank" aria-labelledby="sc-rank" aria-live="polite">
        <h3 id="sc-rank" className="score__title">
          <span className="score__step">3</span> 지금 순위
        </h3>
        {started ? (
          <Standings standings={standings} unit={config.mode === "tally" ? "승" : "점"} target={config.target} />
        ) : (
          <p className="score__empty">아직 기록이 없어요. 위에서 첫 결과를 적어 보세요.</p>
        )}
      </section>

      {/* 4. 저장 */}
      <SaveRecord
        game={game}
        config={config}
        standings={standings}
        leader={leader}
        disabled={!started}
        onSaved={() => {
          keeper.resetScores();
          onSaved?.();
        }}
      />

      {started && (
        <div className="score__reset">
          <Button variant="ghost" className="btn--sm" onClick={() => setConfirmReset(true)}>
            점수 모두 지우기
          </Button>
        </div>
      )}

      <ConfirmDialog
        open={confirmReset}
        title="점수를 모두 지울까요?"
        message="참가자 이름은 남고, 지금까지 적은 점수만 지워져요."
        confirmLabel="지우기"
        onConfirm={() => {
          keeper.resetScores();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
};

/* ---------- 항목별 합산표 (스플렌더 · 하모니즈 · 보난자) ---------- */
const SheetBoard = ({ config, state, setCell }) => (
  <div className="sheet-wrap">
    <table className="sheet">
      <thead>
        <tr>
          <th scope="col">항목</th>
          {state.players.map((p, i) => (
            <th scope="col" key={i}>
              {playerName(p, i)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {config.columns.map((c) => (
          <tr key={c.key}>
            <th scope="row">
              {c.label}
              {c.mult && <small> ×{c.mult}점</small>}
            </th>
            {state.players.map((p, i) => (
              <td key={i}>
                <input
                  type="number"
                  inputMode="numeric"
                  min="0"
                  className="sheet__input"
                  aria-label={`${playerName(p, i)} ${c.label}`}
                  value={state.sheet[i]?.[c.key] ?? ""}
                  onChange={(e) => setCell(i, c.key, e.target.value === "" ? "" : Math.max(0, num(e.target.value)))}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ---------- 승패 기록 ---------- */
const TallyBoard = ({ config, state, keeper }) => (
  <>
    <div className="tally">
      {state.players.map((p, i) => (
        <button key={i} type="button" className="tally__btn" onClick={() => keeper.addRound({ winner: i })}>
          <span>{playerName(p, i)}</span>
          <small>승리 +1</small>
        </button>
      ))}
      {config.allowDraw && (
        <button type="button" className="tally__btn tally__btn--draw" onClick={() => keeper.addRound({ winner: -1 })}>
          <span>무승부</span>
          <small>기록만</small>
        </button>
      )}
    </div>
    <RoundHistory state={state} keeper={keeper} render={(r) => (r.winner < 0 ? "무승부" : `${playerName(state.players[r.winner], r.winner)} 승`)} />
  </>
);

/* ---------- 판 결과 입력 (라운드 점수 / 이긴 사람이 가져가기) ---------- */
const emptyDraft = (n) => ({ winner: "", values: Array.from({ length: n }, () => ""), uno: Array.from({ length: n }, () => ({})) });

const RoundBoard = ({ config, state, keeper }) => {
  const n = state.players.length;
  const [draft, setDraft] = useState(() => emptyDraft(n));
  const [error, setError] = useState("");
  const takes = config.mode === "winnerTakes";
  const winner = draft.winner === "" ? -1 : Number(draft.winner);

  // 참가자 수가 바뀌면 입력칸을 새로 만든다
  if (draft.values.length !== n) setDraft(emptyDraft(n));

  const setValue = (i, v) => setDraft((d) => ({ ...d, values: d.values.map((x, k) => (k === i ? v : x)) }));
  const setUno = (i, key, v) =>
    setDraft((d) => {
      const uno = d.uno.map((x, k) => (k === i ? { ...x, [key]: v } : x));
      return { ...d, uno, values: d.values.map((x, k) => (k === i ? String(unoHandValue(uno[i])) : x)) };
    });

  const submit = (e) => {
    e.preventDefault();
    if (takes && winner < 0) return setError("이번 판에 이긴 사람을 골라 주세요.");
    const bad = draft.values.some((v, i) => (takes && i === winner ? false : v !== "" && (!Number.isInteger(Number(v)) || Number(v) < 0)));
    if (bad) return setError("점수는 0 이상의 정수로 적어 주세요.");
    const filled = draft.values.some((v, i) => v !== "" && !(takes && i === winner));
    if (!takes && !filled) return setError("한 명 이상 점수를 적어 주세요.");
    keeper.addRound({ winner: takes ? winner : null, values: draft.values.map((v, i) => (takes && i === winner ? 0 : num(v))) });
    setDraft(emptyDraft(n));
    setError("");
  };

  return (
    <>
      <form className="round-form" onSubmit={submit} noValidate>
        {takes && (
          <fieldset className="round-form__winner">
            <legend>이번 판에 이긴 사람</legend>
            {state.players.map((p, i) => (
              <label key={i} className={`chip-radio${winner === i ? " is-on" : ""}`}>
                <input type="radio" name="round-winner" value={i} checked={winner === i} onChange={() => setDraft((d) => ({ ...d, winner: String(i) }))} />
                {playerName(p, i)}
              </label>
            ))}
          </fieldset>
        )}

        <div className="round-form__values">
          <p className="round-form__label">{takes ? `진 사람의 ${config.valueLabel}` : config.valueLabel}</p>
          {state.players.map((p, i) =>
            takes && i === winner ? null : (
              <div key={i} className="round-form__row">
                <label htmlFor={`rv-${i}`}>{playerName(p, i)}</label>
                {config.helper === "uno" && (
                  <span className="uno-help">
                    <input aria-label={`${playerName(p, i)} 숫자 카드 합`} placeholder="숫자 합" type="number" min="0" value={draft.uno[i]?.numbers ?? ""} onChange={(e) => setUno(i, "numbers", e.target.value)} />
                    <input aria-label={`${playerName(p, i)} 기능 카드 장수`} placeholder="기능 장" type="number" min="0" value={draft.uno[i]?.actions ?? ""} onChange={(e) => setUno(i, "actions", e.target.value)} />
                    <input aria-label={`${playerName(p, i)} 와일드 장수`} placeholder="와일드 장" type="number" min="0" value={draft.uno[i]?.wilds ?? ""} onChange={(e) => setUno(i, "wilds", e.target.value)} />
                    <span aria-hidden="true">=</span>
                  </span>
                )}
                <input id={`rv-${i}`} className="round-form__input" type="number" inputMode="numeric" min="0" value={draft.values[i]} onChange={(e) => setValue(i, e.target.value)} />
              </div>
            ),
          )}
        </div>

        {error && (
          <p className="field__error" role="alert">
            {error}
          </p>
        )}
        <Button type="submit">이번 판 기록</Button>
      </form>

      <RoundHistory
        state={state}
        keeper={keeper}
        render={(r) =>
          takes
            ? `${playerName(state.players[r.winner], r.winner)} 승 · +${r.values.reduce((s, v, i) => (i === r.winner ? s : s + num(v)), 0)}`
            : state.players.map((p, i) => `${playerName(p, i)} ${num(r.values?.[i])}`).join(" · ")
        }
      />
    </>
  );
};

/* ---------- 지난 판 목록 ---------- */
const RoundHistory = ({ state, keeper, render }) =>
  state.rounds.length > 0 && (
    <ol className="history">
      {state.rounds.map((r, k) => (
        <li key={k} className="history__item">
          <span className="history__no">{k + 1}판</span>
          <span className="history__text">{render(r)}</span>
          <button type="button" className="history__del" aria-label={`${k + 1}판 기록 지우기`} onClick={() => keeper.removeRound(k)}>
            <Icon name="close" size={14} />
          </button>
        </li>
      ))}
    </ol>
  );
