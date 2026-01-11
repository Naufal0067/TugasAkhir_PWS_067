module.exports = (sequelize, DataTypes) => {
  const ApiKey = sequelize.define('ApiKey', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    apiKey: { 
      type: DataTypes.STRING,
      allowNull: false
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
      // JANGAN tambahkan field: 'user_id' di sini
    }
  }, {
    tableName: 'api_keys',
    underscored: false, // <--- TAMBAHKAN INI agar Sequelize tidak mengubah userId jadi user_id
    timestamps: true
  });

  return ApiKey;
};