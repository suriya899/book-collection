import pool from "../utils/db.js";



// 1️⃣ เพิ่มหนังสือ
export const createBook = async (req, res) => {
  try {

    console.log("REQ.USER =", req.user);

    const { title, author } = req.body;

    const result = await pool.query(
      "INSERT INTO books (title, author, user_id) VALUES ($1, $2, $3) RETURNING *",
      [title, author, req.user.id] // ใช้ user จาก token
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// 2️⃣ ดูเฉพาะหนังสือตัวเอง
export const getMyBooks = async (req, res) => {
  try {

    const result = await pool.query(
      "SELECT * FROM books WHERE user_id = $1",
      [req.user.id]
    );

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// 3️⃣ แก้ไขหนังสือ (ต้องเป็นเจ้าของ)
export const updateBook = async (req, res) => {
  try {

    const { id } = req.params;
    const { title, author } = req.body;

    // 🔎 เช็คว่าเป็นเจ้าของก่อน
    const book = await pool.query(
      "SELECT * FROM books WHERE id = $1",
      [id]
    );

    if (book.rows.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.rows[0].user_id !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const updated = await pool.query(
      "UPDATE books SET title = $1, author = $2 WHERE id = $3 RETURNING *",
      [title, author, id]
    );

    res.json(updated.rows[0]);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// 4️⃣ ลบหนังสือ (ต้องเป็นเจ้าของ)
export const deleteBook = async (req, res) => {
  try {

    const { id } = req.params;

    const book = await pool.query(
      "SELECT * FROM books WHERE id = $1",
      [id]
    );

    if (book.rows.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.rows[0].user_id !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await pool.query(
      "DELETE FROM books WHERE id = $1",
      [id]
    );

    res.json({ message: "Book deleted" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
