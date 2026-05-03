const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => res.json(db.prepare('SELECT * FROM students').all()));
router.post('/', (req, res) => {
  const { name, age, grade, section } = req.body;
  db.prepare('INSERT INTO students (name, age, grade, section) VALUES (?, ?, ?, ?)').run(name, age, grade, section);
  res.json({ success: true });
});
router.delete('/:id', (req, res) => {
  db.prepare('DELETE FROM students WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

module.exports = router;
