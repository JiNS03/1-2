import { toSteps } from "../lib/format.js";

/**
 * 룰 한 단락(준비 / 진행 / 승리 조건)
 * 줄바꿈 단위로 번호 토큰 목록을 만든다. tone으로 단락 색이 달라진다.
 * 내용이 없으면 placeholder를 보여 준다(미리보기용).
 */
export const RuleSteps = ({ icon, title, text, tone = "setup", placeholder = "아직 작성하지 않았습니다." }) => {
  const steps = toSteps(text);
  return (
    <section className={`rule-steps rule-steps--${tone}`}>
      <h3 className="rule-steps__title">
        <span className="rule-steps__icon" aria-hidden="true">
          {icon}
        </span>
        {title}
      </h3>
      {steps.length > 0 ? (
        <ol className="rule-steps__list">
          {steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      ) : (
        <p className="rule-steps__empty">{placeholder}</p>
      )}
    </section>
  );
};
