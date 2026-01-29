const fs = require("fs");

// Reads a text file and returns its contents
function readTextFile(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

// Count the total number of words
function countWords(text) {
  const words = text.trim().split(/\s+/);
  return words.length;
}

// Find the longest word
function findLongestWord(text) {
  const words = text.trim().split(/\s+/);
  let longestWord = "";

  for (let word of words) {
    // remove punctuation
    const cleanWord = word.replace(/[^a-zA-Z]/g, "");
    if (cleanWord.length > longestWord.length) {
      longestWord = cleanWord;
    }
  }

  return longestWord;
}

// Count how many lines the file has
function countLines(text) {
  const lines = text.split("\n");
  return lines.length;
}


if (require.main === module) {
  const quotesText = readTextFile("data/quotes.txt");
  const sampleText = readTextFile("data/sample-text.txt");

  console.log("Quotes file:");
  console.log("Words:", countWords(quotesText));
  console.log("Longest word:", findLongestWord(quotesText));
  console.log("Lines:", countLines(quotesText));

  console.log("\nSample text file:");
  console.log("Words:", countWords(sampleText));
  console.log("Longest word:", findLongestWord(sampleText));
  console.log("Lines:", countLines(sampleText));
}


module.exports = {
  readTextFile,
  countWords,
  findLongestWord,
  countLines
};

