// I copied my completed function from 1-key-implement so Jest can test it here.
function isProperFraction(numerator, denominator) {
    // Case 1: if the numerator is less than the denominator, it's a proper fraction.
    if (numerator < denominator) return true;
    // Case 2: otherwise the numerator is equal or bigger, so it's not a proper fraction.
    return false;
  }

module.exports = isProperFraction;