import { Link } from "react-router-dom";

/**
 * 보드판 칸 한 줄 (START → … → GOAL)
 * steps: [{ title, desc, to?, color }]  — to가 있으면 그 칸이 링크가 된다.
 * 말(pawn)은 START 칸에 서 있고, 칸에 마우스를 올리면 그 칸이 튀어 오른다.
 */
export const BoardPath = ({ steps }) => (
  <ol className="board-path">
    <li className="board-path__tile board-path__tile--start">
      <span className="board-path__pawn" aria-hidden="true" />
      <strong>START</strong>
    </li>
    {steps.map((step, i) => {
      const inner = (
        <>
          <span className="board-path__num">{i + 1}</span>
          <strong>{step.title}</strong>
          <span className="board-path__desc">{step.desc}</span>
        </>
      );
      return (
        <li key={step.title} className="board-path__tile" style={{ "--tile": step.color }}>
          {step.to ? (
            <Link to={step.to} className="board-path__link">
              {inner}
            </Link>
          ) : (
            <div className="board-path__link">{inner}</div>
          )}
        </li>
      );
    })}
    <li className="board-path__tile board-path__tile--goal">
      <span aria-hidden="true">🏆</span>
      <strong>GOAL</strong>
    </li>
  </ol>
);
