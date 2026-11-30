// I copied my completed function from 1-key-implement so Jest can test it here.
function getAngleType(angle) {
  // Case 1: an angle of exactly 90 degrees is a right angle.
  if (angle === 90) return "Right angle";
  // Case 2: angles less than 90 degrees are acute angles.
  if (angle < 90) return "Acute angle";
  // Case 3: angles greater than 90 and less than 180 degrees are obtuse angles.
  if (angle > 90 && angle < 180) return "Obtuse angle";
  // Case 4: an angle of exactly 180 degrees is a straight angle.
  if (angle === 180) return "Straight angle";
  // Case 5: angles greater than 180 and less than 360 degrees are reflex angles.
  if (angle > 180 && angle < 360) return "Reflex angle";
}








// Don't get bogged down in this detail
// Jest uses CommonJS module syntax by default as it's quite old
// We will upgrade our approach to ES6 modules in the next course module, so for now 
// we have just written the CommonJS module.exports syntax for you
module.exports = getAngleType;