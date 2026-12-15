
require("dotenv").config();

const db = require("./config/database");
const bcrypt = require("bcryptjs");

async function createAdmin() {
  const full_name = "Bananawies Admin";
  const email = "admin@bananawies.com";
  const password = "BanaAdmin#2026";

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
      INSERT INTO users (full_name, email, password, role)
      VALUES (?, ?, ?, 'admin')
    `;

    db.query(
      query,
      [full_name, email, hashedPassword],
      (err, result) => {
        if (err) {
          console.error("Gagal membuat admin:", err.message);
        } else {
          console.log("Admin berhasil dibuat!");
          console.log("Email:", email);
        }

        db.end();
      }
    );
  } catch (error) {
    console.error(error);
    db.end();
  }
}

createAdmin();
