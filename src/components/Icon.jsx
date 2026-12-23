/**
 * 직접 그린 선 아이콘 세트 (24×24, 선 색 = currentColor)
 * name으로 고르고, size로 크기를 바꾼다. 장식용이라 기본은 aria-hidden.
 */
const PATHS = {
  // 정보
  players: <><circle cx="9" cy="7" r="3" /><path d="M3.5 20c0-4 2.5-6.5 5.5-6.5s5.5 2.5 5.5 6.5z" /><circle cx="17" cy="8" r="2.4" /><path d="M16 13.6c3 0 4.8 2.2 4.8 5.4H16.8" /></>,
  time: <><path d="M6 3h12M6 21h12" /><path d="M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" /></>,
  tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.4" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></>,
  // 카테고리
  strategy: <><circle cx="12" cy="5.5" r="2.5" /><path d="M9.5 10h5l-1 6h-3zM7 20h10l-1.5-4h-7z" /></>,
  party: <><path d="M4 20 9 7l8 8z" /><path d="M14 4c1 1 1 2 0 3M18 6c1.5.5 2 1.5 1.5 3M17 2.5v1.5M21 11h-1.5" /></>,
  mystery: <><circle cx="10" cy="10" r="6" /><path d="M14.5 14.5 20 20" /><path d="M8 9a2 2 0 1 1 3 1.7c-.7.4-1 .8-1 1.6M10 14.5v.1" /></>,
  coop: <><path d="M3 12.5 7.5 8l3.5 2.5L14.5 8 21 12.5" /><path d="M7 15.5l2.5 2.5M10 13.5l3.5 3.5M13 12l3 3M3 12.5l5 5.5c1 1 2 1 3 0l7-6" /></>,
  classic: <><rect x="4" y="3" width="3.2" height="18" rx="1.6" /><rect x="10.4" y="3" width="3.2" height="18" rx="1.6" /><rect x="16.8" y="3" width="3.2" height="18" rx="1.6" /><path d="M5.6 8v.1M5.6 12v.1M18.4 8v.1M18.4 12v.1" /></>,
  cards: <><rect x="3" y="6" width="11" height="15" rx="1.5" transform="rotate(-10 8.5 13.5)" /><rect x="9" y="3" width="11" height="15" rx="1.5" /><path d="M14.5 8.5l1.8 2-1.8 2-1.8-2z" /></>,
  // 룰 칸
  goal: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r=".8" /></>,
  setup: <><path d="M3 8l9-4 9 4-9 4z" /><path d="M3 8v8l9 4 9-4V8M12 12v8" /></>,
  play: <><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8" /><path d="M4 3.5V8h4.5M4 13a8 8 0 0 0 14.5 4.5L20 16" /><path d="M20 20.5V16h-4.5" /></>,
  special: <><path d="m12 3 2.6 5.6 6 .6-4.5 4 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.5-4 6-.6z" /></>,
  win: <><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v3M8 21h8l-1-4H9z" /></>,
  tips: <><path d="M9 17h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>,
  example: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  // 상태 · 기타
  dice: <><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" /><path d="M8.5 8.5v.1M15.5 8.5v.1M12 12v.1M8.5 15.5v.1M15.5 15.5v.1" /></>,
  alert: <><path d="M12 3 2.5 20h19z" /><path d="M12 10v4.5M12 17.5v.1" /></>,
  check: <><path d="M4.5 12.5 9.5 17 19.5 6.5" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.8" /><path d="m4 18 5.5-5.5 4 4 2.5-2.5L20 18" /></>,
  map: <><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" /><path d="M9 4v14M15 6v14" /></>,
  pencil: <><path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4" /></>,
  close: <><path d="M6 6l12 12M18 6 6 18" /></>,
};

export const Icon = ({ name, size = 20, strokeWidth = 2, className = "", title }) => (
  <svg
    className={`icon ${className}`.trim()}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden={title ? undefined : true}
    role={title ? "img" : undefined}
  >
    {title && <title>{title}</title>}
    {PATHS[name] ?? PATHS.dice}
  </svg>
);
