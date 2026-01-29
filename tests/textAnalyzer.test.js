const { readTextFile, countWords, findLongestWord, countLines } = require("../src/textAnalyzer");

// Group tests for readability
describe("Text Analyzer Functions", () => {

  test("should count total number of words in quotes.txt", () => {
    const text = readTextFile("data/quotes.txt");
    const result = countWords(text);
    expect(result).toBe(108); // 
  });

  test("should find the longest word in quotes.txt", () => {
    const text = readTextFile("data/quotes.txt");
    const result = findLongestWord(text);
    expect(result).toBe("sophistication"); 
  });

  test("should count lines in quotes.txt", () => {
    const text = readTextFile("data/quotes.txt");
    const result = countLines(text);
    expect(result).toBe(10); 
  });

  test("should count total number of words in sample-text.txt", () => {
    const text = readTextFile("data/sample-text.txt");
    const result = countWords(text);
    expect(result).toBe(207); 
  });

  test("should find the longest word in sample-text.txt", () => {
    const text = readTextFile("data/sample-text.txt");
    const result = findLongestWord(text);
    expect(result).toBe("infrastructure"); 
  });

  test("should count lines in sample-text.txt", () => {
    const text = readTextFile("data/sample-text.txt");
    const result = countLines(text);
    expect(result).toBe(1); 
  });

});