const router  = require("express").Router();
const multer  = require("multer");
const path    = require("path");
const db      = require("../db");
const { requireAuth } = require("../middleware");

// Static mission definitions (source of truth on the server)
const MISSIONS = [
  { id: 1, title: "Clean a Park",         xp: 20, desc: "Pick up trash & sort recyclables in a park.",                      icon: "https://cdn-icons-png.flaticon.com/512/2991/2991136.png" },
  { id: 2, title: "Plant a Tree",          xp: 25, desc: "Plant a native tree or help maintain a sapling.",                  icon: "https://cdn-icons-png.flaticon.com/512/765/765450.png"   },
  { id: 3, title: "Recycle Drive",         xp: 15, desc: "Organize a small recyclable collection with neighbors.",           icon: "https://cdn-icons-png.flaticon.com/512/190/190411.png"   },
  { id: 4, title: "Digital Cleanup",       xp: 10, desc: "Report and remove misinformation in a local group respectfully.",  icon: "https://cdn-icons-png.flaticon.com/512/888/888879.png"   },
  { id: 5, title: "Neighborhood Sweep",    xp: 18, desc: "Spend 30 minutes clearing roadside litter in your street.",        icon: "https://cdn-icons-png.flaticon.com/512/3595/3595457.png" },
  { id: 6, title: "Compost Starter",       xp: 22, desc: "Create a small compost bin at home and share results.",            icon: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png" },
  { id: 7, title: "Awareness Poster",      xp: 14, desc: "Make and display a civic sense poster in your building.",          icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png" },
  { id: 8, title: "Eco Challenge",         xp: 30, desc: "Complete a 7-day eco challenge (no single-use plastics).",         icon: "https://cdn-icons-png.flaticon.com/512/1680/1680406.png" },
];

// Multer — save proof images to public/uploads/missions/
const storage = multer.diskStorage({
  destination: path.join(__dirname, "../../public/uploads/missions"),
  filename: (req, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    const name = `proof_${req.session.userId}_${Date.now()}${ext}`;
    cb(null, name);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only image files allowed"));
  },
});

// ── GET /api/missions ───────────────────────────────────────
// Returns mission list + completion status for logged-in user
router.get("/", requireAuth, async (req, res) => {
  try {
    const [completions] = await db.execute(
      "SELECT mission_id, proof_path, completed_at FROM mission_completions WHERE user_id = ?",
      [req.session.userId]
    );
    const doneMap = {};
    completions.forEach(c => { doneMap[c.mission_id] = c; });

    const missions = MISSIONS.map(m => ({
      ...m,
      done: !!doneMap[m.id],
      completedAt: doneMap[m.id]?.completed_at || null,
      proofUrl: doneMap[m.id]?.proof_path
        ? `/uploads/missions/${doneMap[m.id].proof_path}`
        : null,
    }));
    res.json(missions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// ── POST /api/missions/:id/complete ────────────────────────
router.post("/:id/complete", requireAuth, upload.single("proof"), async (req, res) => {
  const missionId = parseInt(req.params.id);
  const mission   = MISSIONS.find(m => m.id === missionId);
  if (!mission) return res.status(404).json({ error: "Mission not found." });

  const proofFilename = req.file ? req.file.filename : null;

  const conn = await require("../db").getConnection();
  try {
    await conn.beginTransaction();

    // Insert completion (ignore duplicate)
    const [ins] = await conn.execute(
      `INSERT IGNORE INTO mission_completions (user_id, mission_id, proof_path) VALUES (?, ?, ?)`,
      [req.session.userId, missionId, proofFilename]
    );

    let newXp = null;
    let newLevel = null;
    let newBadges = [];

    if (ins.affectedRows > 0) {
      // Award XP
      await conn.execute(
        "UPDATE users SET xp = xp + ? WHERE id = ?",
        [mission.xp, req.session.userId]
      );

      // Fetch updated stats
      const [[user]] = await conn.execute(
        "SELECT xp, level FROM users WHERE id = ?",
        [req.session.userId]
      );
      newXp = user.xp;

      // Level up check (every 100 XP)
      const expectedLevel = Math.floor(newXp / 100) + 1;
      if (expectedLevel > user.level) {
        await conn.execute("UPDATE users SET level = ? WHERE id = ?", [expectedLevel, req.session.userId]);
        newLevel = expectedLevel;
      } else {
        newLevel = user.level;
      }

      // Badge checks
      const BADGE_THRESHOLDS = [
        { xp: 30,  name: "Starter"      },
        { xp: 60,  name: "EcoStarter"   },
        { xp: 120, name: "GreenGuardian"},
      ];
      const [[{ existing }]] = await conn.execute(
        "SELECT GROUP_CONCAT(badge_name) AS existing FROM user_badges WHERE user_id = ?",
        [req.session.userId]
      );
      const existingBadges = existing ? existing.split(",") : [];
      for (const threshold of BADGE_THRESHOLDS) {
        if (newXp >= threshold.xp && !existingBadges.includes(threshold.name)) {
          await conn.execute(
            "INSERT IGNORE INTO user_badges (user_id, badge_name) VALUES (?, ?)",
            [req.session.userId, threshold.name]
          );
          newBadges.push(threshold.name);
        }
      }
    }

    await conn.commit();
    res.json({
      alreadyDone: ins.affectedRows === 0,
      xpEarned:   ins.affectedRows > 0 ? mission.xp : 0,
      newXp,
      newLevel,
      newBadges,
    });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ error: "Server error." });
  } finally {
    conn.release();
  }
});

module.exports = router;
