const Hotel = require("../models/hotelModel");
const Place = require("../models/placeModel");
const Category = require("../models/categoryModel");

exports.getFormData = (req, res) => {
  Place.getAll((err1, places) => {
    if (err1) return res.status(500).json({ error: "DB error: places" });
    Category.getAll((err2, cats) => {
      if (err2) return res.status(500).json({ error: "DB error: categories" });
      res.json({ places, cats });
    });
  });
};

exports.getAll = (req, res) => {
  Hotel.getAll((err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
};

exports.getById = (req, res) => {
  Hotel.getById(req.params.id, (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!result) return res.status(404).json({ error: "Hotel not found" });
    res.json(result);
  });
};

exports.create = (req, res) => {
  Hotel.create(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: "Insert failed" });
    res.json({ message: "Hotel created", id: result.insertId });
  });
};

exports.update = (req, res) => {
  Hotel.update(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ error: "Update failed" });
    res.json({ message: "Hotel updated" });
  });
};

exports.remove = (req, res) => {
  Hotel.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Hotel deleted" });
  });
};

exports.createHotelWithImage = (data, res) => {
  Hotel.create(data, (err, result) => {
    if (err) return res.status(500).json({ error: "Insert failed" });
    res.json({ message: "Hotel created", id: result.insertId });
  });
};

exports.fetchHotelsWithRooms = (req, res) => {
  Hotel.getHotelsWithRooms((err, data) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch hotel data" });
    }
    res.json(data);
  });
};
