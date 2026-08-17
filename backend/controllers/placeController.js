const Place = require("../models/placeModel");

exports.getPlaces = (req, res) => {
  Place.getAll((err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.createPlace = (req, res) => {
  const name = req.body.name;
  const cat_id = req.body.cat_id;
  const img = req.file ? req.file.filename : null;

  if (!name || !cat_id) return res.status(400).json({ error: "Missing fields" });

  Place.create(name, img, cat_id, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ id: result.insertId });
  });
};

exports.getPlacesByCategory = (req, res) => {
  const cat_id = req.params.cat_id;
  Place.getByCategoryId(cat_id, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.updatePlace = (req, res) => {
  const place_id = req.params.id;
  const name = req.body.name;
  const cat_id = req.body.cat_id;
  const img = req.file ? req.file.filename : null;

  Place.update(place_id, name, img, cat_id, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Place updated successfully" });
  });
};
