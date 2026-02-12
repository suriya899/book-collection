
// // utils/db.js
import pkg from "pg";

import dotenv from "dotenv";

dotenv.config();

console.log("DB URL Check:", process.env.DATABASE_URL);
const { Pool } = pkg;

// บังคับให้เป็น String เพื่อป้องกัน Error "client password must be a string"
const connectionString = String(process.env.DATABASE_URL);

const pool = new Pool({
  connectionString: connectionString,
});

export default pool;