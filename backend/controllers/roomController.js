const Room = require("../models/roomModel");

exports.createRoom = (req, res) => {
  const { type, price, tax } = req.body;
  const img = req.file ? req.file.filename : null;

  if (!type || !price || !tax) {
    return res.status(400).json({ error: "Missing fields" });
  }

  Room.create(type, price, tax, img, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ id: result.insertId });
  });
};

exports.updateRoom = (req, res) => {
  const id = req.params.id;
  const { type, price, tax } = req.body;
  const img = req.file ? req.file.filename : null;

  Room.update(id, type, price, tax, img, (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Room updated successfully" });
  });
};
