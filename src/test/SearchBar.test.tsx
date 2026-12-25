import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import SearchBar from "../components/SearchBar";

describe("SearchBar", () => {
  it("renders the input and search button", async () => {
    render(<SearchBar onSearch={vi.fn()} />);

    //✉️:
    // screen.debug();

    const input = screen.getByRole("textbox", {
      name: /github username/i, //✉️:Case-insensitive
    });

    //✉️:
    // screen.debug(input);

    expect(input).toBeInTheDocument();

    const submitBtn = screen.getByText(/search/i, {
      exact: true, //✉️:default -> exact: false
    });
    //✉️ The getByText function is one of the more commonly used functions and its purpose is to find elements by any text content that they may have.

    expect(submitBtn).toBeInTheDocument();
  });

  it("calls onSearch when the search button is clicked", async () => {
    const user = userEvent.setup();
    const mockHandler = vi.fn();
    render(<SearchBar onSearch={mockHandler} />);

    const submitBtn = screen.getByRole("button", {
      name: /search/i,
    });
    await user.click(submitBtn);

    expect(mockHandler.mock.calls).toHaveLength(1);
  });
});
