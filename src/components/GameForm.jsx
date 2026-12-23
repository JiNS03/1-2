import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ImageField } from "./ImageField.jsx";
import { useGameForm } from "../hooks/useGameForm.js";
import { EMPTY_GAME, normalizeGame } from "../lib/validate.js";
import { CATEGORIES, DIFFICULTIES, LIMITS } from "../lib/constants.js";
import { Button } from "./Button.jsx";
import { Field } from "./Field.jsx";
import { RuleBook } from "./RuleBook.jsx";

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({ value: c, label: c }));

/**
 * 게임 등록 · 수정 공통 폼
 * - 입력 상태는 폼 안(useGameForm)에, 저장 요청은 부모(onSubmit)에 맡긴다.
 * - submitting / submitError는 부모가 내려 준다 → 이 폼은 어디에 저장하는지 모른다.
 * - 오른쪽 미리보기는 입력값(values)을 그대로 RuleBook에 넘겨 실시간으로 바뀐다.
 */
export const GameForm = ({ initialValues, submitLabel, submitting = false, submitError, onSubmit, onCancel }) => {
  const { values, errors, isValid, handleChange, handleBlur, markSubmitted } = useGameForm(initialValues);
  const formRef = useRef(null);

  // 사진 칸 → 폼 값 (handleChange와 같은 모양으로 넘긴다)
  const setImage = useCallback((name, value) => handleChange({ target: { name, value } }), [handleChange]);
  // 사진을 올리는 중인 칸 목록: 하나라도 있으면 제출 버튼을 막는다
  const [uploading, setUploading] = useState({});
  const onBusy = useCallback((name, busy) => setUploading((prev) => (prev[name] === busy ? prev : { ...prev, [name]: busy })), []);
  const anyUploading = Object.values(uploading).some(Boolean);

  // 입력한 게 있는지 (처음 값과 다르면 true)
  const dirty = useMemo(
    () => Object.keys(EMPTY_GAME).some((key) => String(values[key]) !== String(initialValues[key] ?? "")),
    [values, initialValues],
  );

  // 작성 중에 탭을 닫거나 새로고침하면 브라우저가 한 번 물어본다
  useEffect(() => {
    if (!dirty || submitting) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, submitting]);

  const handleSubmit = (event) => {
    event.preventDefault();
    markSubmitted();
    if (!isValid) {
      // 에러가 그려진 다음, 첫 번째 잘못된 칸으로 이동
      setTimeout(() => {
        const first = formRef.current?.querySelector('[aria-invalid="true"]');
        first?.focus();
        first?.scrollIntoView?.({ block: "center", behavior: "smooth" });
      }, 0);
      return;
    }
    if (submitting) return;
    onSubmit(normalizeGame(values));
  };

  const handleCancel = () => {
    if (dirty && !window.confirm("작성 중인 내용이 사라집니다. 나갈까요?")) return;
    onCancel();
  };

  const bind = (name) => ({ name, value: values[name], onChange: handleChange, onBlur: handleBlur, disabled: submitting });
  const count = (name, max) => `${values[name].length}/${max}`;
  const errorCount = Object.keys(errors).length;

  const preview = {
    ...values,
    playersMin: Number(values.playersMin) || 0,
    playersMax: Number(values.playersMax) || 0,
    playTime: Number(values.playTime) || 0,
  };

  return (
    <div className="form-layout">
      <form ref={formRef} className="game-form card" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <div className="form-alert" role="alert">
            <strong>저장에 실패했습니다.</strong> {submitError.message}
          </div>
        )}
        {errorCount > 0 && !submitError && (
          <div className="form-alert form-alert--warn" role="alert">
            입력하지 않았거나 잘못된 항목이 {errorCount}개 있습니다.
          </div>
        )}

        <fieldset className="game-form__group" disabled={submitting}>
          <legend>기본 정보</legend>
          <Field label="게임 이름" required maxLength={LIMITS.title} error={errors.title} hint={count("title", LIMITS.title)} {...bind("title")} />
          <Field
            label="한 줄 소개"
            required
            maxLength={LIMITS.summary}
            error={errors.summary}
            hint={count("summary", LIMITS.summary)}
            {...bind("summary")}
          />
          <div className="game-form__row">
            <Field label="카테고리" as="select" options={CATEGORY_OPTIONS} error={errors.category} {...bind("category")} />
            <Field label="난이도" as="select" options={DIFFICULTIES} error={errors.difficulty} {...bind("difficulty")} />
          </div>
          <div className="game-form__row game-form__row--3">
            <Field label="최소 인원" type="number" min={LIMITS.players.min} max={LIMITS.players.max} error={errors.players} {...bind("playersMin")} />
            <Field label="최대 인원" type="number" min={LIMITS.players.min} max={LIMITS.players.max} {...bind("playersMax")} />
            <Field label="플레이 시간(분)" type="number" min={LIMITS.playTime.min} max={LIMITS.playTime.max} error={errors.playTime} {...bind("playTime")} />
          </div>
        </fieldset>

        <fieldset className="game-form__group" disabled={submitting}>
          <legend>룰 설명</legend>
          <p className="game-form__help">
            한 줄에 한 단계씩 쓰면 번호 목록이 돼요. 줄 맨 앞에 <code># 밤</code>처럼 쓰면 소제목이 되고 번호를 새로 셉니다.
          </p>
          <Field
            label="게임 목표"
            maxLength={LIMITS.goal}
            placeholder="예: 내 타일을 가장 먼저 모두 내려놓으면 이겨요"
            error={errors.goal}
            hint={count("goal", LIMITS.goal)}
            {...bind("goal")}
          />
          <Field label="준비" as="textarea" rows={4} maxLength={LIMITS.rule} placeholder="무엇을 몇 개씩 나눠 주고 어디에 놓나요?" error={errors.setup} {...bind("setup")} />
          <Field
            label="진행 방법 (차례마다 하는 일)"
            as="textarea"
            rows={7}
            required
            maxLength={LIMITS.rule}
            placeholder={"누가 먼저 시작하나요? 내 차례에 무엇을 하나요?\n# 내 차례\n카드를 한 장 낸다\n…"}
            error={errors.howToPlay}
            hint={count("howToPlay", LIMITS.rule)}
            {...bind("howToPlay")}
          />
          <Field
            label="특수 규칙"
            as="textarea"
            rows={4}
            maxLength={LIMITS.rule}
            placeholder="기능 카드, 예외 상황 등"
            error={errors.specialRules}
            {...bind("specialRules")}
          />
          <Field
            label="끝 · 승리 (승리 조건)"
            as="textarea"
            rows={3}
            required
            maxLength={LIMITS.rule}
            placeholder="언제 끝나고, 누가 이기나요? 점수 계산은?"
            error={errors.winCondition}
            {...bind("winCondition")}
          />
          <Field label="처음 하는 분께 (팁)" as="textarea" rows={3} maxLength={LIMITS.tips} placeholder="자주 하는 실수, 요령" error={errors.tips} {...bind("tips")} />
          <Field
            label="한 판 예시"
            as="textarea"
            rows={4}
            maxLength={LIMITS.tips}
            placeholder="실제로 몇 차례 진행되는 모습을 이야기처럼"
            error={errors.examplePlay}
            {...bind("examplePlay")}
          />
        </fieldset>

        <fieldset className="game-form__group" disabled={submitting}>
          <legend>사진 · 그림 (선택)</legend>
          <p className="game-form__help">직접 찍은 게임 사진이나 설명 그림을 올리면 훨씬 알아보기 쉬워요. 2MB 이하 JPG · PNG · WEBP</p>
          <ImageField
            wide
            label="표지 사진"
            name="coverUrl"
            value={values.coverUrl}
            onChange={setImage}
            onBusy={onBusy}
            disabled={submitting}
            hint="게임 상자나 테이블에 펼친 모습이 좋아요"
          />
          <div className="game-form__row game-form__row--3">
            <ImageField label="준비 그림" name="setupImage" value={values.setupImage} onChange={setImage} onBusy={onBusy} disabled={submitting} />
            <ImageField label="차례 진행 그림" name="playImage" value={values.playImage} onChange={setImage} onBusy={onBusy} disabled={submitting} />
            <ImageField label="끝 · 승리 그림" name="winImage" value={values.winImage} onChange={setImage} onBusy={onBusy} disabled={submitting} />
          </div>
        </fieldset>

        <div className="game-form__actions">
          <Button variant="ghost" onClick={handleCancel} disabled={submitting}>
            취소
          </Button>
          <Button type="submit" loading={submitting} disabled={anyUploading}>
            {submitting ? "저장 중…" : anyUploading ? "사진 올리는 중…" : submitLabel}
          </Button>
        </div>
      </form>

      <aside className="form-preview" aria-label="미리보기">
        <p className="form-preview__label">미리보기</p>
        <RuleBook game={preview} preview />
      </aside>
    </div>
  );
};
