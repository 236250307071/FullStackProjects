const db = require('../db');

const HotelRoom = {
    addHotelRoom: (data, callback) => {
        const sql = 'INSERT INTO hotel_room (hotel_id, room_id) VALUES (?, ?)';
        db.query(sql, [data.hotel_id, data.room_id], callback);
    },

    getHotels: (callback) => {
        const sql = 'SELECT id, name FROM hotels';
        db.query(sql, callback);
    },

    getRooms: (callback) => {
        const sql = 'SELECT id, type FROM room';
        db.query(sql, callback);
    }
};

module.exports = HotelRoom;
