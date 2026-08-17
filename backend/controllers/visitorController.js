const Visitor = require('../models/visitorModel');

exports.addVisitor = (req, res) => {
    const data = req.body;

    if (!data.first_name || !data.checkin || !data.checkout || !data.hotel_id) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    Visitor.addVisitor(data, (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({ message: 'Visitor added successfully', data: result });
    });
};

exports.getHotels = (req, res) => {
    Visitor.getHotels((err, hotels) => {
        if (err) return res.status(500).json({ error: err });
        res.status(200).json(hotels);
    });
};
