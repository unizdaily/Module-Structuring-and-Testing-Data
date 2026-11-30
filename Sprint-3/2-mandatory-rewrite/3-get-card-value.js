// I copied my completed function from 1-key-implement so Jest can test it here.
function getCardValue(card) {
    // I remove the last character (the suit) so I'm left with the rank, e.g. "A", "10", "5".
    const rank = card.slice(0, -1);
    // Case 1: an Ace is worth 11.
    if (rank === "A") return 11;
    // Case 2: if the rank is a number, I convert it from a string to a number.
    if (!isNaN(rank)) return Number(rank);
    // Case 3: face cards are worth 10.
    if (["J", "Q", "K"].includes(rank)) return 10;
    // Case 4: anything else is not a valid rank, so I throw an error.
    throw new Error("Invalid card rank.");
  }
  
module.exports = getCardValue;