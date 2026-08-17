const HotelRoom = require("../models/hotelRoomModel");

exports.assignRoom = (req, res) => {
  const { hotel_id, room_id } = req.body;
  if (!hotel_id || !room_id) return res.status(400).json({ error: "Missing fields" });

  HotelRoom.assign(hotel_id, room_id, (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Room assigned to hotel successfully" });
  });
};
