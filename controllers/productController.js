
const db = require("../config/database");

// READ - Get all products
exports.getProducts = (req, res) => {
  const query = `
    SELECT
      product_id, product_name, description,
      price, stock, ripeness_id, image, created_at
    FROM products
    ORDER BY product_id DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("GET PRODUCTS ERROR:", err);
      return res.status(500).json({
        success: false,
        message: "Failed to retrieve products.",
        error: err.message,
      });
    }

    res.status(200).json({
      success: true,
      data: results,
    });
  });
};

// READ - Get product by ID
exports.getProductById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM products WHERE product_id = ?",
    [id],
    (err, results) => {
      if (err) {
        console.error("GET PRODUCT ERROR:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to retrieve product.",
          error: err.message,
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Product not found.",
        });
      }

      res.status(200).json({
        success: true,
        data: results[0],
      });
    }
  );
};

// CREATE - Add product
exports.createProduct = (req, res) => {
  const {
    product_name,
    description,
    price,
    stock,
    ripeness_id,
    image,
  } = req.body;

  console.log("CREATE PRODUCT BODY:", req.body);

  if (
    typeof product_name !== "string" ||
    !product_name.trim() ||
    price === undefined ||
    stock === undefined ||
    ripeness_id === undefined
  ) {
    return res.status(400).json({
      success: false,
      message: "Please complete all required fields.",
    });
  }

  const numericPrice = Number(price);
  const numericStock = Number(stock);
  const numericRipeness = Number(ripeness_id);

  if (
    !Number.isFinite(numericPrice) ||
    numericPrice < 0 ||
    !Number.isInteger(numericStock) ||
    numericStock < 0 ||
    !Number.isInteger(numericRipeness) ||
    numericRipeness <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid price, stock, or ripeness ID.",
    });
  }

  const query = `
    INSERT INTO products
    (product_name, description, price, stock, ripeness_id, image)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      product_name.trim(),
      description || null,
      numericPrice,
      numericStock,
      numericRipeness,
      image || null,
    ],
    (err, result) => {
      if (err) {
        console.error("CREATE PRODUCT ERROR:", err);

        return res.status(500).json({
          success: false,
          message: "Failed to create product.",
          error: err.message,
        });
      }

      return res.status(201).json({
        success: true,
        message: "Product created successfully!",
        product_id: result.insertId,
      });
    }
  );
};

// UPDATE - Update product
exports.updateProduct = (req, res) => {
  const { id } = req.params;

  const {
    product_name,
    description,
    price,
    stock,
    ripeness_id,
    image,
  } = req.body;

  if (
    typeof product_name !== "string" ||
    !product_name.trim() ||
    price === undefined ||
    stock === undefined ||
    ripeness_id === undefined
  ) {
    return res.status(400).json({
      success: false,
      message: "Please complete all required fields.",
    });
  }

  const numericPrice = Number(price);
  const numericStock = Number(stock);
  const numericRipeness = Number(ripeness_id);

  if (
    !Number.isFinite(numericPrice) ||
    numericPrice < 0 ||
    !Number.isInteger(numericStock) ||
    numericStock < 0 ||
    !Number.isInteger(numericRipeness) ||
    numericRipeness <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid price, stock, or ripeness ID.",
    });
  }

  const query = `
    UPDATE products
    SET product_name = ?,
        description = ?,
        price = ?,
        stock = ?,
        ripeness_id = ?,
        image = ?
    WHERE product_id = ?
  `;

  db.query(
    query,
    [
      product_name.trim(),
      description || null,
      numericPrice,
      numericStock,
      numericRipeness,
      image || null,
      id,
    ],
    (err, result) => {
      if (err) {
        console.error("UPDATE PRODUCT ERROR:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to update product.",
          error: err.message,
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Product not found.",
        });
      }

      res.status(200).json({
        success: true,
        message: "Product updated successfully!",
      });
    }
  );
};

// DELETE - Delete product
exports.deleteProduct = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM products WHERE product_id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.error("DELETE PRODUCT ERROR:", err);
        return res.status(500).json({
          success: false,
          message: "Failed to delete product.",
          error: err.message,
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Product not found.",
        });
      }

      res.status(200).json({
        success: true,
        message: "Product deleted successfully!",
      });
    }
  );
};
