import { closingLines, middleLines, openingLines } from "@utils/haiku-lines";
import type { Haiku, Line } from "../types/haiku";

const ACCENT_FOLD: Record<string, string> = {
  á: "a",
  é: "e",
  í: "i",
  ó: "o",
  ú: "u",
  ü: "u",
};

const VOWELS = "aeiou";

const DIPHTHONGS = ["ai", "au", "ei", "eu", "oi", "ou", "ia", "ie", "io", "ua", "ue", "uo", "iu", "ui"];

const foldAccent = (char: string) => ACCENT_FOLD[char] ?? char;

const isAccentedClosedVowel = (char: string) => char === "í" || char === "ú";

export const countSyllables = (text: string) => {
  const cleaned = text.toLowerCase().replace(/[^a-zñáéíóúü\s]/g, "");
  const words = cleaned.split(/\s+/).filter((word) => word.length > 0);

  let syllables = 0;

  for (const word of words) {
    if (word === "y") {
      syllables++;
      continue;
    }

    let i = 0;

    while (i < word.length) {
      const foldedChar = foldAccent(word[i]);

      if (!VOWELS.includes(foldedChar)) {
        i++;
        continue;
      }

      const rawTriplet = word.slice(i, i + 3);
      const rawPair = word.slice(i, i + 2);
      const foldedTriplet = [...rawTriplet].map(foldAccent).join("");
      const foldedPair = [...rawPair].map(foldAccent).join("");
      const tripletIsAllVowels = rawTriplet.length === 3 && [...foldedTriplet].every((c) => VOWELS.includes(c));
      const tripletHasAccentedClosedVowel = [...rawTriplet].some(isAccentedClosedVowel);
      const pairHasAccentedClosedVowel = [...rawPair].some(isAccentedClosedVowel);

      if (tripletIsAllVowels && !tripletHasAccentedClosedVowel) {
        syllables++;
        i += 3;
        continue;
      }

      if (DIPHTHONGS.includes(foldedPair) && !pairHasAccentedClosedVowel) {
        syllables++;
        i += 2;
        continue;
      }

      syllables++;
      i++;
    }
  }

  return syllables;
};

const getRandomLine = (lines: string[]): Line => {
  const index = Math.floor(Math.random() * lines.length);
  const text = lines[index];

  return {
    text,
    syllabes: countSyllables(text),
  };
};

const generateHaiku = (): Haiku => ({
  opening: getRandomLine(openingLines),
  middle: getRandomLine(middleLines),
  closing: getRandomLine(closingLines),
});

export default generateHaiku;
