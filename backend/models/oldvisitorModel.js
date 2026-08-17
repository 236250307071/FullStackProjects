const db = require("../db");

const Visitor = {
  create: (data, callback) => {
    const { first_name, last_name, checkin, checkout, adult, kid, mobile, email, special_request, city, aadhar_no } = data;
    db.query(
      `INSERT INTO visitor (first_name, last_name, checkin, checkout, adult, kid, mobile, email, special_request, city, aadhar_no)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [first_name, last_name, checkin, checkout, adult, kid, mobile, email, special_request, city, aadhar_no],
      callback
    );
  }
};

module.exports = Visitor;
