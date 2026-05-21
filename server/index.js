require("dotenv").config();
const express = require("express");
const session = require("express-session");
const cors    = require("cors");
const path    = require("path");
const fs      = require("fs");

const app = express();

// ── Ensure upload directories exist ────────────────────────
const UPLOAD_DIRS = [
  path.join(__dirname, "../public/uploads/missions"),
  path.join(__dirname, "../public/uploads/reports"),
];
UPLOAD_DIRS.forEach(dir => fs.mkdirSync(dir, { recursive: true }));

// ── Middleware ──────────────────────────────────────────────
app.use(cors({
  origin:      process.env.CORS_ORIGIN || true,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret:            process.env.SESSION_SECRET || "civic-sense-dev-secret",
  resave:            false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure:   process.env.NODE_ENV === "production",
    maxAge:   7 * 24 * 60 * 60 * 1000, // 7 days
  },
}));

// ── Static files ────────────────────────────────────────────
app.use(express.static(path.join(__dirname, "../public")));
app.use("/uploads", express.static(path.join(__dirname, "../public/uploads")));

// ── API Routes ──────────────────────────────────────────────
app.use("/api/auth",     require("./routes/auth"));
app.use("/api/missions", require("./routes/missions"));
app.use("/api/reports",  require("./routes/reports"));
app.use("/api/quiz",     require("./routes/quiz"));
app.use("/api/user",     require("./routes/user"));

// ── 404 for unknown API calls ───────────────────────────────
app.use("/api", (req, res) => res.status(404).json({ error: "API route not found." }));

// ── Catch-all: serve the SPA ────────────────────────────────
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// ── Global error handler ────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error(err);
  if (err.code === "LIMIT_FILE_SIZE")
    return res.status(413).json({ error: "File too large (max 5 MB)." });
  res.status(500).json({ error: err.message || "Internal server error." });
});

// ── Start ───────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🌆 Civic Sense running at http://localhost:${PORT}`);
  console.log(`   NODE_ENV: ${process.env.NODE_ENV || "development"}\n`);
});
