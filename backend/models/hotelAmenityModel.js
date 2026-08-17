const db = require("../db");

const HotelAmenity = {
  addHotelAmenity: (data, callback) => {
    const sql =
      "INSERT INTO hotel_amenities (hotel_id, amenity_id) VALUES (?, ?)";
    db.query(sql, [data.hotel_id, data.amenity_id], callback);
  },

  getHotels: (callback) => {
    db.query("SELECT id, name FROM hotels", callback);
  },

  getAmenities: (callback) => {
    db.query("SELECT id, name FROM amenities", callback);
  },
  getHotelAmenities: (callback) => {
    const sql = `
            SELECT 
                h.id AS hotel_id,
                h.name AS hotel_name,
                h.type AS hotel_type,
                h.img AS hotel_image,
                h.address AS hotel_address,
                h.place_id,
                h.cat_id,
                a.id AS amenity_id,
                a.name AS amenity_name,
                a.description AS amenity_text
            FROM hotel_amenities ha
            JOIN hotels h ON ha.hotel_id = h.id
            JOIN amenities a ON ha.amenity_id = a.id
            ORDER BY h.id
        `;
    db.query(sql, callback);
  }
};

module.exports = HotelAmenity;
