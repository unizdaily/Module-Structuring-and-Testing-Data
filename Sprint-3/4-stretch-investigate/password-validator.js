function passwordValidator(password, previousPasswords = []) {
    // Rule 1: if the password is shorter than 5 characters, it's not valid.
    if (password.length < 5) return false;
    // Rule 2: /[A-Z]/ means "any capital letter". If there isn't one, it's not valid.
    if (!/[A-Z]/.test(password)) return false;
    // Rule 3: /[a-z]/ means "any small letter". If there isn't one, it's not valid.
    if (!/[a-z]/.test(password)) return false;
    // Rule 4: /[0-9]/ means "any digit". If there isn't one, it's not valid.
    if (!/[0-9]/.test(password)) return false;
    // Rule 5: /[!#$%.*&]/ means "any one of these symbols". If there isn't one, it's not valid.
    if (!/[!#$%.*&]/.test(password)) return false;
    // Rule 6: if the password is in the list of previous passwords, it's not valid.
    if (previousPasswords.includes(password)) return false;
    // If it passed every check, the password is valid.
    return true;
}


module.exports = passwordValidator;