const db = require("../db");

const Category = {
  getAll: (callback) => {
    db.query("SELECT * FROM category_state", callback);
  },

  create: (cat_name, cat_img, callback) => {
    db.query(
      "INSERT INTO category_state (cat_name, cat_img) VALUES (?, ?)",
      [cat_name, cat_img],
      callback
    );
  },

  update: (id, cat_name, cat_img, callback) => {
    if (cat_img) {
      db.query(
        "UPDATE category_state SET cat_name = ?, cat_img = ? WHERE id = ?",
        [cat_name, cat_img, id],
        callback
      );
    } else {
      db.query(
        "UPDATE category_state SET cat_name = ? WHERE id = ?",
        [cat_name, id],
        callback
      );
    }
  },
};

module.exports = Category;
