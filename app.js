require("dotenv").config();

const express = require("express");
const app = express();

const cors = require("cors");
const connectDB = require("./Config/database");
const profileRoutes = require("./Routes/profileRoutes");

// middleware
app.use(express.json());
app.use(cors()); // ✅ FIXED

// connect DB
connectDB();

// test routes
app.get("/ping", (req, res) => {
  res.status(200).json({ message: "pong" });
});

app.get("/test", (req, res) => {
  res.status(200).json({
    status: "Good",
    message: "API is running live"
  });
});

// routes
app.use("/api/profiles", profileRoutes);

// server
const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
  console.log(`Server is running live on ${PORT}`);
});