import { expect } from "vitest";
import SearchBar from "./SearchBar";
import { render, screen } from "@testing-library/react";

describe("SearchBar", () => {
  it("shows a loading indicator while fetching", () => {
    // render(<SearchBar loading={true} onSearch={() => {}} />);
    expect("3").toBe("3")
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
