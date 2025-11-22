// server/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("../server/Routes/UserRoutes");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("✅ API is running...");
});


// Start server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}/api/users`));
