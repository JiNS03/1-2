import { NavLink, Outlet } from "react-router-dom";
import { isRemote } from "../lib/supabase.js";
import { Dice } from "./Dice.jsx";

const NAV = [
  { to: "/", label: "홈", end: true },
  { to: "/games", label: "룰 목록", end: true },
  { to: "/games/new", label: "룰 등록" },
  { to: "/about", label: "소개" },
];

/** 공통 레이아웃: 헤더(네비게이션) + 본문(Outlet) + 푸터 */
export const Layout = () => (
  <div className="app">
    <a href="#main" className="skip-link">
      본문 바로가기
    </a>
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="logo">
          <Dice value={5} size={30} color="#c2541c" pipColor="#fff" />
          <span>
            룰북<small>RULEBOOK</small>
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
        <span>🎲 룰북 · 보드게임 룰을 쉽게</span>
        <span>Codyssey 1-2</span>
      </div>
    </footer>
  </div>
);
