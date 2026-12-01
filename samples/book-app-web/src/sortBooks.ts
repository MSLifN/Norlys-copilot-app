import type { Book } from "./data/books";

export type SortOrder = "default" | "title" | "author" | "rating";

export function sortBooks(bookList: readonly Book[], sortOrder: SortOrder): Book[] {
  const sortedBooks = [...bookList];

  switch (sortOrder) {
    case "title":
      return sortedBooks.sort((a, b) =>
        a.title.localeCompare(b.title, "en", { sensitivity: "base" })
      );
    case "author":
      return sortedBooks.sort((a, b) =>
        a.author.localeCompare(b.author, "en", { sensitivity: "base" })
      );
    case "rating":
      return sortedBooks.sort((a, b) => b.rating - a.rating);
    default:
      return sortedBooks;
  }
}
