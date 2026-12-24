const express = require('express');
const { Lesson, Progress } = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { level } = req.query;
    const where = level ? { level } : {};
    const lessons = await Lesson.findAll({
      where,
      order: [['order', 'ASC']],
    });
    return res.json({ lessons });
  } catch (err) {
    return next(err);
  }
});

router.get('/progress/me', authenticate, async (req, res, next) => {
  try {
    const progress = await Progress.findAll({
      where: { userId: req.user.id },
      include: [{ model: Lesson, as: 'lesson' }],
    });
    return res.json({ progress });
  } catch (err) {
    return next(err);
  }
});

router.post('/:id/complete', authenticate, async (req, res, next) => {
  try {
    const lesson = await Lesson.findByPk(req.params.id);
    if (!lesson) {
      return res.status(404).json({ error: 'Aula não encontrada' });
    }

    const score = typeof req.body.score === 'number' ? req.body.score : 100;
    const [entry, created] = await Progress.findOrCreate({
      where: { userId: req.user.id, lessonId: lesson.id },
      defaults: { score, completedAt: new Date() },
    });

    if (!created) {
      entry.score = Math.max(entry.score, score);
      entry.completedAt = new Date();
      await entry.save();
    }

    return res.status(created ? 201 : 200).json({ progress: entry });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
