const db = require('../config/db');

exports.getStyleById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM styles WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Style not found' });
    res.json(results[0]);
  });
};


// ✅ New function to get logo as Base64
exports.getLogoByUserId = (req, res) => {
  const { userId } = req.params;
  db.query('SELECT logo FROM styles WHERE userId = ?', [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0 || !results[0].logo) {
      return res.status(404).json({ message: 'Logo not found' });
    }

    // Convert binary logo to Base64
    const base64Image = Buffer.from(results[0].logo).toString('base64');
    const mimeType = 'image/png'; // Change if you store MIME type
    res.json({ logo: `data:${mimeType};base64,${base64Image}` });
  });
};
