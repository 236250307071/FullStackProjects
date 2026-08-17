const db = require('../db');

const Visitor = {
    addVisitor: (data, callback) => {
        const sql = `
            INSERT INTO visitor (
                first_name, last_name, checkin, checkout, adult, kid,
                mobile, email, special_request, city, aadhar_no, hotel_id
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            data.first_name, data.last_name, data.checkin, data.checkout,
            data.adult, data.kid, data.mobile, data.email,
            data.special_request, data.city, data.aadhar_no, data.hotel_id
        ];

        db.query(sql, values, callback);
    },

    getHotels: (callback) => {
        db.query('SELECT id, name FROM hotels', callback);
    }
};

module.exports = Visitor;
