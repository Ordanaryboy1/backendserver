

import express from "express";
import productRoutes from "./Routes/Zipcart/productRoutes";

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json()); // ✅ ab body-parser ki zarurat nahi, Express me built-in hai

// Routes
app.use("/products", productRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
