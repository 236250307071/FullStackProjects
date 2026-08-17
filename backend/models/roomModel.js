const db = require("../db");

const Room = {
  create: (type, price, tax, img, callback) => {
    db.query("INSERT INTO room (type, price, tax, img) VALUES (?, ?, ?, ?)", [type, price, tax, img], callback);
  },
  update: (id, type, price, tax, img, callback) => {
    if (img) {
      db.query("UPDATE room SET type = ?, price = ?, tax = ?, img = ? WHERE id = ?", [type, price, tax, img, id], callback);
    } else {
      db.query("UPDATE room SET type = ?, price = ?, tax = ? WHERE id = ?", [type, price, tax, id], callback);
    }
  }
};

module.exports = Room;
