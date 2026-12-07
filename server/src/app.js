//an express app adds middleware and attaches routes
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/authRoutes");
const vaultRoutes = require("./routes/vaultRoutes");
const nomineeRoutes = require("./routes/nomineeRoutes");
const checkInRoutes = require("./routes/checkInRoutes");
const auditLogRoutes = require("./routes/auditLogRoutes");

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", apiLimiter);

app.get("/", (req, res) => {
  res.send("Welcome to DigiWill API");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "DigiWill server is running.",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/vault", vaultRoutes);
app.use("/api/nominees", nomineeRoutes);
app.use("/api/check-in", checkInRoutes);
app.use("/api/activity", auditLogRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "API route not found.",
  });
});

app.use((err, req, res, next) => {
  console.error("Server error:", err.message);

  res.status(500).json({
    message: "Internal server error.",
  });
});

module.exports = app;

