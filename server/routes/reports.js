const router = require("express").Router();
const multer = require("multer");
const path   = require("path");
const db     = require("../db");
const { requireAuth } = require("../middleware");

// Multer — report photos
const storage = multer.diskStorage({
  destination: path.join(__dirname, "../../public/uploads/reports"),
  filename: (req, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    const name = `report_${req.session.userId}_${Date.now()}${ext}`;
    cb(null, name);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only image files allowed"));
  },
});

// ── GET /api/reports ────────────────────────────────────────
// All reports (newest first), any logged-in user can view
router.get("/", requireAuth, async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT r.id, r.title, r.description, r.photo_path, r.created_at,
              u.username
       FROM reports r
       JOIN users u ON u.id = r.user_id
       ORDER BY r.created_at DESC
       LIMIT 50`
    );
    const reports = rows.map(r => ({
      ...r,
      photoUrl: r.photo_path ? `/uploads/reports/${r.photo_path}` : null,
    }));
    res.json(reports);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// ── POST /api/reports ───────────────────────────────────────
router.post("/", requireAuth, upload.single("photo"), async (req, res) => {
  const { title, description } = req.body;
  if (!title || !description)
    return res.status(400).json({ error: "Title and description are required." });

  const photoFilename = req.file ? req.file.filename : null;

  try {
    const [result] = await db.execute(
      "INSERT INTO reports (user_id, title, description, photo_path) VALUES (?, ?, ?, ?)",
      [req.session.userId, title.trim(), description.trim(), photoFilename]
    );
    res.json({
      id:          result.insertId,
      title:       title.trim(),
      description: description.trim(),
      photoUrl:    photoFilename ? `/uploads/reports/${photoFilename}` : null,
      created_at:  new Date().toISOString(),
      username:    req.session.username,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
