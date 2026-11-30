function getOrdinalNumber(num) {
    // If the number is 1, I add "st".
    if (num === 1) return num + "st";
    // If the number is 2, I add "nd".
    if (num === 2) return num + "nd";
      // If the number is 3, I add "rd".
    if (num === 3) return num + "rd";
    // For every other number, I add "th".
    return num + "th";
  }

module.exports = getOrdinalNumber;