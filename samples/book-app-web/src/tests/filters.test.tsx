import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("BookFilters", () => {
  it("clears search, genre, and status so all books are shown again", async () => {
    const user = userEvent.setup();
    render(<App />);

    const search = screen.getByRole("searchbox", { name: /search/i });
    const genre = screen.getByRole("combobox", { name: /genre/i });
    const status = screen.getByRole("combobox", { name: /status/i });

    await user.type(search, "the");
    await user.selectOptions(genre, "Fantasy");
    await user.selectOptions(status, "unread");
    expect(screen.queryByRole("heading", { name: "12 books shown" })).toBeNull();

    await user.click(screen.getByRole("button", { name: "Clear filters" }));

    expect((search as HTMLInputElement).value).toBe("");
    expect((genre as HTMLSelectElement).value).toBe("all");
    expect((status as HTMLSelectElement).value).toBe("all");
    expect(screen.getByRole("heading", { name: "12 books shown" })).toBeTruthy();
  });
});
