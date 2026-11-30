function countChar(stringOfCharacters, findCharacter) {
    // I start my count at 0.
    let count = 0;
    // I go through the string one character at a time.
    for (const character of stringOfCharacters) {
      // If the character matches the one I'm looking for, I add 1 to my count.
      if (character === findCharacter) count++;
    }
    // I return how many times I found it.
    return count;
  }
  
  module.exports = countChar;