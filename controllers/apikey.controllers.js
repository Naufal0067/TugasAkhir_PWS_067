const apiKeyService = require('../service/apikey-service');

exports.generate = async (req, res) => {
  const apiKey = await apiKeyService.generateApiKey(req.user.id);
  res.json({ apiKey });
};
