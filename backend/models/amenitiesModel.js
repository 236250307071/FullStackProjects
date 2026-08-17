const db = require("../db");

const Amenity = {
  getAll: (callback) => {
    db.query("SELECT * FROM amenities", callback);
  },
  create: (name,description, callback) => {
    db.query("INSERT INTO amenities (name,description) VALUES (?,?)", [name,description], callback);
  }
};

module.exports = Amenity;
  