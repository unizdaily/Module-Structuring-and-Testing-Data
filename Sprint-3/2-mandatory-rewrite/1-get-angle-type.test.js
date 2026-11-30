const getAngleType = require("./1-get-angle-type");

test("should identify right angle (90°)", () => {
  expect(getAngleType(90)).toEqual("Right angle");
});

// REPLACE the comments with the tests
// make your test descriptions as clear and readable as possible

// Case 2: Identify Acute Angles:
// I check that angles less than 90 degrees return "Acute angle".
// I test a small angle and one just below 90 to cover the edge.
test("should identify acute angles (less than 90°)", () => {
  expect(getAngleType(1)).toEqual("Acute angle");
  expect(getAngleType(45)).toEqual("Acute angle");
  expect(getAngleType(89)).toEqual("Acute angle");
});

// Case 3: Identify Obtuse Angles:
// I check that angles between 90 and 180 degrees return "Obtuse angle".
// I test one just above 90, one in the middle, and one just below 180.
test("should identify obtuse angles (between 90° and 180°)", () => {
  expect(getAngleType(91)).toEqual("Obtuse angle");
  expect(getAngleType(120)).toEqual("Obtuse angle");
  expect(getAngleType(179)).toEqual("Obtuse angle");
});

// Case 4: Identify Straight Angles:
// I check that exactly 180 degrees returns "Straight angle".
// Only one value can be a straight angle, so I test just 180.
test("should identify straight angle (180°)", () => {
  expect(getAngleType(180)).toEqual("Straight angle");
});

// Case 5: I check that angles between 180 and 360 degrees return "Reflex angle".
// I test one just above 180, one in the middle, and one just below 360.
test("should identify reflex angles (between 180° and 360°)", () => {
  expect(getAngleType(181)).toEqual("Reflex angle");
  expect(getAngleType(270)).toEqual("Reflex angle");
  expect(getAngleType(359)).toEqual("Reflex angle");
});