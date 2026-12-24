const sequelize = require('../../config/database');
const Plan = require('./Plan')(sequelize);
const Subscription = require('./Subscription');
const User = require('./User');
const Lesson = require('./Lesson');
const Progress = require('./Progress');

User.hasMany(Subscription, { foreignKey: 'userId', as: 'subscriptions' });
Subscription.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Plan.hasMany(Subscription, { foreignKey: 'planId', as: 'subscriptions' });
Subscription.belongsTo(Plan, { foreignKey: 'planId', as: 'plan' });

User.hasMany(Progress, { foreignKey: 'userId', as: 'progress' });
Progress.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Lesson.hasMany(Progress, { foreignKey: 'lessonId', as: 'progress' });
Progress.belongsTo(Lesson, { foreignKey: 'lessonId', as: 'lesson' });

async function seedDefaults() {
  const planCount = await Plan.count();
  if (planCount === 0) {
    await Plan.bulkCreate([
      {
        name: 'Free',
        description: 'Plano gratuito com acesso inicial ao curso Killingles.',
        price: 0,
        currency: 'BRL',
        duration: 'monthly',
        features: {
          contentAccess: '20%',
          pronunciationCorrections: 1,
          conversationPracticeHours: 0.5,
          ebooks: 2,
          emailSupport: false,
          prioritySupport: false,
          mentorship: false,
          certificate: false,
        },
      },
      {
        name: 'Pro',
        description: 'Acesso completo às aulas, prática de conversação e e-books.',
        price: 49.9,
        currency: 'BRL',
        duration: 'monthly',
        features: {
          contentAccess: '100%',
          pronunciationCorrections: 30,
          conversationPracticeHours: 10,
          ebooks: 10,
          emailSupport: true,
          prioritySupport: false,
          mentorship: false,
          certificate: true,
        },
      },
      {
        name: 'VIP Mentorship',
        description: 'Acesso ilimitado com mentoria individual e suporte prioritário.',
        price: 129.9,
        currency: 'BRL',
        duration: 'monthly',
        features: {
          contentAccess: '100%',
          pronunciationCorrections: -1,
          conversationPracticeHours: 40,
          ebooks: 25,
          emailSupport: true,
          prioritySupport: true,
          mentorship: true,
          certificate: true,
        },
      },
    ]);
  }

  const lessonCount = await Lesson.count();
  if (lessonCount === 0) {
    await Lesson.bulkCreate([
      {
        title: 'Greetings & Introductions',
        description: 'Aprenda a se apresentar com naturalidade em inglês.',
        level: 'beginner',
        order: 1,
        isFree: true,
        content: {
          phrases: [
            { en: 'Nice to meet you!', pt: 'Prazer em conhecê-lo!' },
            { en: 'Where are you from?', pt: 'De onde você é?' },
          ],
        },
      },
      {
        title: 'Ordering Food & Coffee',
        description: 'Vocabulário essencial para restaurantes e cafeterias.',
        level: 'beginner',
        order: 2,
        isFree: true,
        content: {
          phrases: [
            { en: 'Could I have the menu, please?', pt: 'Poderia me trazer o cardápio, por favor?' },
            { en: "I'd like an iced coffee.", pt: 'Eu gostaria de um café gelado.' },
          ],
        },
      },
      {
        title: 'Job Interviews in English',
        description: 'Como responder perguntas comuns em entrevistas internacionais.',
        level: 'intermediate',
        order: 3,
        isFree: false,
        content: {
          phrases: [
            { en: 'Tell me about your background.', pt: 'Me fale sobre sua experiência.' },
            { en: 'My main strength is problem-solving.', pt: 'Meu ponto forte é resolução de problemas.' },
          ],
        },
      },
    ]);
  }
}

module.exports = {
  sequelize,
  Plan,
  Subscription,
  User,
  Lesson,
  Progress,
  seedDefaults,
};
