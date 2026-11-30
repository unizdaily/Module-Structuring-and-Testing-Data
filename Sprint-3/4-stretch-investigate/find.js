function find(str, char) {
  let index = 0;

  while (index < str.length) {
    if (str[index] === char) {
      return index;
    }
    index++;
  }
  return -1;
}

console.log(find("code your future", "u"));
console.log(find("code your future", "z"));

// The while loop statement allows us to do iteration - the repetition of a certain number of tasks according to some condition
// See the docs https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while

// Use the Python Visualiser to help you play computer with this example and observe how this code is executed
// Pay particular attention to the following:

// a) How the index variable updates during the call to find
/* a) index starts at 0 and goes up by 1 each time round the loop (0, 1, 2, 3...).
  For find("code your future", "u") it goes from 0 to 7, then the function returns 7.
  For "z" it goes all the way to 16 (the length of the string), then the loop stops. */

// b) What is the if statement used to check
/* b) The if statement checks whether the character at the current position, str[index],
  is the same as the character I'm looking for. If it is, I return that position straight away. */

// c) Why is index++ being used?
/* c) index++ adds 1 to index so the loop moves on to the next character.
  Without it, index would stay at 0 forever and the loop would never end (an infinite loop).*/

// d) What is the condition index < str.length used for?
/* d) index < str.length stops the loop at the end of the string.
  str.length is 16, and the last character is at position 15, so this makes sure
  I never look past the end. If the loop finishes without finding the character, I return -1. */