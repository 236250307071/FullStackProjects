const db = require('../db');

module.exports = {
  getAll(callback) {
    db.query('SELECT * FROM hotels', callback);
  },

  getById(id, callback) {
    db.query('SELECT * FROM hotels WHERE id = ?', [id], (err, results) => {
      callback(err, results[0]);
    });
  },

  create(data, callback) {
    db.query(
      'INSERT INTO hotels (name, type, img, address, place_id, cat_id) VALUES (?, ?, ?, ?, ?, ?)',
      [data.name, data.type, data.img, data.address, data.place_id, data.cat_id],
      callback
    );
  },

  update(id, data, callback) {
    db.query(
      'UPDATE hotels SET name=?, type=?, img=?, address=?, place_id=?, cat_id=? WHERE id=?',
      [data.name, data.type, data.img, data.address, data.place_id, data.cat_id, id],
      callback
    );
  },

  delete(id, callback) {
    db.query('DELETE FROM hotels WHERE id=?', [id], callback);
  },
  getHotelsWithRooms(callback) {
    const query = `
      SELECT 
        h.id AS hotel_id,
        h.name AS hotel_name,
        h.type AS hotel_type,
        h.img AS hotel_img,
        h.address AS hotel_address,
        h.place_id,
        h.cat_id,
        r.id AS room_id,
        r.img AS room_img,
        r.type AS room_type,
        r.price AS room_price,
        r.tax AS room_tax
      FROM hotels h
      LEFT JOIN hotel_room hr ON h.id = hr.hotel_id
      LEFT JOIN room r ON r.id = hr.room_id
    `;
    db.query(query, (err, results) => callback(err, results));
  }
};
