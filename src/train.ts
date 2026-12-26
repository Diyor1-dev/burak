// function reverseSentence(sentence: string): string {
//   return sentence
//     .split(" ")
//     .map((word) => word.split("").reverse().join(""))
//     .join(" ");
// }

// console.log(reverseSentence("we like coding!"));

//MIT Task M
// function getSquareNumbers(numbers: number[]) {
//   return numbers.map((num) => ({ number: num, square: num * num }));
// }

// console.log(getSquareNumbers([1, 2, 3]));

//MIT task N

function palindromCheck(str: string): boolean {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(palindromCheck("dad")); // true
console.log(palindromCheck("hello")); // false
