function repeat(str, count) {
    // If count is negative, I throw an error because that isn't valid.
    if (count < 0) throw new Error("Count must not be negative");
    // I start with an empty string.
    let result = "";
    // I loop count times.
    for (let i = 0; i < count; i++) {
    // Each time round, I add str onto the end of my result.
    result = result + str;
    }
    // I return the joined-up string.
    return result;
}

module.exports = repeat;