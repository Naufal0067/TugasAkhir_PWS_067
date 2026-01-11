module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    'Jadwal',
    {
      tujuan: DataTypes.STRING,
      jam: DataTypes.STRING,
      bus: DataTypes.STRING
    },
    {
      tableName: 'jadwals',
      timestamps: true
    }
  );
};
