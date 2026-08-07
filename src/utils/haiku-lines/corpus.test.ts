import { describe, expect, it } from "vitest";
import { countSyllables } from "../haiku-generator";
import { closingLines, middleLines, openingLines } from "./index";

describe("haiku line pools", () => {
  it.each(openingLines)("opening line '%s' has 5 syllables", (line) => {
    expect(countSyllables(line)).toBe(5);
  });

  it.each(middleLines)("middle line '%s' has 7 syllables", (line) => {
    expect(countSyllables(line)).toBe(7);
  });

  it.each(closingLines)("closing line '%s' has 5 syllables", (line) => {
    expect(countSyllables(line)).toBe(5);
  });
});
