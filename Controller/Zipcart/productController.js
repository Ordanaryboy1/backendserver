






import connection from "../../Model/dbConnect.js";

// GET all products
export const getProducts = (req, res) => {
  connection.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
};

// POST new product
export const createProduct = (req, res) => {
  const { pid, name, companyname, price } = req.body;

  if (!pid || !name || !companyname || !price) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const query =
    "INSERT INTO products (pid, name, companyname, price) VALUES (?, ?, ?, ?)";
  connection.query(query, [pid, name, companyname, price], (err, result) => {
    if (err) return res.status(500).json({ error: "Database insert error" });
    res.json({ message: "✅ Product added successfully", id: result.insertId });
  });
};
