import { useCallback, useMemo, useState } from "react";
import { validateGame } from "../lib/validate.js";

/**
 * 게임 폼 상태 (controlled input)
 * - values  : 입력값 (입력할 때마다 바뀜 → 미리보기가 다시 그려짐)
 * - touched : 한 번이라도 건드린 필드 → 그 필드부터 에러를 보여 준다
 * - submitted: 제출을 시도한 뒤에는 모든 에러를 보여 준다
 */
export const useGameForm = (initialValues) => {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validateGame(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleBlur = useCallback((event) => {
    const { name } = event.target;
    // 인원 입력 두 칸은 에러 키 하나(players)를 함께 쓴다
    const key = name === "playersMin" || name === "playersMax" ? "players" : name;
    setTouched((prev) => ({ ...prev, [key]: true }));
  }, []);

  /** 보여 줄 에러만 골라낸다 */
  const visibleErrors = useMemo(() => {
    if (submitted) return errors;
    return Object.fromEntries(Object.entries(errors).filter(([key]) => touched[key]));
  }, [errors, touched, submitted]);

  const markSubmitted = useCallback(() => setSubmitted(true), []);

  return { values, errors: visibleErrors, isValid, handleChange, handleBlur, markSubmitted };
};
