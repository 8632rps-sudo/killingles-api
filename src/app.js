const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
require('dotenv').config();

const { sequelize, seedDefaults } = require('./models');
const authRoutes = require('./routes/auth');
const planRoutes = require('./routes/plans');
const subscriptionRoutes = require('./routes/subscriptions');
const lessonRoutes = require('./routes/lessons');

const app = express();
app.use(cors());
app.use(express.json());

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Killingles API',
      version: '1.0.0',
      description: 'API backend para o curso Killingles',
    },
  },
  apis: [],
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'killingles-api' });
});

app.use('/api/auth', authRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/lessons', lessonRoutes);

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Erro interno do servidor' });
});

let initialized = false;
async function initDatabase() {
  if (!initialized) {
    await sequelize.sync();
    await seedDefaults();
    initialized = true;
  }
}

if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  initDatabase()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Killingles API running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to initialize database:', err);
      process.exit(1);
    });
}

module.exports = { app, initDatabase, sequelize };
