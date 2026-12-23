import { toSteps } from "../lib/format.js";

/**
 * 룰 한 단락(준비 / 진행 / 승리 조건)
 * 줄바꿈 단위로 번호 목록을 만들고, image가 있으면 설명 그림을 함께 보여 준다.
 * tone으로 단락 색이 달라진다. 내용이 없으면 placeholder(미리보기용).
 */
export const RuleSteps = ({ icon, title, text, image, tone = "setup", placeholder = "아직 작성하지 않았습니다." }) => {
  const steps = toSteps(text);
  return (
    <section className={`rule-steps rule-steps--${tone}${image ? " rule-steps--with-image" : ""}`}>
      <h3 className="rule-steps__title">
        <span className="rule-steps__icon" aria-hidden="true">
          {icon}
        </span>
        {title}
      </h3>
      <div className="rule-steps__content">
        {steps.length > 0 ? (
          <ol className="rule-steps__list">
            {steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        ) : (
          <p className="rule-steps__empty">{placeholder}</p>
        )}
        {image && (
          <figure className="rule-steps__figure">
            <img src={image} alt={`${title} 설명 그림`} loading="lazy" />
          </figure>
        )}
      </div>
    </section>
  );
};
