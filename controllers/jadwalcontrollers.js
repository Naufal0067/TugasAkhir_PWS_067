const jadwalService = require('../service/jadwal-service');

exports.getAll = async (req, res) => {
  const data = await jadwalService.getAllJadwal();
  res.json(data);
};

exports.create = async (req, res) => {
  await jadwalService.createJadwal(req.body);
  res.json({ message: 'Jadwal berhasil ditambahkan' });
};

exports.update = async (req, res) => {
  await jadwalService.updateJadwal(req.params.id, req.body);
  res.json({ message: 'Jadwal berhasil diperbarui' });
};

exports.delete = async (req, res) => {
  await jadwalService.deleteJadwal(req.params.id);
  res.json({ message: 'Jadwal berhasil dihapus' });
};
