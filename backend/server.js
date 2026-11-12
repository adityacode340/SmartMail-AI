const express = require("express");
const cors = require("cors");
require("dotenv").config();
const session = require("express-session");

const emailRoutes = require("./routes/emailRoutes");
const authRoutes = require("./routes/authRoutes");
const mlRoutes = require("./routes/mlRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();
const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret) {
  throw new Error("SESSION_SECRET is required. Set it in backend/.env before starting the server.");
}

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
  })
);

app.use("/api/emails", emailRoutes);
app.use("/auth", authRoutes);
app.use("/api/ml", mlRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "SmartMail-AI Backend is running!"
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SmartMail-AI backend running on port ${PORT}`);
});
