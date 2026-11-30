function getOrdinalNumber(num) {
    // I get the last digit by taking the remainder after dividing by 10.
    const lastDigit = num % 10;
    // If the number is 1, I add "st".
    if (lastDigit === 1) return num + "st";
    // If the number is 2, I add "nd".
    if (lastDigit === 2) return num + "nd";
      // If the number is 3, I add "rd".
    if (lastDigit === 3) return num + "rd";
    // For every other number, I add "th".
    return num + "th";
  }

module.exports = getOrdinalNumber;