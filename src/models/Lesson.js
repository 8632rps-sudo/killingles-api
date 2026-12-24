const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Lesson = sequelize.define('Lesson', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  level: {
    type: DataTypes.ENUM('beginner', 'intermediate', 'advanced'),
    defaultValue: 'beginner',
  },
  order: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },
  content: {
    type: DataTypes.JSON,
    defaultValue: {},
  },
  isFree: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  tableName: 'lessons',
  timestamps: true,
});

module.exports = Lesson;
