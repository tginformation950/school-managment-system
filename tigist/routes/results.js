const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all results
router.get('/', (req, res) => {
  const results = db.prepare('SELECT * FROM results').all();
  res.json(results);
});

// Add result
router.post('/', (req, res) => {
  const { name, class: cls, section, quiz, mid, final } = req.body;
  const total = quiz + mid + final;
  db.prepare('INSERT INTO results (name, class, section, quiz, mid, final, total) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(name, cls, section, quiz, mid, final, total);
  res.json({ success: true });
});

// Update result
router.put('/:id', (req, res) => {
  const { name, class: cls, section, quiz, mid, final } = req.body;
  const total = quiz + mid + final;
  db.prepare('UPDATE results SET name=?, class=?, section=?, quiz=?, mid=?, final=?, total=? WHERE id=?')
    .run(name, cls, section, quiz, mid, final, total, req.params.id);
  res.json({ success: true });
});

// Delete result
router.delete('/:id', (req, res) => {
  db.prepare('DELETE FROM results WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

module.exports = router;
