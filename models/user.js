module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes.ENUM('admin', 'user'),
      allowNull: false
    }
  }, {
    tableName: 'users',
    timestamps: false   // 🔥 INI PENTING
  });

  User.associate = models => {
    User.hasOne(models.ApiKey, { foreignKey: 'user_id' });
  };

  return User;
};
