import { describe, expect, it } from "vitest";
import { countSyllables } from "./haiku-generator";

describe("countSyllables", () => {
  it("counts one syllable per plain vowel", () => {
    expect(countSyllables("La luna canta")).toBe(5);
  });

  it("counts unaccented diphthongs and triphthongs as one syllable", () => {
    expect(countSyllables("aire")).toBe(2);
    expect(countSyllables("viento")).toBe(2);
    expect(countSyllables("buey")).toBe(1);
  });

  it("keeps hiato across a mute h between vowels", () => {
    expect(countSyllables("ahora")).toBe(3);
  });

  it("does not turn a word-final y into an extra vowel", () => {
    expect(countSyllables("hoy")).toBe(1);
    expect(countSyllables("fluye")).toBe(2);
  });

  it("splits hiato when the tilde falls on the closing vowel of a diphthong", () => {
    expect(countSyllables("río")).toBe(2);
    expect(countSyllables("día")).toBe(2);
    expect(countSyllables("Rocío frío")).toBe(5);
  });

  it("splits hiato when the tilde falls on the opening vowel of a diphthong", () => {
    expect(countSyllables("continúa")).toBe(4);
    expect(countSyllables("reír")).toBe(2);
  });

  it("counts the standalone conjunction y as a syllable", () => {
    expect(countSyllables("papel y hondo eco")).toBe(7);
  });
});
