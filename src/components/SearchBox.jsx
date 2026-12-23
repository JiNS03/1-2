import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "./Icon.jsx";

/**
 * 홈 검색창: 입력 후 Enter(또는 버튼) → /games?query=검색어 로 이동
 * suggestions: 바로 누를 수 있는 추천 검색어 버튼
 */
export const SearchBox = ({ placeholder = "게임 이름 검색", suggestions = [] }) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const go = (q) => {
    const value = q.trim();
    navigate(value ? `/games?query=${encodeURIComponent(value)}` : "/games");
  };

  return (
    <div className="search-box">
      <form
        className="search-box__form"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          go(query);
        }}
      >
        <label htmlFor="home-search" className="sr-only">
          게임 검색
        </label>
        <span className="search-box__icon">
          <Icon name="search" size={20} />
        </span>
        <input
          id="home-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          enterKeyHint="search"
        />
        <button type="submit" className="btn search-box__submit">
          찾기
        </button>
      </form>
      {suggestions.length > 0 && (
        <p className="search-box__suggest">
          <span>인기</span>
          {suggestions.map((s) => (
            <button key={s} type="button" onClick={() => go(s)}>
              {s}
            </button>
          ))}
        </p>
      )}
    </div>
  );
};
