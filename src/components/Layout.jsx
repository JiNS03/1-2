import { useCallback, useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigationType } from "react-router-dom";
import { isRemote } from "../lib/supabase.js";
import { Dice } from "./Dice.jsx";
import { SideMenu } from "./SideMenu.jsx";
import { DicePopup } from "./DicePopup.jsx";

/** 헤더에는 가장 많이 쓰는 두 곳만. 나머지는 옆 메뉴에 */
const NAV = [
  { to: "/games", label: "룰 목록", end: true },
  { to: "/records", label: "점수 기록" },
];

/** 새 페이지로 가면 맨 위로. 뒤로 가기(POP)는 브라우저가 보던 위치를 되살리게 둔다 */
const useScrollTopOnNavigate = () => {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type !== "POP") window.scrollTo(0, 0);
  }, [pathname, type]);
};

/** 공통 레이아웃: 헤더(네비게이션 + 메뉴 버튼) + 본문(Outlet) + 푸터 */
export const Layout = () => {
  useScrollTopOnNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const [diceOpen, setDiceOpen] = useState(false);
  const closeDice = useCallback(() => setDiceOpen(false), []);

  return (
    <div className="app">
      <a href="#main" className="skip-link">
        본문 바로가기
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <NavLink to="/" className="logo">
            <Dice value={5} size={30} color="#e8735a" pipColor="#fff" />
            <span className="logo__text">룰북</span>
          </NavLink>
          <nav aria-label="주요 메뉴" className="site-header__nav">
            <ul className="nav">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <button type="button" className="dice-button" aria-haspopup="dialog" aria-expanded={diceOpen} onClick={() => setDiceOpen(true)}>
              <Dice value={3} size={20} color="#fff" pipColor="#3b322a" />
              <span>주사위</span>
            </button>
            <button type="button" className="menu-button" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
              <span className="menu-button__bars" aria-hidden="true" />
              메뉴
            </button>
          </nav>
        </div>
      </header>

      {!isRemote && (
        <p className="dev-banner" role="note">
          Supabase 키가 없어 임시 데이터로 동작 중입니다. 새로고침하면 변경 내용이 사라집니다.
        </p>
      )}

      <main id="main" className="container main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>룰북 · 보드게임 룰 설명과 점수 계산</span>
          <span>Codyssey 1-2</span>
        </div>
      </footer>

      <SideMenu open={menuOpen} onClose={closeMenu} />
      <DicePopup open={diceOpen} onClose={closeDice} />
    </div>
  );
};
