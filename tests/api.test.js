process.env.NODE_ENV = 'test';

const request = require('supertest');
const { app, initDatabase, sequelize } = require('../src/app');

beforeAll(async () => {
  await initDatabase();
});

afterAll(async () => {
  await sequelize.close();
});

describe('Killingles API', () => {
  let token;
  let planId;
  let lessonId;

  test('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('GET /api/plans returns seeded plans', async () => {
    const res = await request(app).get('/api/plans');
    expect(res.statusCode).toBe(200);
    expect(res.body.plans.length).toBeGreaterThanOrEqual(3);
    planId = res.body.plans[1].id;
  });

  test('POST /api/auth/register and /api/auth/login work', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test User', email: 'test@killingles.com', password: 'Password123!' });
    expect(reg.statusCode).toBe(201);
    expect(reg.body.token).toBeDefined();

    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@killingles.com', password: 'Password123!' });
    expect(login.statusCode).toBe(200);
    token = login.body.token;
  });

  test('POST /api/subscriptions creates an active subscription', async () => {
    const res = await request(app)
      .post('/api/subscriptions')
      .set('Authorization', `Bearer ${token}`)
      .send({ planId, paymentMethod: 'pix' });
    expect(res.statusCode).toBe(201);
    expect(res.body.subscription.status).toBe('active');
    expect(res.body.subscription.paymentMethod).toBe('pix');
  });

  test('GET /api/lessons and POST /api/lessons/:id/complete work', async () => {
    const list = await request(app).get('/api/lessons');
    expect(list.statusCode).toBe(200);
    expect(list.body.lessons.length).toBeGreaterThan(0);
    lessonId = list.body.lessons[0].id;

    const complete = await request(app)
      .post(`/api/lessons/${lessonId}/complete`)
      .set('Authorization', `Bearer ${token}`)
      .send({ score: 95 });
    expect(complete.statusCode).toBe(201);
    expect(complete.body.progress.score).toBe(95);
  });
});
