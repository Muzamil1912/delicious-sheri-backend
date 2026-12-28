const router = require('express').Router();
const { loadDb, saveDb, genId } = require('../config/store');
const { optionalAuth } = require('../middleware/auth.middleware');

// 100% Free CapCut-Style Video / Photo / 3D Project Persistence (Zero Pro Locks)
router.get('/projects', optionalAuth, (req, res) => {
  const db = loadDb();
  const list = req.user
    ? db.studioProjects.filter((p) => !p.userId || p.userId === req.user.id || req.user.role === 'owner')
    : db.studioProjects.filter((p) => !p.userId);
  return res.json({ ok: true, projects: list });
});

router.post('/projects', optionalAuth, (req, res) => {
  const { id, title = 'Untitled Aura Studio Project', mode = 'video', aspectRatio = '16:9', timelineState = {}, scene3dState = {} } =
    req.body || {};
  const db = loadDb();
  const now = new Date().toISOString();

  if (id) {
    const idx = db.studioProjects.findIndex((p) => p.id === id);
    if (idx !== -1) {
      db.studioProjects[idx] = {
        ...db.studioProjects[idx],
        title: String(title).trim() || 'Untitled Aura Studio Project',
        mode,
        aspectRatio,
        timelineState,
        scene3dState,
        updatedAt: now,
      };
      saveDb();
      return res.json({ ok: true, project: db.studioProjects[idx] });
    }
  }

  const project = {
    id: genId('prj'),
    userId: req.user?.id || null,
    title: String(title).trim() || 'Untitled Aura Studio Project',
    mode,
    aspectRatio,
    timelineState,
    scene3dState,
    createdAt: now,
    updatedAt: now,
  };
  db.studioProjects.unshift(project);
  saveDb();
  return res.status(201).json({ ok: true, project });
});

router.delete('/projects/:id', optionalAuth, (req, res) => {
  const db = loadDb();
  db.studioProjects = db.studioProjects.filter((p) => p.id !== req.params.id);
  saveDb();
  return res.json({ ok: true });
});

module.exports = router;
