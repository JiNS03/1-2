import { useEffect } from "react";
import { NavLink, Outlet, useLocation, useNavigationType } from "react-router-dom";
import { isRemote } from "../lib/supabase.js";
import { Dice } from "./Dice.jsx";

const NAV = [
  { to: "/", label: "홈", end: true },
  { to: "/games", label: "룰 목록", end: true },
  { to: "/records", label: "점수 기록" },
  { to: "/games/new", label: "룰 올리기" },
  { to: "/about", label: "소개" },
];

/** 새 페이지로 가면 맨 위로. 뒤로 가기(POP)는 브라우저가 보던 위치를 되살리게 둔다 */
const useScrollTopOnNavigate = () => {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type !== "POP") window.scrollTo(0, 0);
  }, [pathname, type]);
};

/** 공통 레이아웃: 헤더(네비게이션) + 본문(Outlet) + 푸터 */
export const Layout = () => {
  useScrollTopOnNavigate();
  return <LayoutView />;
};

const LayoutView = () => (
  <div className="app">
    <a href="#main" className="skip-link">
      본문 바로가기
    </a>
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="logo">
          <Dice value={5} size={30} color="#f4efe2" pipColor="#2b3b33" />
          <span className="logo__text">
            룰북<small>룰 설명 · 점수 계산</small>
          </span>
        </NavLink>
        <nav aria-label="주요 메뉴">
          <ul className="nav">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className={({ isActive }) => `nav__link${isActive ? " is-active" : ""}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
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
  </div>
);
