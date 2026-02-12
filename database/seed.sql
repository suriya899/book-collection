-- =====================================
-- SEED USERS
-- =====================================

INSERT INTO users (
  username,
  email,
  password,
  first_name,
  last_name
)
VALUES
(
  'jack01',
  'jack@example.com',
  '$2b$10$abcdefghijklmnopqrstuv', -- fake bcrypt hash
  'Jack',
  'Anderson'
)
ON CONFLICT (email) DO NOTHING;



-- =====================================
-- SEED CATEGORIES
-- =====================================

INSERT INTO categories (name, name_th)
VALUES
  ('fiction', 'นิยาย'),
  ('non-fiction', 'สารคดี'),
  ('education', 'การศึกษา'),
  ('technology', 'เทคโนโลยี'),
  ('business', 'ธุรกิจ'),
  ('psychology', 'จิตวิทยา'),
  ('self-help', 'พัฒนาตนเอง'),
  ('comics', 'การ์ตูน / มังงะ'),
  ('children', 'หนังสือเด็ก'),
  ('other', 'อื่นๆ')
ON CONFLICT (name) DO NOTHING;



-- =====================================
-- SEED BOOK (ผูกกับ user)
-- =====================================

INSERT INTO books (title, author, description, user_id)
SELECT
  'Clean Code',
  'Robert C. Martin',
  'A Handbook of Agile Software Craftsmanship',
  users.id
FROM users
WHERE users.username = 'jack01'
ON CONFLICT DO NOTHING;



-- =====================================
-- SEED BOOK_CATEGORIES
-- =====================================

-- ผูก Clean Code กับ technology และ business

INSERT INTO book_categories (book_id, category_id)
SELECT
  books.id,
  categories.id
FROM books
JOIN categories
  ON categories.name IN ('technology', 'business')
WHERE books.title = 'Clean Code'
ON CONFLICT DO NOTHING;
