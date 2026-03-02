const db = require("../db");

// Add Product
exports.addProduct = (req, res) => {
  const {
    product_name,
    farmer_name,
    farm_location,
    harvest_date,
    processing_details,
    distribution_details,
  } = req.body;

  const sql =
    "INSERT INTO products (product_name, farmer_name, farm_location, harvest_date, processing_details, distribution_details) VALUES (?,?,?,?,?,?)";

  db.query(
    sql,
    [
      product_name,
      farmer_name,
      farm_location,
      harvest_date,
      processing_details,
      distribution_details,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ id: result.insertId });
    }
  );
};

// Track Product
exports.getProduct = (req, res) => {
  const sql = "SELECT * FROM products WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
