const router  = require("express").Router();
const bcrypt  = require("bcryptjs");
const db      = require("../db");

// ── POST /api/auth/register ─────────────────────────────────
router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: "Username and password required." });
  if (username.length < 2 || username.length > 80)
    return res.status(400).json({ error: "Username must be 2–80 characters." });
  if (password.length < 4)
    return res.status(400).json({ error: "Password must be at least 4 characters." });

  try {
    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username.trim(), hash]
    );
    req.session.userId   = result.insertId;
    req.session.username = username.trim();
    res.json({ id: result.insertId, username: username.trim(), xp: 0, level: 1, badges: [] });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY")
      return res.status(409).json({ error: "Username already taken." });
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// ── POST /api/auth/login ────────────────────────────────────
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: "Username and password required." });

  try {
    const [rows] = await db.execute(
      "SELECT id, username, password, xp, level FROM users WHERE username = ?",
      [username.trim()]
    );
    if (!rows.length)
      return res.status(401).json({ error: "Invalid username or password." });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ error: "Invalid username or password." });

    // fetch badges
    const [badges] = await db.execute(
      "SELECT badge_name FROM user_badges WHERE user_id = ?",
      [user.id]
    );

    req.session.userId   = user.id;
    req.session.username = user.username;
    res.json({
      id: user.id,
      username: user.username,
      xp: user.xp,
      level: user.level,
      badges: badges.map(b => b.badge_name),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// ── POST /api/auth/logout ───────────────────────────────────
router.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// ── GET /api/auth/me ────────────────────────────────────────
router.get("/me", async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ error: "Not authenticated" });
  try {
    const [rows] = await db.execute(
      "SELECT id, username, xp, level FROM users WHERE id = ?",
      [req.session.userId]
    );
    if (!rows.length) return res.status(404).json({ error: "User not found." });
    const [badges] = await db.execute(
      "SELECT badge_name FROM user_badges WHERE user_id = ?",
      [req.session.userId]
    );
    res.json({ ...rows[0], badges: badges.map(b => b.badge_name) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
