const generateNumbers = (start, end) => Array.from({ length: end - start + 1 }, (_, index) => start + index);
export default generateNumbers;