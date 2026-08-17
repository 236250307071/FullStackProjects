const HotelAmenity = require('../models/hotelAmenityModel');

exports.addHotelAmenity = (req, res) => {
    const { hotel_id, amenity_id } = req.body;

    if (!hotel_id || !amenity_id) {
        return res.status(400).json({ message: 'Missing hotel_id or amenity_id' });
    }

    HotelAmenity.addHotelAmenity({ hotel_id, amenity_id }, (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({ message: 'Amenity Assigned to hotel successfully!', data: result });
    });
};

exports.getDropdownData = (req, res) => {
    HotelAmenity.getHotels((err, hotels) => {
        if (err) return res.status(500).json({ error: err });
        HotelAmenity.getAmenities((err2, amenities) => {
            if (err2) return res.status(500).json({ error: err2 });
            res.status(200).json({ hotels, amenities });
        });
    });
};

exports.getHotelAmenities = (req, res) => {
    HotelAmenity.getHotelAmenities((err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.status(200).json(results);
    });
};
