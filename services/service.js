import bcrypt from "bcrypt";
import pool from "../utils/db.js"

import jwt from "jsonwebtoken"


/// auth services ///

// register service

export const registerService = async (data) => {

    const 
    { username, email, password, first_name, last_name } = data;
//1.validate input
    if (!username || !email || !password || !first_name || !last_name){
    return {
        success: false,
        message: "all fields are reqiuired",
    };
}

// 2. hash password (bcrypt จัดการ salt ให้เอง)
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        // 3. insert user
        const result = await pool.query(
          `
          INSERT INTO users (username, email, password, first_name, last_name)
          VALUES ($1, $2, $3, $4, $5)
          RETURNING id, username, email, first_name, last_name, created_at
          `,
          [username, email, hashedPassword, first_name, last_name]
        );

        return {
          success: true,
          message: "user registered",
          user: result.rows[0],
        };
      } catch (error) {
        // email หรือ username ซ้ำ (unique violation)
        if (error.code === "23505") {
          return {
            success: false,
            message: "email or username already exists",
          };
        }
    
        throw error; // error อื่น ส่งให้ controller
      }
    };


// login service

export const loginService = async ( data ) =>  {
    
  // 1. ดึงข้อมูล input
  const { username, password } = data ;

  // 2. ค้นหา user จาก database
  const result = await pool.query(
    "SELECT id, username, password FROM users WHERE username = $1",
    [username]
  );

  // 3. ถ้าไม่พบ user
  if (result.rows.length === 0) {
    throw new Error("Invalid username or password");
  }

  const user = result.rows[0];

  // 4. ตรวจสอบ password
  const isValidPassword = await bcrypt.compare(
    password,
    user.password
  );

  if (!isValidPassword) {
    // throw new Error("Invalid username or password");
    return { success: false };
  }

  // 5. สร้าง JWT token
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  // 6. ส่ง token กลับ
  return { 
    success: true,
    token 
  };
};

