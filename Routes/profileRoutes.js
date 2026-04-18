
// routes/profileRoutes.js
const express = require("express");
const router = express.Router();

const {createProfile,getProfileById,getProfiles,deleteProfile} = require("../Controllers/profileController");

router.post("/", createProfile);
router.get("/", getProfiles);
router.get("/:id", getProfileById);
router.delete("/:id", deleteProfile);

module.exports = router;
