// utils/helpers.js

exports.getAgeGroup = (age) => {
  if (age === null || age === undefined || isNaN(age)) {
    return "Unknown";
  }

  if (age <= 12) return "Child";
  if (age <= 19) return "Teenager";
  if (age <= 59) return "Adult";
  return "Senior";
};

exports.getTopCountry = (countries = []) => {
  if (!Array.isArray(countries) || countries.length === 0) {
    return null;
  }

  return [...countries].sort(
    (a, b) => b.probability - a.probability
  )[0];
};