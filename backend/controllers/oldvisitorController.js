const Visitor = require("../models/visitorModel");

exports.createVisitor = (req, res) => {
  const data = req.body;
  if (!data.first_name || !data.checkin || !data.checkout) return res.status(400).json({ error: "Missing required fields" });

  Visitor.create(data, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ id: result.insertId });
  });
};
