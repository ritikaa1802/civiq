const router = require("express").Router();
const db     = require("../db");
const { requireAuth } = require("../middleware");

// ── GET /api/user/profile ───────────────────────────────────
router.get("/profile", requireAuth, async (req, res) => {
  try {
    const [[user]] = await db.execute(
      "SELECT id, username, xp, level, created_at FROM users WHERE id = ?",
      [req.session.userId]
    );
    if (!user) return res.status(404).json({ error: "User not found." });

    const [badges] = await db.execute(
      "SELECT badge_name, earned_at FROM user_badges WHERE user_id = ? ORDER BY earned_at",
      [req.session.userId]
    );

    const [completions] = await db.execute(
      "SELECT mission_id, completed_at FROM mission_completions WHERE user_id = ?",
      [req.session.userId]
    );

    res.json({
      ...user,
      badges:   badges.map(b => b.badge_name),
      missions: completions.length,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// ── POST /api/user/spin ─────────────────────────────────────
// Wheel of XP — one spin per hour
const lastSpinMap = new Map(); // in-memory; use DB for multi-server setups
router.post("/spin", requireAuth, async (req, res) => {
  const userId   = req.session.userId;
  const last     = lastSpinMap.get(userId) || 0;
  const cooldown = 60 * 60 * 1000; // 1 hour

  if (Date.now() - last < cooldown) {
    const waitMs  = cooldown - (Date.now() - last);
    const waitMin = Math.ceil(waitMs / 60000);
    return res.status(429).json({ error: `Spin again in ${waitMin} minute(s).` });
  }

  const reward = Math.floor(Math.random() * 30) + 10; // 10–39 XP
  lastSpinMap.set(userId, Date.now());

  const conn = await require("../db").getConnection();
  try {
    await conn.beginTransaction();
    await conn.execute("UPDATE users SET xp = xp + ? WHERE id = ?", [reward, userId]);
    const [[user]] = await conn.execute("SELECT xp, level FROM users WHERE id = ?", [userId]);

    const expectedLevel = Math.floor(user.xp / 100) + 1;
    let newLevel = user.level;
    if (expectedLevel > user.level) {
      await conn.execute("UPDATE users SET level = ? WHERE id = ?", [expectedLevel, userId]);
      newLevel = expectedLevel;
    }

    // Badge checks
    const BADGE_THRESHOLDS = [
      { xp: 30,  name: "Starter"       },
      { xp: 60,  name: "EcoStarter"    },
      { xp: 120, name: "GreenGuardian" },
    ];
    const [[{ existing }]] = await conn.execute(
      "SELECT GROUP_CONCAT(badge_name) AS existing FROM user_badges WHERE user_id = ?",
      [userId]
    );
    const existingBadges = existing ? existing.split(",") : [];
    const newBadges = [];
    for (const t of BADGE_THRESHOLDS) {
      if (user.xp >= t.xp && !existingBadges.includes(t.name)) {
        await conn.execute(
          "INSERT IGNORE INTO user_badges (user_id, badge_name) VALUES (?, ?)",
          [userId, t.name]
        );
        newBadges.push(t.name);
      }
    }

    await conn.commit();
    res.json({ reward, newXp: user.xp, newLevel, newBadges });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ error: "Server error." });
  } finally {
    conn.release();
  }
});

module.exports = router;
