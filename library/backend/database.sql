-- Create Database
CREATE DATABASE IF NOT EXISTS library_db;
USE library_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role ENUM('ADMIN', 'USER') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Books Table
CREATE TABLE IF NOT EXISTS books (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  isbn VARCHAR(255) NOT NULL,
  description TEXT,
  total_copies INT NOT NULL,
  available_copies INT NOT NULL,
  category VARCHAR(100),
  publisher VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Issues Table
CREATE TABLE IF NOT EXISTS issues (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  book_id BIGINT NOT NULL,
  issued_at TIMESTAMP NOT NULL,
  due_date TIMESTAMP,
  returned_at TIMESTAMP,
  status ENUM('ACTIVE', 'RETURNED', 'OVERDUE') NOT NULL,
  remarks TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_book_id (book_id),
  INDEX idx_status (status)
);

-- Sample Data - Users
INSERT INTO users (email, password, name, role) VALUES
('admin@library.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36DxYG3m', 'Admin User', 'ADMIN'),
('user1@library.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36DxYG3m', 'John Doe', 'USER'),
('user2@library.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36DxYG3m', 'Jane Smith', 'USER'),
('user3@library.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36DxYG3m', 'Bob Wilson', 'USER');

-- Sample Data - Books
INSERT INTO books (title, author, isbn, description, total_copies, available_copies, category, publisher) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', '978-0743273565', 'A novel of the Jazz Age set in Long Island, New York.', 5, 3, 'Classic Fiction', 'Scribner'),
('To Kill a Mockingbird', 'Harper Lee', '978-0061120084', 'A gripping tale of racial injustice and childhood innocence in the American South.', 4, 2, 'Classic Fiction', 'J.B. Lippincott'),
('1984', 'George Orwell', '978-0451524935', 'A dystopian novel about totalitarianism and surveillance.', 6, 4, 'Science Fiction', 'Signet Classics'),
('Pride and Prejudice', 'Jane Austen', '978-0141439518', 'A romantic novel of manners and marriage in Georgian England.', 5, 5, 'Romance', 'Penguin Classics'),
('The Catcher in the Rye', 'J.D. Salinger', '978-0316769174', 'The story of teenage rebellion and alienation.', 3, 1, 'Classic Fiction', 'Back Bay Books'),
('Brave New World', 'Aldous Huxley', '978-0060085261', 'A dystopian novel exploring themes of individuality and stability.', 4, 3, 'Science Fiction', 'Harper Perennial'),
('Jane Eyre', 'Charlotte Brontë', '978-0141441146', 'A gothic romance novel about an orphaned governess.', 3, 2, 'Romance', 'Penguin Classics'),
('The Hobbit', 'J.R.R. Tolkien', '978-0547928227', 'A fantasy adventure about a hobbit journey to recover treasure.', 5, 4, 'Fantasy', 'Mariner Books'),
('The Lord of the Rings', 'J.R.R. Tolkien', '978-0544003415', 'An epic fantasy trilogy about the quest to destroy the One Ring.', 4, 2, 'Fantasy', 'Mariner Books'),
('Harry Potter and the Philosopher\'s Stone', 'J.K. Rowling', '978-0439708180', 'A young wizard\'s first year at Hogwarts School of Witchcraft and Wizardry.', 6, 5, 'Fantasy', 'Bloomsbury'),
('The Da Vinci Code', 'Dan Brown', '978-0307474278', 'A mystery thriller involving art, history, and secret societies.', 5, 3, 'Mystery', 'Anchor'),
('The Girl with the Dragon Tattoo', 'Stieg Larsson', '978-0307454546', 'A crime novel about a journalist and a hacker investigating a disappearance.', 4, 2, 'Mystery', 'Knopf');

-- Sample Data - Issues (optional, for demonstration)
INSERT INTO issues (user_id, book_id, issued_at, due_date, returned_at, status, remarks) VALUES
(2, 1, DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_ADD(NOW(), INTERVAL 9 DAY), NULL, 'ACTIVE', NULL),
(3, 3, DATE_SUB(NOW(), INTERVAL 20 DAY), DATE_SUB(NOW(), INTERVAL 6 DAY), NULL, 'OVERDUE', 'Please arrange return'),
(2, 5, DATE_SUB(NOW(), INTERVAL 25 DAY), DATE_SUB(NOW(), INTERVAL 11 DAY), NOW(), 'RETURNED', 'Book returned in good condition');
