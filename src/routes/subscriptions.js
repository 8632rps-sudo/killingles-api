const express = require('express');
const { Subscription, Plan } = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, async (req, res, next) => {
  try {
    const subscriptions = await Subscription.findAll({
      where: { userId: req.user.id },
      include: [{ model: Plan, as: 'plan' }],
      order: [['createdAt', 'DESC']],
    });
    return res.json({ subscriptions });
  } catch (err) {
    return next(err);
  }
});

router.post('/', authenticate, async (req, res, next) => {
  try {
    const { planId, paymentMethod, transactionId } = req.body;
    if (!planId || !paymentMethod) {
      return res.status(400).json({ error: 'planId e paymentMethod são obrigatórios' });
    }

    const allowedMethods = ['pix', 'paypal', 'google_play'];
    if (!allowedMethods.includes(paymentMethod)) {
      return res.status(400).json({ error: 'Método de pagamento inválido' });
    }

    const plan = await Plan.findByPk(planId);
    if (!plan) {
      return res.status(404).json({ error: 'Plano não encontrado' });
    }

    await Subscription.update(
      { status: 'cancelled', autoRenew: false },
      { where: { userId: req.user.id, status: 'active' } }
    );

    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1);

    const subscription = await Subscription.create({
      userId: req.user.id,
      planId: plan.id,
      paymentMethod,
      transactionId: transactionId || `tx_${Date.now()}`,
      price: plan.price,
      status: 'active',
      endDate,
    });

    return res.status(201).json({ subscription });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
