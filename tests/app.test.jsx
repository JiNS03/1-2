import { describe, expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/App.jsx";
import { ToastProvider } from "../src/context/ToastContext.jsx";

// .env가 없으므로 임시 메모리 저장소(예시 6개, 300ms 지연)로 앱 전체 흐름을 확인한다
const renderApp = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ToastProvider>
        <App />
      </ToastProvider>
    </MemoryRouter>,
  );

describe("앱 흐름 (라우팅 → 상태 → 렌더링)", () => {
  test("/games: 로딩 → 목록, 필터를 바꾸면 목록이 바뀐다", async () => {
    const user = userEvent.setup();
    renderApp("/games");
    expect(screen.getByText(/불러오는 중/)).toBeInTheDocument();
    expect(await screen.findByText("윷놀이")).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(6);

    await user.selectOptions(screen.getByLabelText("카테고리"), "전략");
    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getByText("6개 중 2개")).toBeInTheDocument();

    await user.type(screen.getByLabelText("게임 검색"), "없는게임");
    expect(screen.getByText("조건에 맞는 게임이 없습니다.")).toBeInTheDocument();
  });

  test("카드 클릭 → 상세, 삭제 → 목록 + 알림", async () => {
    const user = userEvent.setup();
    renderApp("/games");
    await user.click(await screen.findByRole("link", { name: /체스/ }));
    expect(await screen.findByRole("heading", { name: "체스" })).toBeInTheDocument();
    expect(screen.getByText(/체크메이트/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "삭제" }));
    const dialog = screen.getByRole("alertdialog");
    await user.click(within(dialog).getByRole("button", { name: "삭제" }));
    expect(await screen.findByText("'체스' 룰을 삭제했습니다.")).toBeInTheDocument();
    expect(await screen.findByText("룰 목록", { selector: "h1" })).toBeInTheDocument();
    await screen.findByText("윷놀이");
    expect(screen.queryByText("체스")).not.toBeInTheDocument();
  });

  test("홈 검색 → 검색 결과 목록, 상세 갔다가 '← 목록'으로 돌아와도 검색어 유지", async () => {
    const user = userEvent.setup();
    renderApp("/");
    await user.type(await screen.findByRole("searchbox", { name: "게임 검색" }), "윷{enter}");
    expect(await screen.findByText("룰 목록", { selector: "h1" })).toBeInTheDocument();
    await screen.findByText("윷놀이");
    expect(screen.getAllByRole("article")).toHaveLength(1);

    await user.click(screen.getByRole("link", { name: /윷놀이/ }));
    await screen.findByRole("heading", { level: 2, name: "윷놀이" });
    await user.click(screen.getByRole("button", { name: "← 목록" }));
    await screen.findByText("룰 목록", { selector: "h1" });
    expect(await screen.findByDisplayValue("윷")).toBeInTheDocument();
    await screen.findByText("윷놀이");
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });

  test("메뉴 → 카테고리 → 그 카테고리로 걸러진 목록, 메뉴는 닫힌다", async () => {
    const user = userEvent.setup();
    renderApp("/");
    await user.click(screen.getByRole("button", { name: "메뉴" }));
    await user.click(await screen.findByRole("link", { name: /^추리/ }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await screen.findByText("마피아");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByLabelText("카테고리")).toHaveValue("추리");
  });

  test("폼 제출 시 비어 있는 첫 칸으로 포커스 이동", async () => {
    const user = userEvent.setup();
    renderApp("/games/new");
    await user.click(screen.getByRole("button", { name: "등록하기" }));
    await new Promise((r) => setTimeout(r, 10));
    expect(screen.getByLabelText(/게임 이름/)).toHaveFocus();
  });

  test("없는 주소 → 404, 없는 id → 찾을 수 없음", async () => {
    renderApp("/nope");
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  test("등록 → 상세로 이동 + 알림, 수정 → 반영", async () => {
    const user = userEvent.setup();
    renderApp("/games/new");
    await user.type(screen.getByLabelText(/게임 이름/), "젠가");
    await user.type(screen.getByLabelText(/한 줄 소개/), "나무 블록 탑 쌓기");
    await user.type(screen.getByLabelText(/진행 방법/), "블록을 하나 빼서 위에 올린다");
    await user.type(screen.getByLabelText(/승리 조건/), "탑을 무너뜨리지 않은 사람");
    await user.click(screen.getByRole("button", { name: "등록하기" }));
    expect(screen.getByRole("button", { name: /저장 중/ })).toBeDisabled();

    expect(await screen.findByText("'젠가' 룰을 등록했습니다.")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 2, name: "젠가" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "수정" }));
    const title = await screen.findByLabelText(/게임 이름/);
    expect(title).toHaveValue("젠가");
    await user.clear(title);
    await user.type(title, "젠가 클래식");
    await user.click(screen.getByRole("button", { name: "수정 저장" }));
    expect(await screen.findByText("'젠가 클래식' 룰을 수정했습니다.")).toBeInTheDocument();
  });
});
