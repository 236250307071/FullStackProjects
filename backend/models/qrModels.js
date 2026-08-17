const db = require('../db'); 

module.exports = {
  create(callback) {
    const sql = 'INSERT INTO qr_codes (scanned) VALUES (false)';
    db.query(sql, (err, result) => {
      if (err) return callback(err);
      callback(null, result.insertId);
    });
  },

  findById(id, callback) {
    const sql = 'SELECT * FROM qr_codes WHERE id = ?';
    db.query(sql, [id], (err, results) => {
      if (err) return callback(err);
      callback(null, results[0]);
    });
  },

  markScanned(id, callback) {
    const sql = 'UPDATE qr_codes SET scanned = true WHERE id = ?';
    db.query(sql, [id], (err) => {
      if (err) return callback(err);
      callback(null);
    });
  }
};
