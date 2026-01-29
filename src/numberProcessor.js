const fs = require("fs");

function readNumberFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split("\n");
  const numbers = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.length > 0) {
      numbers.push(parseFloat(line));
    }
  }

  return numbers;
}


// Calculate the sum of all numbers
function calculateSum(numbers) {
  let sum = 0;
  for (let num of numbers) {
    sum += num;
  }
  return sum;
}


// Find the highest number
function findHighest(numbers) {
  let highest = numbers[0];
  for (let num of numbers) {
    if (num > highest) {
      highest = num;
    }
  }
  return highest;
}


// Find the lowest number
function findLowest(numbers) {
  let lowest = numbers[0];
  for (let num of numbers) {
    if (num < lowest) {
      lowest = num;
    }
  }
  return lowest;
}


// Calculate the average
function calculateAverage(numbers) {
  const sum = calculateSum(numbers);
  return sum / numbers.length;
}



if (require.main === module) {
  const numbers = readNumberFile("data/sample-numbers.txt");


  console.log("Sum:", calculateSum(numbers));
  console.log("Highest:", findHighest(numbers));
  console.log("Lowest:", findLowest(numbers));
  console.log("Average:", calculateAverage(numbers));
}



module.exports = {
  readNumberFile,
  calculateSum,
  findHighest,
  findLowest,
  calculateAverage
};