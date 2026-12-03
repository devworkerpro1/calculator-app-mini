const { add, subtract, multiply, divide, squareNumber, squareRoot } = require("../src/calculator");

describe("Calculator", () => {
  test("add two numbers", () => {
    expect(add(4, 5)).toBe(9);
  });

  test("subtracts two numbers", () => {
    expect(subtract(9, 5)).toBe(4);
  });

  test("multiply two numbers", () => {
    expect(multiply(3, 7)).toBe(21);
  });

  test("divide two numbers", () => {
    expect(divide(21, 3)).toBe(7);
  });

  test("throws error on division by zero", () => {
    expect(() => divide(10, 0)).toThrow(
      "Cannot divide by zero, use a valid number",
    );
  });

  test("should square a number correctly", () => {
    expect(squareNumber(5)).toBe(25);
  });

  test("should return the square root of a number correctly", () => {
    expect(squareRoot(25)).toBe(5);
  })
});
