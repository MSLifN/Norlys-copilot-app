import React from "react";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getReadingStats, ReadingStats } from "../components/ReadingStats";
import { books } from "../data/books";

describe("ReadingStats", () => {
  it("counts read, unread, and favorite books from the provided list", () => {
    const stats = getReadingStats(books);

    expect(stats.totalCount).toBe(12);
    expect(stats.readCount).toBe(7);
    expect(stats.unreadCount).toBe(5);
    expect(stats.favoriteCount).toBe(7);
  });

  it("renders the favorite count so the stats regression scenario is easy to spot", () => {
    render(<ReadingStats books={books} />);

    const stats = screen.getByRole("region", { name: /reading stats/i });
    expect(within(stats).getByText("Favorites")).toBeTruthy();
    expect(within(stats).getByLabelText("Favorites: 7 (58%)")).toBeTruthy();
  });

  it("rounds the favorite percentage and counts unread favorites", () => {
    const sample = books.slice(0, 3).map((book, index) => ({
      ...book,
      isRead: index !== 0,
      isFavorite: index === 0
    }));

    expect(getReadingStats(sample).favoritePercentage).toBe(33);

    render(<ReadingStats books={sample} />);
    expect(screen.getByLabelText("Favorites: 1 (33%)")).toBeTruthy();
  });

  it("shows 0 (0%) favorites when no books are visible", () => {
    expect(getReadingStats([]).favoritePercentage).toBe(0);

    render(<ReadingStats books={[]} />);
    expect(screen.getByLabelText("Favorites: 0 (0%)")).toBeTruthy();
  });
});
