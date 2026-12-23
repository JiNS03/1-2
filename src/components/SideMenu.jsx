import { Link, NavLink } from "react-router-dom";
import { useGames } from "../hooks/useGames.js";
import { CATEGORIES, categoryTheme } from "../lib/constants.js";
import { DiceRoller } from "./DiceRoller.jsx";
import { Drawer } from "./Drawer.jsx";
import { Icon } from "./Icon.jsx";

const LINKS = [
  { to: "/", label: "홈", icon: "map", end: true },
  { to: "/games", label: "룰 목록", icon: "play", end: true },
  { to: "/records", label: "점수 기록장", icon: "win" },
  { to: "/games/new", label: "룰 올리기", icon: "pencil" },
  { to: "/about", label: "사이트 소개", icon: "tips" },
];

/** 옆 메뉴: 바로가기 · 카테고리 · 주사위 추천 (홈 화면을 간결하게 두려고 여기로 모았다) */
export const SideMenu = ({ open, onClose }) => (
  <Drawer open={open} onClose={onClose} title="메뉴">
    <nav aria-label="전체 메뉴">
      <ul className="menu-links">
        {LINKS.map((l) => (
          <li key={l.to}>
            <NavLink to={l.to} end={l.end} onClick={onClose} className={({ isActive }) => `menu-link${isActive ? " is-active" : ""}`}>
              <Icon name={l.icon} size={20} />
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>

    <section className="menu-block" aria-labelledby="menu-cat">
      <h3 id="menu-cat" className="menu-block__title">
        카테고리
      </h3>
      <ul className="menu-cats">
        {CATEGORIES.map((c) => {
          const theme = categoryTheme(c);
          return (
            <li key={c}>
              <Link to={`/games?category=${encodeURIComponent(c)}`} onClick={onClose} className="menu-cat" style={{ "--cat": theme.color }}>
                <Icon name={theme.icon} size={18} />
                {c}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>

    {open && <MenuDice onClose={onClose} />}
  </Drawer>
);

/** 메뉴를 열었을 때만 게임 목록을 불러온다 */
const MenuDice = ({ onClose }) => {
  const { games, status } = useGames();
  if (status !== "success" || games.length < 2) return null;
  return (
    <section className="menu-block" aria-labelledby="menu-dice" onClickCapture={(e) => e.target.closest("a") && onClose()}>
      <h3 id="menu-dice" className="menu-block__title">
        뭘 할지 못 정하겠다면
      </h3>
      <DiceRoller games={games} />
    </section>
  );
};
