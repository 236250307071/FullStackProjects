const Category = require("../models/categoryModel");

exports.getCategories = (req, res) => {
  Category.getAll((err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.createCategory = (req, res) => {
  const cat_name = req.body.cat_name;
  const cat_img = req.file ? req.file.filename : null;

  if (!cat_name) return res.status(400).json({ error: "cat_name is required" });

  Category.create(cat_name, cat_img, (err, result) => {
    if (err) return res.status(500).send(err);
    res.status(201).json({ id: result.insertId });
  });
};

exports.updateCategory = (req, res) => {
  const cat_id = req.params.id;
  const cat_name = req.body.cat_name;
  const cat_img = req.file ? req.file.filename : null;

  Category.update(cat_id, cat_name, cat_img, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Category updated successfully" });
  });
};
