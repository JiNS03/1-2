import { parseRuleText } from "../lib/format.js";
import { Icon } from "./Icon.jsx";

/**
 * 룰 한 단락 (목표 / 준비 / 차례 진행 / 특수 규칙 / 끝 · 승리 / 팁 / 예시)
 * - 줄마다 번호 목록, "# 소제목" 줄은 소제목이 되고 번호를 새로 매긴다.
 * - plain이면 번호 없이 문단으로 (목표 · 예시처럼 이야기하듯 읽는 칸)
 * - image가 있으면 설명 그림을 함께 보여 준다.
 * - 내용이 없으면 placeholder (미리보기용)
 */
export const RuleSteps = ({ icon, title, text, image, number, tone = "setup", plain = false, placeholder = "아직 작성하지 않았습니다." }) => {
  const blocks = parseRuleText(text);
  return (
    <section className={`rule-steps rule-steps--${tone}${image ? " rule-steps--with-image" : ""}`}>
      <h3 className="rule-steps__title">
        {number != null && <span className="rule-steps__chapter">{number}</span>}
        <span className="rule-steps__icon">
          <Icon name={icon} size={20} />
        </span>
        {title}
      </h3>
      <div className="rule-steps__content">
        <div className="rule-steps__text">
          {blocks.length === 0 && <p className="rule-steps__empty">{placeholder}</p>}
          {blocks.map((block, i) =>
            block.type === "heading" ? (
              <h4 key={i} className="rule-steps__sub">
                {block.text}
              </h4>
            ) : plain ? (
              block.items.map((line, j) => (
                <p key={`${i}-${j}`} className="rule-steps__para">
                  {line}
                </p>
              ))
            ) : (
              <ol key={i} className="rule-steps__list">
                {block.items.map((line, j) => (
                  <li key={j}>{line}</li>
                ))}
              </ol>
            ),
          )}
        </div>
        {image && (
          <figure className="rule-steps__figure">
            <img src={image} alt={`${title} 설명 그림`} loading="lazy" />
          </figure>
        )}
      </div>
    </section>
  );
};
