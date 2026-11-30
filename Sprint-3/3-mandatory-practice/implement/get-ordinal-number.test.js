const getOrdinalNumber = require("./get-ordinal-number");
// In this week's prep, we started implementing getOrdinalNumber

// continue testing and implementing getOrdinalNumber for additional cases
// Write your tests using Jest - remember to run your tests often for continual feedback

// Case 1: Identify the ordinal number for 1
// When the number is 1,
// Then the function should return "1st"

test("should return '1st' for 1", () => {
    expect(getOrdinalNumber(1)).toEqual("1st");
    });


// Case 2: I check that 2 returns "2nd".
test("should return '2nd' for 2", () => {
    expect(getOrdinalNumber(2)).toEqual("2nd");
  });


// Case 3: I check that 3 returns "3rd".
test("should return '3rd' for 3", () => {
    expect(getOrdinalNumber(3)).toEqual("3rd");
  });

// Case 4: I check that other numbers like 4, 5 and 10 end in "th".
test("should return 'th' for numbers like 4, 5 and 10", () => {
    expect(getOrdinalNumber(4)).toEqual("4th");
    expect(getOrdinalNumber(5)).toEqual("5th");
    expect(getOrdinalNumber(10)).toEqual("10th");
  });


// Case 5: I check that bigger numbers use their last digit to pick the ending.
test("should use the last digit for numbers like 21, 22 and 23", () => {
    expect(getOrdinalNumber(21)).toEqual("21st");
    expect(getOrdinalNumber(22)).toEqual("22nd");
    expect(getOrdinalNumber(23)).toEqual("23rd");
    expect(getOrdinalNumber(101)).toEqual("101st");
  });


// Case 6: I check that 11, 12 and 13 are exceptions and end in "th".
// I also check 111, because the same rule applies to the last two digits.
test("should return 'th' for 11, 12 and 13", () => {
    expect(getOrdinalNumber(11)).toEqual("11th");
    expect(getOrdinalNumber(12)).toEqual("12th");
    expect(getOrdinalNumber(13)).toEqual("13th");
    expect(getOrdinalNumber(111)).toEqual("111th");
  });