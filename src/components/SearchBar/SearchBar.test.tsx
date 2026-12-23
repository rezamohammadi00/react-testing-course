import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import SearchBar from "./SearchBar";

describe("SearchBar", () => {
  it("renders the input and search button", async () => {
    render(<SearchBar onSearch={vi.fn()} />);
    // screen.debug();

    const input = screen.getByRole("textbox", {
      name: /github username/i,
    });
    // screen.debug(input);
    expect(input).toBeInTheDocument();

    const submitBtn = screen.getByRole("button", {
      name: /search/i, //✉️: case insensitive
    });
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

//✉️:
// Here are 10 templates for naming component tests, with examples from your ErrorMessage and SearchBar components.
// renders X: "renders the error message"
// renders X when Y (conditional UI): "renders a retry button when onRetry is provided"
// does not render X when Y: "does not render a retry button when onRetry is not provided"
// calls X when user does Y (interactions): "calls onRetry when the retry button is clicked"
// displays X after Y (state or async changes): "displays results after the user types a query"
// has accessible X (a11y): "exposes an alert role for screen readers"
// updates X when Y (controlled inputs, state): "updates the input value when the user types"
// is disabled / enabled when Y: "disables the submit button when the input is empty"
// shows X while Y (loading, error, empty states): "shows a loading indicator while fetching"
// applies X when Y (styling, variants): "applies the error-container class"

/*✉️:
based on:

import { useState } from "react";

interface Props {
  onSearch: (username: string) => void;
  loading: boolean;
}

export default function SearchBar({ onSearch, loading }: Props) {
  const [input, setInput] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) {
      setValidationError("Please enter a GitHub username.");
      return;
    }
    setValidationError("");
    onSearch(input.trim());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (validationError) setValidationError("");
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div className="search-input-wrapper">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={input}
          onChange={handleChange}
          placeholder="Search GitHub username..."
          aria-label="GitHub username"
          className={`search-input ${validationError ? "input-error" : ""}`}
          disabled={loading}
        />
        {input && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => {
              setInput("");
              setValidationError("");
            }}
            aria-label="Clear input"
          >
            ×
          </button>
        )}
        {validationError && (
          <p className="validation-error" role="alert">
            {validationError}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="search-btn"
        disabled={loading}
        aria-label="Search"
      >
        {loading ? <span className="spinner" /> : "Search"}
      </button>
    </form>
  );
}

```

wrote test for me:

```typescriptreact
import { describe, expect, it } from "vitest";
import SearchBar from "./SearchBar";
import { render } from "@testing-library/react";

describe("SearchBar", () => {});

*/
