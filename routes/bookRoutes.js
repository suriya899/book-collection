import express from "express";
import { protect } from "../middlewares/middleware.js";
import {
  createBook,
  getMyBooks,
  updateBook,
  deleteBook
} from "../controllers/bookController.js";

import { validateCreateBook, validateUpdateBook} from "../validators/bookValidator.js"

const router = express.Router();

// swagger create
/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Create new book
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *     responses:
 *       201:
 *         description: Book created
 */


// เพิ่มหนังสือ (ต้อง login)
router.post("/", protect,validateCreateBook, createBook);

//swegger get my-books

/**
 * @swagger
 * /api/books/my-books:
 *   get:
 *     summary: Get my books
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of books
 */


// ดูหนังสือของตัวเอง
router.get("/my-books", protect, getMyBooks);

// swagger update

/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Update a book (owner only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Book ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *     responses:
 *       200:
 *         description: Book updated
 *       403:
 *         description: Not allowed
 *       404:
 *         description: Book not found
 */
// แก้ไขหนังสือ (ต้องเป็นเจ้าของ)
router.put("/:id", protect,validateUpdateBook, updateBook);

// swagger delete

/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Delete a book (owner only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Book ID
 *     responses:
 *       200:
 *         description: Book deleted
 *       403:
 *         description: Not allowed
 *       404:
 *         description: Book not found
 */
// ลบหนังสือ (ต้องเป็นเจ้าของ)
router.delete("/:id", protect, deleteBook);

export default router;
