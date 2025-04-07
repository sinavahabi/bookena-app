import moment from "jalali-moment";
import { genreType, genreTypeToEn } from "../conf/dict";
import { addCommas, digitsEnToFa, digitsFaToEn } from "@persian-tools/persian-tools";

export const translateWords = (word) => genreType[word];

export const translateWordsToEn = (word) => genreTypeToEn[word] === undefined ? word : genreTypeToEn[word];

export const translateDate = (date, format) => {
  const jalali = moment(date);
  const persianDateFormat = jalali.locale('fa').format(`YYYY${format || '/'}MM${format || '/'}DD`);
  return digitsEnToFa(persianDateFormat);
};

export const translateNumbers = (num, sliceNumber = false) => {
  if (sliceNumber) return digitsEnToFa(addCommas(num));
  return digitsEnToFa(num);
};

export const translateNumbersToEn = (num, sliceNumber = false) => {
  if (sliceNumber) return digitsFaToEn(addCommas(num));
  return digitsFaToEn(num);
};