import React from "react";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App";
import { books } from "../data/books";

afterEach(cleanup);

function shownTitles() {
  return screen.getAllByRole("article").map((card) =>
    within(card).getByRole("heading", { level: 2 }).textContent
  );
}

describe("book sorting controls", () => {
  it("starts in seed order, supports each sort choice, and restores default order", async () => {
    const user = userEvent.setup();
    render(<App />);
    const sortControl = screen.getByRole("combobox", { name: "Sort by" });
    const originalTitles = books.map((book) => book.title);

    expect(shownTitles()).toEqual(originalTitles);

    await user.selectOptions(sortControl, "Title A-Z");
    expect(shownTitles().slice(0, 3)).toEqual([
      "A Wizard of Earthsea", "Atomic Habits", "Braiding Sweetgrass"
    ]);

    await user.selectOptions(sortControl, "Author A-Z");
    expect(shownTitles().slice(0, 3)).toEqual([
      "Project Hail Mary", "The Night Circus", "Tomorrow, and Tomorrow, and Tomorrow"
    ]);

    await user.selectOptions(sortControl, "Rating high-to-low");
    expect(shownTitles().slice(0, 4)).toEqual([
      "The Hobbit", "A Wizard of Earthsea", "Kindred", "The Book Thief"
    ]);
    expect(screen.getByLabelText("Total: 12")).toBeTruthy();

    await user.selectOptions(sortControl, "Default order");
    expect(shownTitles()).toEqual(originalTitles);
    expect(books.map((book) => book.title)).toEqual(originalTitles);
  });

  it("combines sorting with all filters and keeps displayed stats and empty states accurate", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByRole("combobox", { name: "Sort by" }), "rating");
    await user.selectOptions(screen.getByRole("combobox", { name: "Genre" }), "Nonfiction");
    await user.selectOptions(screen.getByRole("combobox", { name: "Status" }), "unread");
    await user.type(screen.getByRole("searchbox", { name: "Search" }), "a");

    expect(shownTitles()).toEqual(["Braiding Sweetgrass", "Atomic Habits"]);
    for (const label of ["Total: 2", "Read: 0", "Unread: 2", "Favorites: 1", "Average rating: 4.5"]) {
      expect(screen.getByLabelText(label)).toBeTruthy();
    }

    await user.clear(screen.getByRole("searchbox", { name: "Search" }));
    await user.type(screen.getByRole("searchbox", { name: "Search" }), "WALL");
    expect(shownTitles()).toEqual(["Braiding Sweetgrass"]);
    expect(screen.getByLabelText("Total: 1")).toBeTruthy();
    expect(screen.getByLabelText("Average rating: 5.0")).toBeTruthy();

    await user.selectOptions(screen.getByRole("combobox", { name: "Status" }), "read");
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByRole("status").textContent).toContain(
      "Try a different search term, genre, or reading status."
    );
    for (const label of ["Total: 0", "Read: 0", "Unread: 0", "Favorites: 0", "Average rating: 0.0"]) {
      expect(screen.getByLabelText(label)).toBeTruthy();
    }
  });
});
