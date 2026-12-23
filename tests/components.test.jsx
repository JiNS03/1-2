import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AsyncView } from "../src/components/AsyncView.jsx";
import { GameForm } from "../src/components/GameForm.jsx";
import { FilterBar } from "../src/components/FilterBar.jsx";
import { DiceRoller } from "../src/components/DiceRoller.jsx";
import { EMPTY_GAME } from "../src/lib/validate.js";
import { EMPTY_FILTER } from "../src/lib/filterGames.js";

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe("AsyncView: 로딩 · 에러 · 빈 상태 통일", () => {
  test("loading → 스피너 문구", () => {
    wrap(<AsyncView status="loading">{() => "내용"}</AsyncView>);
    expect(screen.getByRole("status")).toHaveTextContent("불러오는 중");
  });
  test("error → 실패 문구 + 다시 시도", async () => {
    const onRetry = vi.fn();
    wrap(<AsyncView status="error" error={new Error("네트워크")} onRetry={onRetry}>{() => "내용"}</AsyncView>);
    expect(screen.getByRole("alert")).toHaveTextContent("요청에 실패했습니다. 다시 시도하세요.");
    await userEvent.click(screen.getByRole("button", { name: "다시 시도" }));
    expect(onRetry).toHaveBeenCalled();
  });
  test("빈 데이터 → 빈 상태 문구", () => {
    wrap(<AsyncView status="success" isEmpty>{() => "내용"}</AsyncView>);
    expect(screen.getByText("표시할 데이터가 없습니다.")).toBeInTheDocument();
  });
  test("성공 → children", () => {
    wrap(<AsyncView status="success">{() => "내용"}</AsyncView>);
    expect(screen.getByText("내용")).toBeInTheDocument();
  });
});

describe("GameForm", () => {
  const setup = (props = {}) => {
    const onSubmit = vi.fn();
    wrap(<GameForm initialValues={EMPTY_GAME} submitLabel="등록하기" onSubmit={onSubmit} onCancel={() => {}} {...props} />);
    return { onSubmit, user: userEvent.setup() };
  };

  test("빈 값으로 제출하면 에러가 보이고 onSubmit은 호출되지 않는다", async () => {
    const { onSubmit, user } = setup();
    await user.click(screen.getByRole("button", { name: "등록하기" }));
    expect(screen.getByText("게임 이름을 입력하세요.")).toBeInTheDocument();
    expect(screen.getByText(/잘못된 항목이 4개/)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("입력하면 미리보기가 바뀌고, 올바르면 정리된 값으로 제출", async () => {
    const { onSubmit, user } = setup();
    await user.type(screen.getByLabelText(/게임 이름/), "오목");
    expect(screen.getByRole("heading", { level: 2, name: "오목" })).toBeInTheDocument(); // 미리보기
    await user.type(screen.getByLabelText(/한 줄 소개/), "다섯 개 잇기");
    await user.type(screen.getByLabelText(/진행 방법/), "번갈아 둔다{enter}한 번 놓으면 끝");
    await user.type(screen.getByLabelText(/승리 조건/), "5개 연속");
    expect(screen.getByText("한 번 놓으면 끝")).toBeInTheDocument(); // 단계 목록 미리보기
    await user.click(screen.getByRole("button", { name: "등록하기" }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ title: "오목", playersMin: 2, playTime: 30 }));
  });

  test("제출 중이면 버튼 비활성화 + 진행 문구, 실패 메시지 표시", () => {
    setup({ submitting: true, submitError: new Error("권한 없음") });
    expect(screen.getByRole("button", { name: /저장 중/ })).toBeDisabled();
    expect(screen.getByText(/저장에 실패했습니다/)).toBeInTheDocument();
    expect(screen.getByText(/권한 없음/)).toBeInTheDocument();
  });
});

describe("DiceRoller", () => {
  test("굴리면 굴리는 중 표시 → 게임 하나가 카드로 나온다", async () => {
    const games = [
      { id: "1", title: "오목", summary: "s", category: "전략", difficulty: "easy", playersMin: 2, playersMax: 2, playTime: 15 },
    ];
    wrap(<DiceRoller games={games} />);
    expect(screen.getByText(/주사위를 굴려서/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "주사위 굴리기" }));
    expect(screen.getByRole("button", { name: "데굴데굴…" })).toBeDisabled();
    expect(await screen.findByText("오늘의 게임은…")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /오목/ })).toHaveAttribute("href", "/games/1");
    expect(screen.getByRole("button", { name: "한 번 더 굴리기" })).toBeEnabled();
  });
});

describe("FilterBar (controlled)", () => {
  test("선택을 바꾸면 새 필터로 onChange", async () => {
    const onChange = vi.fn();
    wrap(<FilterBar filter={EMPTY_FILTER} onChange={onChange} resultCount={6} totalCount={6} />);
    await userEvent.selectOptions(screen.getByLabelText("난이도"), "hard");
    expect(onChange).toHaveBeenCalledWith({ ...EMPTY_FILTER, difficulty: "hard" });
    expect(screen.getByText("전체 6개")).toBeInTheDocument();
  });
});
