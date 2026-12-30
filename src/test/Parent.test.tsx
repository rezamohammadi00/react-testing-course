import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Parent from "../components/Parent";

vi.mock("../components/Child", () => ({
  default: () => <div data-testid="mock-child">Mocked Child</div>,
}));

describe("Parent", () => {
  it("renders the mocked child", () => {
    render(<Parent />);
    screen.debug();
    expect(screen.getByTestId("mock-child")).toBeInTheDocument();
  });
});
