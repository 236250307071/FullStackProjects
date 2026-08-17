const Amenity = require("../models/amenitiesModel");

exports.getAmenities = (req, res) => {
  Amenity.getAll((err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.createAmenity = (req, res) => {
  const name = req.body?.name;
  const description = req.body?.description;
  if (!name) return res.status(400).json({ error: "Amenity name is required" });

  Amenity.create(name,description, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ id: result.insertId });
  });
};
