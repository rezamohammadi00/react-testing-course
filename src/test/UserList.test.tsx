import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { User } from "../types/user";
import { UserList } from "../components/UserList";

describe("UserList", () => {
  it("renders a list item for a given user", async () => {
    const getUsers = vi.fn<() => Promise<User[]>>(async () => [
      {
        id: 1,
        name: "David Choi",
        username: "dave",
        email: "dave@test.com",
      },
    ]);
    const users = await getUsers();

    render(<UserList users={users} />);

    const li = screen.getByTestId("li-1"); //✉️: The getByTestId searches for a property data‑testid

    expect(li).toBeInTheDocument();
    //✉️: means the li variable is indeed in the rendered document.
  });
});
