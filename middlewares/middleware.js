//authMiddleware

import jwt from "jsonwebtoken";

// ตรวจสอบว่า token ถูกต้องหรือหมดอายุ
export const protect = (req, res, next) => {

  // 1. ดึง header authorization
  const authHeader = req.headers.authorization;

  // 2. ตรวจสอบว่ามี header และ format ต้องเป็น Bearer <token>
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Token has invalid format",
    });
  }

  // 3. แยก token ออกจากคำว่า Bearer
  const token = authHeader.split(" ")[1];

  // 4. ตรวจสอบ token
  jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {

    // ถ้า token ไม่ถูกต้อง หรือหมดอายุ
    if (err) {
      return res.status(401).json({
        message: "Token is invalid or expired",
      });
    }

    // 5. แนบข้อมูล user ลงใน req
    req.user = payload;

    // 6. ไป middleware ถัดไป
    next();
  });
};
