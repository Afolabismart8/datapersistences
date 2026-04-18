const axios = require("axios");

// Common config for all APIs
const config = {
  timeout: 3000
};

// -------------------- GENDERIZE --------------------
exports.getGender = async (name) => {
  try {
    const res = await axios.get(
      `https://api.genderize.io?name=${name}`,
      config
    );
    return res.data;
  } catch (error) {
    throw new Error("Genderize");
  }
};

// -------------------- AGIFY --------------------
exports.getAge = async (name) => {
  try {
    const res = await axios.get(
      `https://api.agify.io?name=${name}`,
      config
    );
    return res.data;
  } catch (error) {
    throw new Error("Agify");
  }
};

// -------------------- NATIONALIZE --------------------
exports.getCountry = async (name) => {
  try {
    const res = await axios.get(
      `https://api.nationalize.io?name=${name}`,
      config
    );
    return res.data;
  } catch (error) {
    throw new Error("Nationalize");
  }
};