const db = require("../db");

const Place = {
  getAll: (callback) => {
    db.query("SELECT * FROM places", callback);
  },

  create: (name, img, cat_id, callback) => {
    db.query(
      "INSERT INTO places (name, img, cat_id) VALUES (?, ?, ?)",
      [name, img, cat_id],
      callback
    );
  },

  getByCategoryId: (cat_id, callback) => {
    db.query("SELECT * FROM places WHERE cat_id = ?", [cat_id], callback);
  },

  update: (id, name, img, cat_id, callback) => {
    if (img) {
      db.query(
        "UPDATE places SET name = ?, img = ?, cat_id = ? WHERE id = ?",
        [name, img, cat_id, id],
        callback
      );
    } else {
      db.query(
        "UPDATE places SET name = ?, cat_id = ? WHERE id = ?",
        [name, cat_id, id],
        callback
      );
    }
  }
};

module.exports = Place;


// to copy the whole line shift + alt+  uparrow and shift + alt+  downarrow
// to get the multiple cursor ctrl + alt + uparrow and ctrl + alt + downarrow
