import { memo } from "react";

/** 순위표: 1등 강조 + 목표 점수 도달 표시 */
export const Standings = memo(function Standings({ standings, unit = "점", target }) {
  return (
    <ol className="standings">
      {standings.map((p) => (
        <li key={p.index} className={`standings__row${p.rank === 1 ? " is-first" : ""}`}>
          <span className="standings__rank">{p.rank}등</span>
          <span className="standings__name">{p.name}</span>
          {p.reachedTarget && <span className="standings__flag">{target}점 도달!</span>}
          <span className="standings__score">
            {p.score}
            <small>{unit}</small>
          </span>
        </li>
      ))}
    </ol>
  );
});
