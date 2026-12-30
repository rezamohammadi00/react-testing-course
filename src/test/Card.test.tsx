//Goal: Test components that rely on setTimeout (like the Card component's 5-second timeout) without actually waiting in real tim

import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Card from "../components/Card";

describe("Card", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });
  //   ---

  it("selects null after timing out", () => {
    const onSelect = vi.fn();
    render(<Card onSelect={onSelect} />);

    act(() => {
      vi.advanceTimersByTime(100); // 100ms ==.1s بعد
    });
    expect(onSelect).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1000); // 1s بعد
    });
    expect(onSelect).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(3900); // 3.9s بعد
    });
    expect(onSelect).toHaveBeenCalled();
  });

  it("accepts selections before timeout", () => {
    const onSelect = vi.fn();

    render(<Card onSelect={onSelect} />);

    const btn = screen.getByRole("button", {
      name: "1",
    });
    fireEvent.click(btn);

    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it("cleans up on unmount", () => {
    const onSelect = vi.fn();
    const { unmount } = render(<Card onSelect={onSelect} />);

    unmount();
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onSelect).not.toHaveBeenCalled();
  });
});
