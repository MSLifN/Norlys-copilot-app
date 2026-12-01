import React from "react";
import type { ReadingStatus } from "../App";
import type { SortOrder } from "../sortBooks";

type BookFiltersProps = {
  genres: string[];
  searchTerm: string;
  selectedGenre: string;
  readingStatus: ReadingStatus;
  sortOrder: SortOrder;
  onSortOrderChange: (value: SortOrder) => void;
  onSearchTermChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onReadingStatusChange: (value: ReadingStatus) => void;
};

export function BookFilters({
  genres,
  searchTerm,
  selectedGenre,
  readingStatus,
  sortOrder,
  onSortOrderChange,
  onSearchTermChange,
  onGenreChange,
  onReadingStatusChange
}: BookFiltersProps) {
  return (
    <section className="filters" aria-label="Book filters">
      <label>
        Search
        <input
          type="search"
          value={searchTerm}
          placeholder="Search by title or author"
          onChange={(event) => onSearchTermChange(event.target.value)}
        />
      </label>

      <label>
        Genre
        <select value={selectedGenre} onChange={(event) => onGenreChange(event.target.value)}>
          <option value="all">All genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </label>

      <label>
        Status
        <select
          value={readingStatus}
          onChange={(event) => onReadingStatusChange(event.target.value as ReadingStatus)}
        >
          <option value="all">All books</option>
          <option value="read">Read</option>
          <option value="unread">Unread</option>
        </select>
      </label>

      <label>
        Sort by
        <select
          value={sortOrder}
          onChange={(event) => onSortOrderChange(event.target.value as SortOrder)}
        >
          <option value="default">Default order</option>
          <option value="title">Title A-Z</option>
          <option value="author">Author A-Z</option>
          <option value="rating">Rating high-to-low</option>
        </select>
      </label>
    </section>
  );
}
