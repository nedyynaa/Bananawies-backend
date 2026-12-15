
const db = require("../config/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER CUSTOMER
exports.register = async (req, res) => {
  try {
    const { full_name, email, password, phone_number } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Full name, email, and password are required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    const checkEmail = "SELECT user_id FROM users WHERE email = ?";

    db.query(checkEmail, [email], async (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Database error.",
          error: err.message,
        });
      }

      if (results.length > 0) {
        return res.status(409).json({
          success: false,
          message: "Email is already registered.",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const query = `
        INSERT INTO users (full_name, email, password, phone_number, role)
        VALUES (?, ?, ?, ?, 'customer')
      `;

      db.query(
        query,
        [full_name, email, hashedPassword, phone_number || null],
        (insertErr, result) => {
          if (insertErr) {
            return res.status(500).json({
              success: false,
              message: "Registration failed.",
              error: insertErr.message,
            });
          }

          return res.status(201).json({
            success: true,
            message: "Registration successful!",
            data: {
              user_id: result.insertId,
              full_name,
              email,
              phone_number: phone_number || null,
              role: "customer",
            },
          });
        }
      );
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Registration failed.",
      error: error.message,
    });
  }
};

// LOGIN ADMIN AND CUSTOMER
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  const query = "SELECT * FROM users WHERE email = ?";

  db.query(query, [email], async (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database error.",
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    try {
      const user = results[0];

      const validPassword = await bcrypt.compare(
        password,
        user.password
      );

      if (!validPassword) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password.",
        });
      }

      if (!process.env.JWT_SECRET) {
        return res.status(500).json({
          success: false,
          message: "JWT_SECRET is not configured.",
        });
      }

      const token = jwt.sign(
        {
          user_id: user.user_id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.status(200).json({
        success: true,
        message: "Login successful!",
        token,
        data: {
          user_id: user.user_id,
          full_name: user.full_name,
          email: user.email,
          phone_number: user.phone_number,
          role: user.role,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Login failed.",
        error: error.message,
      });
    }
  });
};
