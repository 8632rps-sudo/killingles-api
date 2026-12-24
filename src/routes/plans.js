const express = require('express');
const { Plan } = require('../models');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const plans = await Plan.findAll({
      where: { isActive: true },
      order: [['price', 'ASC']],
    });
    return res.json({ plans });
  } catch (err) {
    return next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const plan = await Plan.findByPk(req.params.id);
    if (!plan) {
      return res.status(404).json({ error: 'Plano não encontrado' });
    }
    return res.json({ plan });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
