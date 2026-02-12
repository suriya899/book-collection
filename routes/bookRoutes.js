import express from "express";
import { protect } from "../middlewares/middleware.js";
import {
  createBook,
  getMyBooks,
  updateBook,
  deleteBook
} from "../controllers/bookController.js";

const router = express.Router();

// เพิ่มหนังสือ (ต้อง login)
router.post("/", protect, createBook);

// ดูหนังสือของตัวเอง
router.get("/my-books", protect, getMyBooks);

// แก้ไขหนังสือ (ต้องเป็นเจ้าของ)
router.put("/:id", protect, updateBook);

// ลบหนังสือ (ต้องเป็นเจ้าของ)
router.delete("/:id", protect, deleteBook);

export default router;
