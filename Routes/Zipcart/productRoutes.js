


import express from "express";
import { getProducts, createProduct } from "../../Controller/Zipcart/productController.js";

const router = express.Router();

router.get("/", getProducts);      // GET /products
router.post("/", createProduct);   // POST /products

export default router;
