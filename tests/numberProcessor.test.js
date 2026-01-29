// Import the functions from numberProcessor.js
const { readNumberFile, calculateSum, findHighest, findLowest, calculateAverage } = require("../src/numberProcessor");

// Group all number processor tests
describe("Number Processor Functions", () => {

  // Read the numbers once for all tests
  const numbers = readNumberFile("data/sample-numbers.txt");

  test("should calculate the sum of all numbers", () => {
    const result = calculateSum(numbers);
    expect(result).toBe(2597); 
  });

  test("should find the highest number", () => {
    const result = findHighest(numbers);
    expect(result).toBe(96);
  });

  test("should find the lowest number", () => {
    const result = findLowest(numbers);
    expect(result).toBe(73);
  });

  test("should calculate the average", () => {
    const result = calculateAverage(numbers);
    expect(result).toBeCloseTo(86.57, 2); 
  });

});