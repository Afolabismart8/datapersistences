// controllers/profileController.js

const Profile = require("../Models/profileModel");
const { v7: uuidv7 } = require("uuid");
const { getGender, getAge, getCountry } = require("../services/externalServices");
const { getAgeGroup, getTopCountry } = require("../utility/helpersUtility");

exports.createProfile = async (req, res) => {
  try {
    const { name } = req.body;

    // 1. VALIDATION
    if (!name) {
      return res.status(400).json({
        status: "error",
        message: "Missing or empty name"
      });
    }

    if (typeof name !== "string") {
      return res.status(422).json({
        status: "error",
        message: "Invalid type"
      });
    }

    const normalizedName = name.toLowerCase();

    // 2. IDEMPOTENCY CHECK
    const existing = await Profile.findOne({ name: normalizedName });

    if (existing) {
      return res.status(200).json({
        status: "success",
        message: "Profile already exists",
        data: existing
      });
    }

    // 3. EXTERNAL API CALLS (SAFE)
    let genderData, ageData, countryData;

    try {
      [genderData, ageData, countryData] = await Promise.all([
        getGender(normalizedName),
        getAge(normalizedName),
        getCountry(normalizedName)
      ]);
    } catch (error) {
      return res.status(502).json({
        status: "error",
        message: `${error.message} returned an invalid response`
      });
    }

    // 4. EDGE CASE VALIDATION

    if (!genderData?.gender || genderData?.count === 0) {
      return res.status(502).json({
        status: "error",
        message: "Genderize returned an invalid response"
      });
    }

    if (!ageData?.age) {
      return res.status(502).json({
        status: "error",
        message: "Agify returned an invalid response"
      });
    }

    if (!countryData?.country || countryData.country.length === 0) {
      return res.status(502).json({
        status: "error",
        message: "Nationalize returned an invalid response"
      });
    }

    // 5. PROCESS DATA
    const topCountry = getTopCountry(countryData.country);

    const profile = {
      id: uuidv7(),
      name: normalizedName,
      gender: genderData.gender,
      gender_probability: genderData.probability,
      sample_size: genderData.count,
      age: ageData.age,
      age_group: getAgeGroup(ageData.age),
      country_id: topCountry.country_id,
      country_probability: topCountry.probability,
      created_at: new Date().toISOString()
    };

    // 6. SAVE TO DB
    const saved = await Profile.create(profile);

    // 7. RESPONSE
    return res.status(201).json({
      status: "success",
      data: saved
    });

  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};

// GET BY ID
exports.getProfileById = async (req, res) => {
  try {
    const profile = await Profile.findOne({ id: req.params.id });

    if (!profile) {
      return res.status(404).json({
        status: "error",
        message: "Profile not found"
      });
    }

    return res.status(200).json({
      status: "success",
      data: profile
    });

  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};

// GET ALL + FILTERS
exports.getProfiles = async (req, res) => {
  try {
    const { gender, country_id, age_group } = req.query;

    let filter = {};

    if (gender) filter.gender = new RegExp(`^${gender}$`, "i");
    if (country_id) filter.country_id = new RegExp(`^${country_id}$`, "i");
    if (age_group) filter.age_group = new RegExp(`^${age_group}$`, "i");

    const profiles = await Profile.find(filter);

    return res.status(200).json({
      status: "success",
      count: profiles.length,
      data: profiles.map(p => ({
        id: p.id,
        name: p.name,
        gender: p.gender,
        age: p.age,
        age_group: p.age_group,
        country_id: p.country_id
      }))
    });

  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};


// DELETE
exports.deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndDelete({ id: req.params.id });

    if (!profile) {
      return res.status(404).json({
        status: "error",
        message: "Profile not found"
      });
    }

    return res.status(204).send();

  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};