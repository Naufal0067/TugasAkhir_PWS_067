const { Jadwal } = require('../models');

exports.getAllJadwal = async () => {
  return await Jadwal.findAll();
};

exports.createJadwal = async (data) => {
  const { tujuan, jam, bus } = data;
  return await Jadwal.create({ tujuan, jam, bus });
};

exports.updateJadwal = async (id, data) => {
  return await Jadwal.update(data, {
    where: { id }
  });
};

exports.deleteJadwal = async (id) => {
  return await Jadwal.destroy({
    where: { id }
  });
};
