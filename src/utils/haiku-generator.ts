import { closingLines, middleLines, openingLines } from "@utils/haiku-lines";
import type { Haiku, Line } from "../types/haiku";
import { countSyllables } from "./syllables";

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
