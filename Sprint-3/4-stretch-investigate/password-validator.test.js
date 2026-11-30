/* 
Password Validation

Write a program that should check if a password is valid
and returns a boolean

To be valid, a password must:
- Have at least 5 characters.
- Have at least one English uppercase letter (A-Z)
- Have at least one English lowercase letter (a-z)
- Have at least one number (0-9)
- Have at least one of the following non-alphanumeric symbols: ("!", "#", "$", "%", ".", "*", "&")
- Must not be any previous password in the passwords array. 

You must breakdown this problem in order to solve it. Find one test case first and get that working
*/
const isValidPassword = require("./password-validator");
test("password has at least 5 characters", () => {
    // Arrange
    const password = "Abc1!";
    // Act
    const result = isValidPassword(password);
    // Assert
    expect(result).toEqual(true);
}
);

// I check that a password shorter than 5 characters is not valid.
test("password with fewer than 5 characters is invalid", () => {
    expect(isValidPassword("Ab1!")).toEqual(false);
});

// I check that a password with no uppercase letter is not valid.
test("password without an uppercase letter is invalid", () => {
    expect(isValidPassword("abc1!")).toEqual(false);
});

// I check that a password with no lowercase letter is not valid.
test("password without a lowercase letter is invalid", () => {
    expect(isValidPassword("ABC1!")).toEqual(false);
});

// I check that a password with no number is not valid.
test("password without a number is invalid", () => {
    expect(isValidPassword("Abcd!")).toEqual(false);
});

// I check that a password with no allowed symbol is not valid.
// "@" is not on the allowed list, so "Abcd1@" should also be invalid.
test("password without an allowed symbol is invalid", () => {
    expect(isValidPassword("Abcd1")).toEqual(false);
    expect(isValidPassword("Abcd1@")).toEqual(false);
});

// I check that a password used before is not valid, even if it passes every other rule.
test("password that was used before is invalid", () => {
    const previousPasswords = ["Abc1!", "Xyz9#"];
    expect(isValidPassword("Abc1!", previousPasswords)).toEqual(false);
});
  
// I check that a new password that isn't in the list is still valid.
  test("new password that was not used before is valid", () => {
    const previousPasswords = ["Abc1!", "Xyz9#"];
    expect(isValidPassword("New2$", previousPasswords)).toEqual(true);
  });