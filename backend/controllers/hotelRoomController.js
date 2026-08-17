const HotelRoom = require('../models/hotelRoomModel');

exports.addHotelRoom = (req, res) => {
    const { hotel_id, room_id } = req.body;

    if (!hotel_id || !room_id) {
        return res.status(400).json({ message: 'Missing hotel_id or room_id' });
    }

    HotelRoom.addHotelRoom({ hotel_id, room_id }, (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.status(201).json({ message: 'Hotel room added successfully', data: result });
    });
};

exports.getDropdownData = (req, res) => {
    HotelRoom.getHotels((err, hotels) => {
        if (err) return res.status(500).json({ error: err });
        HotelRoom.getRooms((err2, rooms) => {
            if (err2) return res.status(500).json({ error: err2 });
            res.status(200).json({ hotels, rooms });
        });
    });
};
