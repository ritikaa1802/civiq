const router = require("express").Router();
const db     = require("../db");
const { requireAuth } = require("../middleware");

const QUIZ = [
  { idx: 0, q: "What color bin is for recyclable waste?",  options: ["Green","Blue","Red","Yellow"], answer: 1, xp: 10 },
  { idx: 1, q: "Voting age in India is?",                  options: ["16","17","18","21"],           answer: 2, xp: 10 },
  { idx: 2, q: "Which side should pedestrians walk on?",   options: ["Right","Left","Middle","Any"], answer: 0, xp: 10 },
];

// ── GET /api/quiz ───────────────────────────────────────────
// Returns questions without revealing answers
router.get("/", requireAuth, (req, res) => {
  res.json(QUIZ.map(({ answer, ...q }) => q));
});

// ── POST /api/quiz/answer ───────────────────────────────────
router.post("/answer", requireAuth, async (req, res) => {
  const { questionIdx, selectedOption } = req.body;
  const question = QUIZ.find(q => q.idx === questionIdx);
  if (!question) return res.status(400).json({ error: "Invalid question index." });

  const correct  = selectedOption === question.answer;
  const xpEarned = correct ? question.xp : 0;

  const conn = await require("../db").getConnection();
  try {
    await conn.beginTransaction();

    // Log the attempt
    await conn.execute(
      "INSERT INTO quiz_attempts (user_id, question_idx, correct, xp_earned) VALUES (?, ?, ?, ?)",
      [req.session.userId, questionIdx, correct ? 1 : 0, xpEarned]
    );

    let newXp = null;
    let newLevel = null;
    let newBadges = [];

    if (correct) {
      await conn.execute(
        "UPDATE users SET xp = xp + ? WHERE id = ?",
        [xpEarned, req.session.userId]
      );

      const [[user]] = await conn.execute(
        "SELECT xp, level FROM users WHERE id = ?",
        [req.session.userId]
      );
      newXp = user.xp;

      const expectedLevel = Math.floor(newXp / 100) + 1;
      if (expectedLevel > user.level) {
        await conn.execute("UPDATE users SET level = ? WHERE id = ?", [expectedLevel, req.session.userId]);
        newLevel = expectedLevel;
      } else {
        newLevel = user.level;
      }

      // Badge checks
      const BADGE_THRESHOLDS = [
        { xp: 30,  name: "Starter"       },
        { xp: 60,  name: "EcoStarter"    },
        { xp: 120, name: "GreenGuardian" },
      ];
      const [[{ existing }]] = await conn.execute(
        "SELECT GROUP_CONCAT(badge_name) AS existing FROM user_badges WHERE user_id = ?",
        [req.session.userId]
      );
      const existingBadges = existing ? existing.split(",") : [];
      for (const t of BADGE_THRESHOLDS) {
        if (newXp >= t.xp && !existingBadges.includes(t.name)) {
          await conn.execute(
            "INSERT IGNORE INTO user_badges (user_id, badge_name) VALUES (?, ?)",
            [req.session.userId, t.name]
          );
          newBadges.push(t.name);
        }
      }
    }

    await conn.commit();
    res.json({ correct, xpEarned, newXp, newLevel, newBadges });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ error: "Server error." });
  } finally {
    conn.release();
  }
});

module.exports = router;
