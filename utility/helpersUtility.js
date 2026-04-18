// utils/helpers.js

exports.getAgeGroup =  (age) =>{
if (age <= 5) return "Child";
if (age <= 19) return "Teenager";
if (age <= 59) return "Adult";
 return "Senior";
};

exports.getTopCountries = (countries) => {
    return countries.sort( (a,b) =>b.probability - a.probability)[0];
};