import { describe, expect, it } from "vitest";
import { books, type Book } from "../data/books";
import { sortBooks, type SortOrder } from "../sortBooks";

const bookList: Book[] = [
  { ...books[0], id: 1, title: "zebra", author: "Baker", rating: 3 },
  { ...books[0], id: 2, title: "Alpha", author: "clark", rating: 5 },
  { ...books[0], id: 3, title: "alpha", author: "adams", rating: 4 },
  { ...books[0], id: 4, title: "Beta", author: "baker", rating: 5 }
];

describe("sortBooks", () => {
  it.each<{ order: SortOrder; expectedIds: number[] }>([
    { order: "default", expectedIds: [1, 2, 3, 4] },
    { order: "title", expectedIds: [2, 3, 4, 1] },
    { order: "author", expectedIds: [3, 1, 4, 2] },
    { order: "rating", expectedIds: [2, 4, 3, 1] }
  ])("sorts by $order without mutation and preserves input order for ties", ({
    order,
    expectedIds
  }) => {
    const input = Object.freeze(bookList.map((book) => Object.freeze({ ...book })));
    const original = input.map((book) => ({ ...book }));

    const result = sortBooks(input, order);

    expect(result.map((book) => book.id)).toEqual(expectedIds);
    expect(input).toEqual(original);
    expect(result).not.toBe(input);
  });

  it("handles empty and single-book lists", () => {
    expect(sortBooks([], "title")).toEqual([]);
    expect(sortBooks([bookList[0]], "rating")).toEqual([bookList[0]]);
  });
});
