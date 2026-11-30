const isValidCardNumber = require("./card-validator");

// I check the two valid examples from the instructions.
test("should return true for valid card numbers", () => {
  expect(isValidCardNumber("9999777788880000")).toEqual(true);
  expect(isValidCardNumber("6666666666661666")).toEqual(true);
});

// Rule 1: I check that letters, or the wrong number of digits, make it invalid.
test("should return false if it is not exactly 16 digits", () => {
  expect(isValidCardNumber("a92332119c011112")).toEqual(false);
  expect(isValidCardNumber("12345")).toEqual(false);
  expect(isValidCardNumber("99997777888800001")).toEqual(false);
});

// Rule 2: I check that a number made of only one digit is invalid.
test("should return false if all the digits are the same", () => {
    expect(isValidCardNumber("4444444444444444")).toEqual(false);
});

// Rule 3: I check that a number ending in an odd digit is invalid.
test("should return false if the last digit is odd", () => {
    expect(isValidCardNumber("6666666666666661")).toEqual(false);
});

// Rule 4: I check that the digits must add up to more than 16.
// "1111111111111110" adds up to 15, and "1111111111111120" adds up to exactly 16, so both are invalid.
test("should return false if the digits add up to 16 or less", () => {
    expect(isValidCardNumber("1111111111111110")).toEqual(false);
    expect(isValidCardNumber("1111111111111120")).toEqual(false);
});