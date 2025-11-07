const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.PG_HOST,
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
  port: process.env.PG_PORT,
});

// Test connection
pool.connect()
  .then(() => console.log("✅ Connected to PostgreSQL:", process.env.PG_DATABASE))
  .catch((err) => console.error("❌ Database connection failed:", err));

module.exports = pool;
