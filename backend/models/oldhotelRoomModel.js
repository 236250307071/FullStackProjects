const db = require("../db");

const HotelRoom = {
  assign: (hotel_id, room_id, callback) => {
    db.query("INSERT INTO hotel_room (hotel_id, room_id) VALUES (?, ?)", [hotel_id, room_id], callback);
  }
};

module.exports = HotelRoom;
