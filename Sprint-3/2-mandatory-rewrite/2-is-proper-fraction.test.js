const isProperFraction = require("./2-is-proper-fraction");

test("should return true for a proper fraction", () => {
  expect(isProperFraction(2, 3)).toEqual(true);
});

// Case 2: I check that when the numerator is bigger than the denominator, it returns false.
test("should return false for an improper fraction", () => {
  expect(isProperFraction(5, 2)).toEqual(false);
});

// Case 3: I check that a negative numerator smaller than the denominator returns true.
// -4 is less than 7, so -4/7 counts as a proper fraction.
test("should return true for a negative proper fraction", () => {
  expect(isProperFraction(-4, 7)).toEqual(true);
});

// Case 4: I check that when the numerator equals the denominator, it returns false.
// 3/3 equals 1 whole, so it is not a proper fraction.
test("should return false when numerator and denominator are equal", () => {
  expect(isProperFraction(3, 3)).toEqual(false);
});

// Stretch: I check that a zero numerator returns true, because 0 is less than 5.
test("should return true when the numerator is zero", () => {
  expect(isProperFraction(0, 5)).toEqual(true);
});

// Stretch: I check that a zero denominator returns false.
// 3/0 is undefined in maths, and 3 is not less than 0, so my function returns false.
test("should return false when the denominator is zero", () => {
  expect(isProperFraction(3, 0)).toEqual(false);
});
