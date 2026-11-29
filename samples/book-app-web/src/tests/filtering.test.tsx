import { describe, expect, it } from "vitest";
import { filterBooks, type BookFiltersState } from "../App";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it.each([
    ["title", "hobbit", "HOBBIT", "The Hobbit"],
    ["author", "tolkien", "TOLKIEN", "The Hobbit"]
  ])("returns the same books for lowercase and uppercase %s searches", (_, lowercase, uppercase, title) => {
    const lowerResults = filterBooks(books, { ...defaultFilters, searchTerm: lowercase });
    const upperResults = filterBooks(books, { ...defaultFilters, searchTerm: uppercase });

    expect(lowerResults.map((book) => book.title)).toEqual([title]);
    expect(upperResults).toEqual(lowerResults);
  });

  it("filters by genre and reading status together", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      selectedGenre: "Fantasy",
      readingStatus: "unread"
    });

    expect(results.map((book) => book.title)).toEqual(["The Night Circus"]);
  });
});
