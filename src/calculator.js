// simple calculator module

function add(x, y) {
  return x + y;
}

function subtract(x, y) {
  return x - y;
}

function multiply(x, y) {
  return x * y;
}

function divide(x, y) {
  if (y === 0) {
    throw new Error("Cannot divide by zero, use a valid number");
  }
  return x / y;
}

function squareNumber(x) {
  return x * x;
}

function squareRoot(x) {
  return Math.sqrt(x);
}

module.exports = { add, subtract, multiply, divide, squareNumber, squareRoot };
