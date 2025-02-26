import { genreType, genreTypeToEn } from "../dict/dict";

export const translateWords = (word) => {
  return genreType[word];
};

export const translateWordsToEn = (word) => {
  return genreTypeToEn[word] === undefined ? word : genreTypeToEn[word]
};