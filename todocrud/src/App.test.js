import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => localStorage.clear());

test("할 일을 추가하고 수정한 뒤 완료 상태를 저장하고 삭제한다", () => {
  const { unmount } = render(<App />);
  const input = screen.getByPlaceholderText("할 일을 입력하세요");
  fireEvent.change(input, { target: { value: "프로필 확인" } });
  fireEvent.click(screen.getByRole("button", { name: "추가" }));
  expect(screen.getByText("프로필 확인")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "수정" }));
  fireEvent.change(screen.getByDisplayValue("프로필 확인"), { target: { value: "모바일 프로필 확인" } });
  fireEvent.click(screen.getByRole("button", { name: "저장" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "완료 상태 변경" }));
  expect(screen.getByText("완료 1")).toBeInTheDocument();

  unmount();
  render(<App />);
  expect(screen.getByText("모바일 프로필 확인")).toBeInTheDocument();
  expect(screen.getByRole("checkbox", { name: "완료 상태 변경" })).toBeChecked();
  fireEvent.click(screen.getByRole("button", { name: "삭제" }));
  expect(screen.queryByText("모바일 프로필 확인")).not.toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("todos"))).toEqual([]);
});
