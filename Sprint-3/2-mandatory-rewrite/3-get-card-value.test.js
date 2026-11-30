const getCardValue = require("./3-get-card-value");

test("should return 11 for Ace of Spades", () => {
    const aceofSpades = getCardValue("A♠");
    expect(aceofSpades).toEqual(11);
    });

// Case 2: Handle Number Cards (2-10):
// I check that number cards return their number value.
// I test the lowest (2), a middle one (5), and the highest (10).
test("should return the number value for number cards (2-10)", () => {
  expect(getCardValue("2♥")).toEqual(2);
  expect(getCardValue("5♥")).toEqual(5);
  expect(getCardValue("10♦")).toEqual(10);
});

// Case 3: Handle Face Cards (J, Q, K):
// I check that face cards (J, Q, K) are all worth 10.
// I test each one, with a different suit each time.
test("should return 10 for face cards (J, Q, K)", () => {
    expect(getCardValue("J♣")).toEqual(10);
    expect(getCardValue("Q♦")).toEqual(10);
    expect(getCardValue("K♠")).toEqual(10);
  });

// Case 4: Handle Ace (A):
// I check that an Ace is worth 11 whatever the suit.
// The first test already covers A♠, so I test the other three suits here.
test("should return 11 for an Ace of any suit", () => {
    expect(getCardValue("A♥")).toEqual(11);
    expect(getCardValue("A♦")).toEqual(11);
    expect(getCardValue("A♣")).toEqual(11);
  });

// Case 5: Handle Invalid Cards:
// I check that an invalid rank throws an error.
// I wrap the call in () => so Jest can run it and catch the error itself.
test("should throw an error for an invalid card rank", () => {
    expect(() => getCardValue("Z♠")).toThrow("Invalid card rank.");
    expect(() => getCardValue("B♥")).toThrow("Invalid card rank.");
  });