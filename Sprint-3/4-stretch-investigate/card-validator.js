function isValidCardNumber(cardNumber) {
    // Rule 1: /^[0-9]{16}$/ means "exactly 16 digits from start to end, nothing else".
    if (!/^[0-9]{16}$/.test(cardNumber)) return false;
    // Rule 2: a Set keeps only one copy of each digit, so if its size is 1, every digit was the same.
    if (new Set(cardNumber).size < 2) return false;
    // Rule 3: I get the last digit and turn it into a number.
    const lastDigit = Number(cardNumber[cardNumber.length - 1]);
    // If dividing by 2 leaves a remainder, the last digit is odd, so it's not valid.
    if (lastDigit % 2 !== 0) return false;
    // Rule 4: I add up all the digits, starting from 0.
    let sum = 0;
    for (const digit of cardNumber) {
    // Each digit is a string like "7", so I turn it into a number before adding it.
    sum = sum + Number(digit);
    }
    // If the total is 16 or less, it's not valid.
    if (sum <= 16) return false;
    // If it passed every check, the card number is valid.
    return true;
  }
  
  module.exports = isValidCardNumber;