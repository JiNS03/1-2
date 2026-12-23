import { useEffect, useState } from "react";

/**
 * useState + localStorage
 * 진행 중인 점수판을 새로고침해도 잃어버리지 않게 한다.
 * 저장소를 못 쓰는 환경(사생활 보호 모드 등)에서는 그냥 useState처럼 동작한다.
 */
export const useLocalState = (key, makeInitial) => {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch {
      /* 저장소 사용 불가 */
    }
    return makeInitial();
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* 저장소 사용 불가 */
    }
  }, [key, value]);

  return [value, setValue];
};
